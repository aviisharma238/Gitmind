'use client';

import Link from 'next/link';

export default function FeaturesPage() {
  const features = [
    {
      title: "Conversational Git",
      description: "Perform git operations using natural language. Query repositories, branch, and generate issues without memorizing the Git CLI.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="17 8 12 3 7 8"></polyline>
          <line x1="12" y1="3" x2="12" y2="15"></line>
        </svg>
      ),
      color: "var(--color-accent-1)",
      bgCol: "rgba(182, 255, 0, 0.1)"
    },
    {
      title: "Smart Directory Push",
      description: "Upload folders and files directly in the browser. The agent groups them into Base64 blobs and pushes them securely to GitHub.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
        </svg>
      ),
      color: "var(--color-accent-2)",
      bgCol: "rgba(125, 83, 255, 0.1)"
    },
    {
      title: "Cloud Credentials",
      description: "Log in with Google via Firebase Auth to synchronize your private tokens securely across all your devices using symmetric encryption.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      ),
      color: "#ff6b6b",
      bgCol: "rgba(255, 107, 107, 0.1)"
    },
    {
      title: "Glassmorphic Terminal",
      description: "A beautiful, futuristic user interface with glowing accents, dot-matrix backgrounds, and highly reactive user experiences.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
          <line x1="8" y1="21" x2="16" y2="21"></line>
          <line x1="12" y1="17" x2="12" y2="21"></line>
        </svg>
      ),
      color: "#4ecdc4",
      bgCol: "rgba(78, 205, 196, 0.1)"
    }
  ];

  return (
    <div className="page" style={{ alignItems: 'center', padding: 'clamp(2rem, 5vw, 4rem)', paddingBottom: '6rem' }}>
      <div style={{ maxWidth: '800px', width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <header style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1.5rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'linear-gradient(135deg, var(--color-accent-1), var(--color-accent-2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Powerful Capabilities
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Explore how Gitmind supercharges your developer workflow directly from the browser.
          </p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
          {features.map((feature, i) => (
            <div key={i} style={{ 
              background: 'var(--glass-bg)', 
              padding: '2rem', 
              borderRadius: '16px', 
              border: '1px solid var(--glass-border)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              boxShadow: '0 8px 30px rgba(0,0,0,0.1)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = `0 15px 40px ${feature.bgCol}`;
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)';
            }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: feature.bgCol, color: feature.color, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px' }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'white', fontWeight: '600' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>{feature.description}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '3rem', textAlign: 'center' }}>
          <Link href="/chat" className="cta-primary" style={{ display: 'inline-flex', padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Try it yourself
          </Link>
        </div>
      </div>
    </div>
  );
}
