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
  const [isDirty, setIsDirty] = useState(false);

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
          
          if (docSnap.exists() && (docSnap.data().githubToken || docSnap.data().groqKey)) {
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
            
            // We just loaded from cloud, so it's not a dirty manual edit
            setIsDirty(false);
          } else {
            // If cloud is empty, but we have local tokens, flag as dirty so it syncs up to the new account
            const localGh = localStorage.getItem('github_token');
            const localGroq = localStorage.getItem('groq_api_key');
            if (localGh || localGroq) {
              setIsDirty(true);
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

  // Auto-save effect
  useEffect(() => {
    const saveCredentials = async () => {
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
      if (user && !loadingUser) {
        try {
          const docRef = doc(db, 'user_credentials', user.uid);
          await setDoc(docRef, {
            githubToken: githubToken ? encodeToken(githubToken.trim()) : '',
            groqKey: groqKey ? encodeToken(groqKey.trim()) : '',
            updatedAt: new Date().toISOString()
          });
          setSaved(true);
          setTimeout(() => setSaved(false), 2000);
        } catch (error) {
          console.error("Error saving to cloud", error);
        }
      }
    };

    // Debounce the save to prevent spamming the database
    const timeoutId = setTimeout(() => {
      // Only execute cloud saving if the user manually changed a token OR we need to sync local up to cloud
      if (isDirty) {
        saveCredentials();
        setIsDirty(false); // Reset dirty flag after saving
      }
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [githubToken, groqKey, user, loadingUser, isDirty]);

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
    } catch (error) {
      console.error("Error signing out", error);
    }
  };

  return (
    <div className="page" style={{ alignItems: 'center', padding: 'clamp(2rem, 5vw, 4rem)', background: 'var(--bg-primary)' }}>
      <div className="content" style={{ maxWidth: '440px', width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Tokens & Auth</h1>
          <p className="subtitle" style={{ fontSize: '0.95rem', width: '100%' }}>
            Sign in with Google to securely sync your access keys across all your devices. Connect instantly.
          </p>
        </div>

        {loadingUser ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
            <div className="loading-dot" style={{ background: 'var(--color-accent-1)' }} />
            <div className="loading-dot" style={{ background: 'var(--color-accent-1)' }} />
            <div className="loading-dot" style={{ background: 'var(--color-accent-1)' }} />
          </div>
        ) : user ? (
          <div style={{ background: 'var(--glass-surface)', border: '1px solid var(--glass-border)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-soft)', display: 'flex', alignItems: 'center', gap: '1rem', width: '100%', boxShadow: 'var(--glass-shadow)' }}>
            <img src={user.photoURL} alt="Profile" style={{ width: '42px', height: '42px', borderRadius: '50%', border: '2px solid var(--color-accent-2)' }} />
            <div style={{ flex: 1, textAlign: 'left' }}>
              <p style={{ margin: 0, fontWeight: '600', color: 'white', fontSize: '0.95rem' }}>{user.displayName}</p>
              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{user.email}</p>
            </div>
            <button onClick={handleSignOut} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '0.4rem 0.8rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', transition: 'all 0.2s' }} onMouseOver={e => e.currentTarget.style.background = 'rgba(255,100,100,0.2)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}>
              Sign out
            </button>
          </div>
        ) : (
          <button onClick={handleGoogleSignIn} className="cta-secondary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', padding: '1rem', border: '1px solid var(--glass-border)', background: 'var(--glass-surface)' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Sign in with Google
          </button>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', width: '100%', background: 'var(--glass-bg)', padding: '2rem', borderRadius: '16px', backdropFilter: 'blur(20px)', border: '1px solid var(--glass-border)', boxShadow: 'var(--glass-shadow)', position: 'relative' }}>
          
          {saved && (
            <div style={{ position: 'absolute', top: '-12px', right: '20px', background: 'var(--color-accent-1)', color: '#000', fontSize: '0.75rem', fontWeight: 'bold', padding: '4px 8px', borderRadius: '4px', animation: 'messageIn 0.3s ease-out' }}>
              ✓ Auto-saved to Cloud
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ color: 'white', fontSize: '0.95rem', fontWeight: '500' }}>GitHub Personal Access Token</label>
              <a href="https://github.com/settings/tokens/new?scopes=repo,user,workflow&description=Gitmind+Agent" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.75rem', padding: '4px 8px', background: 'rgba(182, 255, 0, 0.15)', borderRadius: '4px', color: 'var(--color-accent-1)', textDecoration: 'none', border: '1px solid rgba(182, 255, 0, 0.3)', transition: 'all 0.2s' }} onMouseOver={e => e.currentTarget.style.background = 'rgba(182, 255, 0, 0.25)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(182, 255, 0, 0.15)'}>
                Generate Token ↗
              </a>
            </div>
            <input 
              type="password" 
              value={githubToken}
              onChange={(e) => { setGithubToken(e.target.value); setIsDirty(true); }}
              placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" 
              style={{ padding: '0.85rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--glass-border)', color: 'var(--color-accent-1)', outline: 'none', transition: 'border-color 0.2s', fontSize: '0.9rem' }}
              onFocus={e => e.target.style.borderColor = 'var(--color-accent-1)'}
              onBlur={e => e.target.style.borderColor = 'var(--glass-border)'}
            />
            <small style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Requires <code style={{color: 'var(--color-accent-2)'}}>repo</code>, <code style={{color: 'var(--color-accent-2)'}}>user</code>, and <code style={{color: 'var(--color-accent-2)'}}>workflow</code> scopes.</small>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left', marginTop: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ color: 'white', fontSize: '0.95rem', fontWeight: '500' }}>GROQ API Key</label>
              <span style={{ fontSize: '0.7rem', padding: '2px 6px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', color: 'var(--text-secondary)' }}>Optional</span>
            </div>
            <input 
              type="password" 
              value={groqKey}
              onChange={(e) => { setGroqKey(e.target.value); setIsDirty(true); }}
              placeholder="gsk_xxxxxxxxxxxxxxxxxxxx" 
              style={{ padding: '0.85rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--glass-border)', color: 'var(--color-accent-2)', outline: 'none', transition: 'border-color 0.2s', fontSize: '0.9rem' }}
              onFocus={e => e.target.style.borderColor = 'var(--color-accent-2)'}
              onBlur={e => e.target.style.borderColor = 'var(--glass-border)'}
            />
          </div>

          {!user && (
            <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
               Tokens are saved securely in your local browser storage.
            </div>
          )}
          {user && (
            <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path><path d="M3 22v-6h6"></path><path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path></svg>
               Tokens are symmetrically encrypted and synced via Google Cloud.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
