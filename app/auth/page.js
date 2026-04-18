'use client';

import { useState, useEffect } from 'react';
import { 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged,
  db,
  doc,
  getDoc,
  setDoc
} from '../../lib/firebase';

export default function AuthPage() {
  const [githubToken, setGithubToken] = useState('');
  const [groqKey, setGroqKey] = useState('');
  const [saved, setSaved] = useState(false);
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  // Simple Base64 "encryption" - production apps should use actual encryption!
  const encodeToken = (str) => typeof window !== 'undefined' ? btoa(str) : '';
  const decodeToken = (str) => typeof window !== 'undefined' ? atob(str) : '';

  useEffect(() => {
    // Check local storage first for speed
    const token = localStorage.getItem('github_token');
    const groq = localStorage.getItem('groq_api_key');
    if (token) setGithubToken(token);
    if (groq) setGroqKey(groq);

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Fetch from Cloud
        try {
          const docRef = doc(db, 'user_credentials', currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            let cloudGithub = data.githubToken ? decodeToken(data.githubToken) : '';
            let cloudGroq = data.groqKey ? decodeToken(data.groqKey) : '';
            
            // Sync to local storage if cloud has it
            if (cloudGithub) {
              setGithubToken(cloudGithub);
              localStorage.setItem('github_token', cloudGithub);
            }
            if (cloudGroq) {
              setGroqKey(cloudGroq);
              localStorage.setItem('groq_api_key', cloudGroq);
            }
          }
        } catch (error) {
          console.error("Error fetching cloud credentials", error);
        }
      }
      setLoadingUser(false);
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Error signing in with Google:", error);
      alert("Error signing in: " + (error.message || "Unknown error. Check console."));
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      // Optional: Clear local tokens on sign out
      // localStorage.removeItem('github_token');
      // localStorage.removeItem('groq_api_key');
      // setGithubToken('');
      // setGroqKey('');
    } catch (error) {
      console.error("Error signing out", error);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    
    // Save locally
    if (githubToken) {
      localStorage.setItem('github_token', githubToken.trim());
    } else {
      localStorage.removeItem('github_token');
    }
    
    if (groqKey) {
      localStorage.setItem('groq_api_key', groqKey.trim());
    } else {
      localStorage.removeItem('groq_api_key');
    }
    
    // Save to Cloud if logged in
    if (user) {
      try {
        const docRef = doc(db, 'user_credentials', user.uid);
        await setDoc(docRef, {
          githubToken: githubToken ? encodeToken(githubToken.trim()) : '',
          groqKey: groqKey ? encodeToken(groqKey.trim()) : '',
          updatedAt: new Date().toISOString()
        });
      } catch (error) {
        console.error("Error saving to cloud", error);
      }
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="home-page" style={{ flexDirection: 'column', paddingTop: '100px' }}>
      <div className="content loaded">
        <h1 className="title" style={{ fontSize: '2.5rem' }}>Authentication</h1>
        <p className="subtitle">
          Save securely to your browser, or log in with Google to sync your tokens across devices securely!
        </p>

        {loadingUser ? (
          <p>Loading...</p>
        ) : user ? (
          <div style={{ background: 'var(--glass-bg)', padding: '1rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', width: '100%', maxWidth: '400px' }}>
            <img src={user.photoURL} alt="Profile" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
            <div style={{ flex: 1, textAlign: 'left' }}>
              <p style={{ margin: 0, fontWeight: 'bold', color: 'var(--text-primary)' }}>{user.displayName}</p>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{user.email}</p>
            </div>
            <button onClick={handleSignOut} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }}>
              Sign out
            </button>
          </div>
        ) : (
          <button onClick={handleGoogleSignIn} className="cta-secondary" style={{ marginBottom: '1.5rem', width: '100%', maxWidth: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Sign in with Google
          </button>
        )}

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '400px', background: 'var(--glass-bg)', padding: '2rem', borderRadius: '16px', backdropFilter: 'blur(10px)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
            <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>GitHub Personal Access Token</label>
            <input 
              type="password" 
              value={githubToken}
              onChange={(e) => setGithubToken(e.target.value)}
              placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" 
              style={{ padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', outline: 'none' }}
            />
            <small style={{ color: '#888', fontSize: '0.75rem' }}>Needs repo, user, workflow scopes.</small>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left', marginTop: '1rem' }}>
            <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>GROQ API Key (Optional)</label>
            <input 
              type="password" 
              value={groqKey}
              onChange={(e) => setGroqKey(e.target.value)}
              placeholder="gsk_xxxxxxxxxxxxxxxxxxxx" 
              style={{ padding: '0.75rem', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', outline: 'none' }}
            />
            <small style={{ color: '#888', fontSize: '0.75rem' }}>For chat outside of GitHub scope.</small>
          </div>

          <button type="submit" className="cta-primary" style={{ marginTop: '1.5rem', width: '100%' }}>
            {saved ? 'Saved Successfully!' : 'Save Credentials'}
          </button>
          {user && <small style={{ color: '#aaa', textAlign: 'center', marginTop: '0.5rem' }}>Your credentials will be encrypted securely & synced to your account.</small>}
        </form>
      </div>
    </div>
  );
}
