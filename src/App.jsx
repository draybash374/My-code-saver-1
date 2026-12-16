import { useState } from 'react'

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon">
      <path fill="#4285F4" d="M21.35 12.2c0-.74-.07-1.45-.19-2.14H12v4.05h5.24a4.48 4.48 0 0 1-1.94 2.94v3.06h3.14c1.84-1.7 2.91-4.2 2.91-7.91Z"/>
      <path fill="#34A853" d="M12 22c2.63 0 4.84-.87 6.45-2.36l-3.14-3.06c-.87.58-1.99.93-3.31.93-2.55 0-4.71-1.72-5.48-4.04H3.28v3.16A10 10 0 0 0 12 22Z"/>
      <path fill="#FBBC05" d="M6.52 13.47a6 6 0 0 1 0-3.84V6.47H3.28a10 10 0 0 0 0 8.96l3.24-1.96Z"/>
      <path fill="#EA4335" d="M12 5.49c1.43 0 2.71.49 3.72 1.46l2.79-2.79A9.61 9.61 0 0 0 12 2a10 10 0 0 0-8.72 4.47l3.24 3.16C7.29 7.31 9.45 5.49 12 5.49Z"/>
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-icon apple-icon">
      <path fill="currentColor" d="M16.7 12.9c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.8-3.5.8-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.1 9.3.8 1.1 1.7 2.3 2.9 2.2 1.2 0 1.6-.7 3-.7 1.4 0 1.8.7 3 .7 1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.4-.9-2.4-3.6ZM14.3 6.1c.6-.8 1.1-1.9 1-3.1-1.1 0-2.3.7-3 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.3-.6 3-1.4Z"/>
    </svg>
  )
}

function closeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.59 12 3.2 4.61l1.41-1.41L12 10.59l7.39-7.39 1.41 1.41L13.41 12l7.39 7.39-1.41 1.41L12 13.41l-7.39 7.39-1.41-1.41L10.59 12Z"/></svg>
  )
}

export default function App() {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [step, setStep] = useState('identifier')

  function continueToPassword(event) {
    event.preventDefault()
    if (identifier.trim()) setStep('password')
  }

  return (
    <main className="page-shell">
      <button className="mobile-close" aria-label="Close">{closeIcon()}</button>
      <section className="modal" aria-label="Sign in">
        <button className="close-button" aria-label="Close">{closeIcon()}</button>

        <div className="brand-mark" aria-label="Brand mark">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2 4.8 13.1h6.1L10.5 22l8.7-11.1h-6.1L13.5 2Z"/></svg>
        </div>

        {step === 'identifier' ? (
          <div className="content">
            <h1>Sign in to Pulse</h1>
            <button className="oauth-button" type="button">
              <GoogleIcon />
              <span>Sign in with Google</span>
            </button>
            <button className="oauth-button" type="button">
              <AppleIcon />
              <strong>Sign in with Apple</strong>
            </button>

            <div className="divider"><span>or</span></div>

            <form onSubmit={continueToPassword}>
              <label className="field">
                <span>Phone, email, or username</span>
                <input
                  value={identifier}
                  onChange={(event) => setIdentifier(event.target.value)}
                  autoComplete="username"
                />
              </label>
              <button className="primary-button" type="submit">Next</button>
            </form>
            <button className="secondary-button" type="button">Forgot password?</button>
            <p className="signup-copy">Don’t have an account? <button type="button">Sign up</button></p>
          </div>
        ) : (
          <div className="content">
            <h1>Enter your password</h1>
            <div className="account-summary">
              <span>{identifier}</span>
            </div>
            <form onSubmit={(event) => event.preventDefault()}>
              <label className="field">
                <span>Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  autoFocus
                />
              </label>
              <button className="primary-button login-button" type="submit">Log in</button>
            </form>
            <button className="text-link" type="button" onClick={() => setStep('identifier')}>Forgot password?</button>
          </div>
        )}
      </section>
    </main>
  )
}
