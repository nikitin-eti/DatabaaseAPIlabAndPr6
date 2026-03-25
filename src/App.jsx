import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import CocktailsFeed from './components/CocktailsFeed';
import './index.css';

const AppContent = () => {
  const { isAuthenticated, isAuthenticating, login } = useAuth();

  return (
    <div className="terminal-container">
      <div className="scanline"></div>
      <header>
        <h1 style={{ color: 'var(--neon-violet)', textShadow: '0 0 10px var(--neon-violet)' }}>
          NEURAL_NET_COCKTAIL_DB // v6.0
        </h1>
        <hr style={{ borderColor: 'var(--neon-violet)', margin: '1rem 0' }} />
      </header>

      {!isAuthenticated ? (
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          {isAuthenticating ? (
            <div className="auth-status">
              [SYSTEM]: ESTABLISHING SECURE CONNECTION... PLEASE WAIT.
              <br />
              BYPASSING FIREWALLS... 78% COMPLETE.
            </div>
          ) : (
            <div>
              <p style={{ marginBottom: '2rem', opacity: 0.8 }}>
                ACCESS_DENIED. UNAUTHORIZED USER DETECTED.
              </p>
              <button className="cyber-button" onClick={login}>
                AUTHENTICATE
              </button>
            </div>
          )}
        </div>
      ) : (
        <main>
          <div className="auth-status">
            [ACCESS_GRANTED]: WELCOME, OPERATOR. DATABASE CONNECTION STABLE.
          </div>
          <CocktailsFeed />
        </main>
      )}

      <footer style={{ marginTop: '4rem', opacity: 0.5, fontSize: '0.7rem' }}>
        SYSTEM_ORIGIN: MITKIN_D // LAB_06 // MARGARITA_DECRYPTOR
      </footer>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
