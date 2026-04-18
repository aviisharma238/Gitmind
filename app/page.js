'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import RobotIcon from '../components/RobotIcon';
import DotBackground from '../components/DotBackground';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="home-page">
      <DotBackground />
      <div className={`content ${isLoaded ? 'loaded' : ''}`}>
        <div className="logo-section">
          <RobotIcon />
        </div>
        <h1 className="title">
          <span className="title-line">Talk to</span>
          <span className="title-highlight">GitHub</span>
        </h1>
        <p className="subtitle">
          Your browser-native AI assistant that turns words into repositories, branches, issues, and code—no server required.
        </p>

        <div className="cta-section">
          <Link href="/chat" className="cta-primary">
            Start Chatting
          </Link>
          <Link href="/auth" className="cta-secondary">
            Settings & Tokens
          </Link>
        </div>

        <div className="features">
          <span className="feature">
            <span className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </span>
            Browser Only
          </span>
          <span className="feature">
            <span className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
                <polyline points="13 2 13 9 20 9"/>
              </svg>
            </span>
            No Backend
          </span>
          <span className="feature">
            <span className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </span>
            GitHub API
          </span>
        </div>
      </div>
    </div>
  );
}
