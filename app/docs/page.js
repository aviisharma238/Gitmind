'use client';

export default function DocsPage() {
  return (
    <div className="page" style={{ alignItems: 'center', padding: 'clamp(2rem, 5vw, 4rem)', paddingBottom: '6rem' }}>
      <div style={{ maxWidth: '700px', width: '100%', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <header style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Documentation</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Local setup and deployment guide for the Gitmind architecture.</p>
        </header>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--color-accent-1)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: 'rgba(182, 255, 0, 0.2)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.9rem' }}>01</span>
            Requirements
          </h2>
          <p style={{ color: 'var(--text-muted)' }}>Gitmind is completely serverless. It relies on GitHub REST API, Groq inference API, and Firebase for backend synchronization.</p>
          <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li>Node.js 18.x or later installed</li>
            <li>A GitHub account + Personal Access Token</li>
            <li>A Firebase project (Auth + Firestore enabled)</li>
            <li>(Optional) Groq API Key</li>
          </ul>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--color-accent-2)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: 'rgba(125, 83, 255, 0.2)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.9rem' }}>02</span>
            Installation
          </h2>
          <div style={{ background: '#111', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', fontFamily: 'monospace', color: 'white' }}>
            $ git clone https://github.com/aviisharma238/Gitmind.git<br />
            $ cd Gitmind<br />
            $ npm install<br />
            $ npm run dev
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', color: '#ffb86c', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: 'rgba(255, 184, 108, 0.2)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.9rem' }}>03</span>
            Configuration
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Create a file called <code style={{ color: 'var(--color-accent-1)' }}>.env.local</code> in the root directory and configure your Firebase keys to enable Google Auth syncing:</p>
          <div style={{ background: '#111', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', fontFamily: 'monospace', color: 'white', overflowX: 'auto', whiteSpace: 'pre' }}>
            NEXT_PUBLIC_FIREBASE_API_KEY="your_api_key"<br />
            NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your_firebaseapp.com"<br />
            NEXT_PUBLIC_FIREBASE_PROJECT_ID="your_project_id"<br />
            NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your_firebasestorage.app"<br />
            NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your_messaging_id"<br />
            NEXT_PUBLIC_FIREBASE_APP_ID="your_app_id"
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', color: '#4afaeb', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ background: 'rgba(74, 250, 235, 0.2)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.9rem' }}>04</span>
            Run the Dev Server
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Start up Next.js locally on your machine:</p>
          <div style={{ background: '#111', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)', fontFamily: 'monospace', color: 'white' }}>
            $ npm run dev
          </div>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Then open <a href="http://localhost:3000" target="_blank" style={{ color: 'var(--color-accent-1)' }}>localhost:3000</a> in your browser. From the Auth tab, sign into Google and plug your keys in.</p>
        </section>
      </div>
    </div>
  );
}
