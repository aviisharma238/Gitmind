'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import RobotIcon from './RobotIcon';
import {
  GITHUB_AGENT_REPO_OWNER,
  GITHUB_AGENT_REPO_NAME,
  GITHUB_AGENT_REPO_URL,
  GITHUB_ACCEPT_HEADER,
  GITHUB_API_BASE
} from '../lib/constants';

export default function Navbar() {
  const pathname = usePathname();
  const [repoStars, setRepoStars] = useState(null);
  const [starsLoaded, setStarsLoaded] = useState(false);

  useEffect(() => {
    let isActive = true;

    const fetchStars = async () => {
      try {
        const token = localStorage.getItem('github_token');
        const headers = {
          Accept: GITHUB_ACCEPT_HEADER,
        };

        if (token) {
          headers.Authorization = `Bearer ${token}`;
        }

        const response = await fetch(`${GITHUB_API_BASE}/repos/${GITHUB_AGENT_REPO_OWNER}/${GITHUB_AGENT_REPO_NAME}`, {
          headers,
        });

        if (!response.ok) throw new Error('Failed to load stars');

        const data = await response.json();
        if (isActive) {
          setRepoStars(typeof data?.stargazers_count === 'number' ? data.stargazers_count : null);
          setStarsLoaded(true);
        }
      } catch {
        if (isActive) {
          setRepoStars(null);
          setStarsLoaded(true);
        }
      }
    };

    fetchStars();
    const intervalId = setInterval(fetchStars, 90_000);

    return () => {
      isActive = false;
      clearInterval(intervalId);
    };
  }, []);

  const starCountText = starsLoaded
    ? (repoStars === null ? '--' : new Intl.NumberFormat().format(repoStars))
    : '...';

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link href="/" className="navbar-logo">
          <RobotIcon size="small" />
          <span>GitHub Agent</span>
        </Link>
        <div className="navbar-links">
          <Link href="/" className={`nav-link ${pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link href="/auth" className={`nav-link ${pathname === '/auth' ? 'active' : ''}`}>Auth</Link>
          <Link href="/chat" className={`nav-link ${pathname === '/chat' ? 'active' : ''}`}>Chat</Link>
          <Link href="/docs" className={`nav-link ${pathname === '/docs' ? 'active' : ''}`}>Docs</Link>
          <Link href="/features" className={`nav-link ${pathname === '/features' ? 'active' : ''}`}>Features</Link>
          <a
            href={GITHUB_AGENT_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link repo-link"
            aria-label="Open GitHub repository"
            title={`Open ${GITHUB_AGENT_REPO_OWNER}/${GITHUB_AGENT_REPO_NAME} on GitHub`}
          >
            <svg className="repo-link-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.67 0 8.2c0 3.62 2.29 6.69 5.47 7.77.4.08.55-.18.55-.39 0-.2-.01-.86-.01-1.56-2.23.49-2.7-.98-2.7-.98-.36-.95-.9-1.2-.9-1.2-.73-.52.06-.51.06-.51.81.06 1.23.85 1.23.85.72 1.27 1.89.9 2.35.7.07-.53.28-.9.5-1.1-1.78-.21-3.64-.92-3.64-4.08 0-.9.31-1.64.82-2.22-.08-.21-.36-1.06.08-2.21 0 0 .67-.22 2.2.85A7.37 7.37 0 0 1 8 4.95c.68 0 1.37.1 2 .29 1.52-1.07 2.2-.85 2.2-.85.44 1.15.16 2 .08 2.21.5.58.82 1.32.82 2.22 0 3.17-1.87 3.87-3.65 4.08.29.26.54.76.54 1.53 0 1.1-.01 1.98-.01 2.25 0 .21.14.47.55.39A8.22 8.22 0 0 0 16 8.2C16 3.67 12.42 0 8 0Z"/>
            </svg>
            <span className="repo-stars">★ {starCountText}</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
