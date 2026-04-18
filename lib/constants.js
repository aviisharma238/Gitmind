export const GITHUB_AGENT_REPO_OWNER = 'AnubhavChaturvedi-GitHub';
export const GITHUB_AGENT_REPO_NAME = 'github-agent';
export const GITHUB_AGENT_REPO_URL = `https://github.com/${GITHUB_AGENT_REPO_OWNER}/${GITHUB_AGENT_REPO_NAME}`;

export const GITHUB_API_BASE = 'https://api.github.com';
export const GITHUB_ACCEPT_HEADER = 'application/vnd.github.v3+json';
export const GITHUB_MAX_RETRIES = 4;
export const GITHUB_RETRY_BASE_MS = 1200;
export const GITHUB_MAX_AUTO_WAIT_MS = 3 * 60 * 1000;
export const GITHUB_TREE_CHUNK_MAX_FILES = 120;
export const GITHUB_TREE_CHUNK_MAX_BYTES = 750_000;
export const GITHUB_INLINE_FILE_MAX_BYTES = 180_000;
export const GITHUB_REPO_COUNT_MAX_PAGES = 300;

export const CHAT_SESSION_STORAGE_KEY = 'github_agent_chat_sessions_v1';
export const CHAT_ACTIVE_SESSION_STORAGE_KEY = 'github_agent_active_chat_session_id';
export const CHAT_SESSION_TTL_MS = 24 * 60 * 60 * 1000;
