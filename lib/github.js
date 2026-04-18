import {
  GITHUB_API_BASE,
  GITHUB_ACCEPT_HEADER,
  GITHUB_MAX_RETRIES,
  GITHUB_RETRY_BASE_MS,
  GITHUB_MAX_AUTO_WAIT_MS,
  GITHUB_REPO_COUNT_MAX_PAGES,
} from './constants';

export const buildGitHubHeaders = (token, extraHeaders = {}) => ({
  Accept: GITHUB_ACCEPT_HEADER,
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
  ...extraHeaders,
});

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const getResetTimeString = (resetEpochSeconds) => {
  if (!resetEpochSeconds || Number.isNaN(Number(resetEpochSeconds))) return null;
  const resetDate = new Date(Number(resetEpochSeconds) * 1000);
  return resetDate.toLocaleString();
};

export const buildGitHubErrorMessage = ({ response, responseData }) => {
  const baseMessage = responseData?.message || `GitHub API error (${response.status})`;
  const remaining = Number(response.headers.get('x-ratelimit-remaining') || '-1');
  const resetEpoch = Number(response.headers.get('x-ratelimit-reset') || '0');
  const resetAt = getResetTimeString(resetEpoch);
  const isRateLimit = response.status === 403 || response.status === 429;

  if (isRateLimit && remaining === 0) {
    return `GitHub API rate limit reached. Remaining: 0. ${resetAt ? `Resets at ${resetAt}. ` : ''}Please wait for reset or use a higher-limit auth strategy.`;
  }

  if (isRateLimit && responseData?.message?.toLowerCase().includes('secondary rate limit')) {
    return 'GitHub temporarily throttled requests (secondary rate limit). Please wait a minute and retry.';
  }

  return baseMessage;
};

export const githubRequest = async (token, path, options = {}) => {
  const {
    method = 'GET',
    body,
    headers = {},
    maxRetries = GITHUB_MAX_RETRIES,
    onRateLimitWait,
  } = options;
  const requestHeaders = buildGitHubHeaders(token, headers);
  const init = { method, headers: requestHeaders };

  if (body !== undefined) {
    init.body = JSON.stringify(body);
    if (!init.headers['Content-Type']) {
      init.headers['Content-Type'] = 'application/json';
    }
  }

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    const response = await fetch(`${GITHUB_API_BASE}${path}`, init);
    if (response.ok) {
      if (response.status === 204) {
        return null;
      }

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        return response.json();
      }

      return response.text();
    }

    let responseData = null;
    try {
      responseData = await response.json();
    } catch {
      responseData = null;
    }

    const retryAfterHeader = Number(response.headers.get('retry-after') || '0');
    const remaining = Number(response.headers.get('x-ratelimit-remaining') || '-1');
    const resetEpoch = Number(response.headers.get('x-ratelimit-reset') || '0');
    const nowEpoch = Math.floor(Date.now() / 1000);
    const resetDelayMs = resetEpoch > nowEpoch ? ((resetEpoch - nowEpoch) * 1000) + 1200 : 0;
    const isSecondaryRateLimit = response.status === 403 && String(responseData?.message || '').toLowerCase().includes('secondary rate limit');
    const isTooManyRequests = response.status === 429;
    const isPrimaryRateLimit = (response.status === 403 || response.status === 429) && remaining === 0 && resetDelayMs > 0;
    const canRetry = attempt < maxRetries && (isSecondaryRateLimit || isTooManyRequests || (isPrimaryRateLimit && resetDelayMs <= GITHUB_MAX_AUTO_WAIT_MS));

    if (canRetry) {
      const fallbackDelayMs = GITHUB_RETRY_BASE_MS * (attempt + 1);
      const retryDelayMs = retryAfterHeader > 0
        ? retryAfterHeader * 1000
        : isPrimaryRateLimit
          ? resetDelayMs
          : fallbackDelayMs;
      onRateLimitWait?.({
        retryInMs: retryDelayMs,
        attempt: attempt + 1,
        maxRetries,
        responseData,
        resetEpoch,
        remaining,
      });
      await sleep(retryDelayMs);
      continue;
    }

    const message = buildGitHubErrorMessage({ response, responseData });
    const finalMessage = ((response.status === 403 || response.status === 429) && remaining === 0 && resetEpoch)
      ? `${message} Reset time: ${getResetTimeString(resetEpoch)}.`
      : message;

    const error = new Error(finalMessage);
    error.status = response.status;
    error.responseData = responseData;
    error.rateLimitRemaining = remaining;
    error.rateLimitReset = resetEpoch;
    throw error;
  }

  throw new Error('GitHub request failed unexpectedly.');
};
