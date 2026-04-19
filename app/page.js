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
        <div className="logo-section" style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '120px', height: '120px', background: 'radial-gradient(circle, rgba(182, 255, 0, 0.4) 0%, transparent 70%)', zIndex: -1, mixBlendMode: 'screen' }} />
          <RobotIcon />
        </div>
        
        <h1 className="title" style={{ marginBottom: '1.5rem' }}>
          <span className="title-line" style={{ color: 'var(--color-accent-2)' }}>Next Gen</span>
          <span className="title-highlight">GitHub Agent</span>
        </h1>
        
        <p className="subtitle" style={{ fontSize: '1.15rem', color: '#c4c9d4' }}>
          A browser-native, serverless AI assistant. Turn conversational prompts into repositories, branches, issues, and code directly inside your local environment.
        </p>

        <div className="cta-section">
          <Link href="/chat" className="cta-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
            Talk to AI
          </Link>
          <Link href="/features" className="cta-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--color-accent-2)' }}>
            Explore Features
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
        </div>

        <div className="features" style={{ marginTop: '2rem' }}>
          <span className="feature" style={{ color: 'var(--color-accent-1)' }}>
            <span className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </span>
            Browser-Native
          </span>
          <span className="feature" style={{ color: 'white' }}>
            <span className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                <line x1="6" y1="6" x2="6.01" y2="6"></line>
                <line x1="6" y1="18" x2="6.01" y2="18"></line>
              </svg>
            </span>
            No Backend Limits
          </span>
          <span className="feature" style={{ color: 'var(--color-accent-2)' }}>
            <span className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </span>
            Global Cloud Sync
          </span>
        </div>
      </div>
    </div>
  );
}
