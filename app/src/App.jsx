import { useState } from 'react'

export default function App() {
  const [step, setStep] = useState('login')
  const [value, setValue] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (value.trim()) setStep('password')
  }

  return <main className="backdrop">
    <section className="dialog">
      <button className="close" aria-label="Close">×</button>
      <div className="bolt">◆</div>
      {step === 'login' ? <div className="body">
        <h1>Sign in to Pulse</h1>
        <button className="social"><b>G</b> Sign in with Google</button>
        <button className="social"><b>●</b> Sign in with Apple</button>
        <div className="divider"><span>or</span></div>
        <form onSubmit={submit}>
          <label className="field"><span>Phone, email, or username</span><input value={value} onChange={e => setValue(e.target.value)} /></label>
          <button className="next" type="submit">Next</button>
        </form>
        <button className="outline">Forgot password?</button>
        <p className="signup">Don’t have an account? <a href="#">Sign up</a></p>
      </div> : <div className="body">
        <h1>Enter your password</h1>
        <div className="account">{value}</div>
        <form onSubmit={e => e.preventDefault()}>
          <label className="field"><span>Password</span><input type="password" autoFocus /></label>
          <button className="login" type="submit">Log in</button>
        </form>
        <button className="forgot" onClick={() => setStep('login')}>Forgot password?</button>
      </div>}
    </section>
  </main>
}
