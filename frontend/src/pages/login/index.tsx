import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import './index.css'

type LoginPageProps = {
  onLogin: (email: string, password: string) => void
  onSwitchToRegister: () => void
}

function LoginPage({ onLogin, onSwitchToRegister }: LoginPageProps) {
  const [email, setEmail] = useState('clinic@clinicflow.test')
  const [password, setPassword] = useState('clinic123')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberWorkspace, setRememberWorkspace] = useState(true)

  useEffect(() => {
    const savedEmail = window.localStorage.getItem('clinicflow-login-email')

    if (savedEmail) {
      setEmail(savedEmail)
    }
  }, [])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (rememberWorkspace) {
      window.localStorage.setItem('clinicflow-login-email', email)
    } else {
      window.localStorage.removeItem('clinicflow-login-email')
    }

    onLogin(email, password)
  }

  const fillDemoLogin = () => {
    setEmail('clinic@clinicflow.test')
    setPassword('clinic123')
  }

  return (
    <section className="auth-layout login-page">
      <div className="auth-copy">
        <span className="eyebrow">Clinic workspace</span>
        <h1>Welcome back to ClinicFlow.</h1>
        <p>
          Pick up today&apos;s appointments, missed-call follow-up, and payment
          reminders from the clinic workspace.
        </p>

      </div>

      <form className="form-panel auth-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <span>Secure sign in</span>
          <h2>Access your dashboard</h2>
        </div>

        <button className="demo-inline-button" type="button" onClick={fillDemoLogin}>
          Use demo account
        </button>

        <label>
          Email
          <input
            required
            autoComplete="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="clinic@example.com"
          />
        </label>

        <div className="password-field">
          <label htmlFor="clinic-password">Password</label>
          <div className="password-input-row">
            <input
              id="clinic-password"
              required
              autoComplete="current-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
            />
            <button
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="password-toggle"
              type="button"
              onClick={() => setShowPassword((currentValue) => !currentValue)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        <div className="form-options">
          <label className="checkbox-option">
            <input
              checked={rememberWorkspace}
              type="checkbox"
              onChange={(event) => setRememberWorkspace(event.target.checked)}
            />
            Remember workspace
          </label>
          <button
            className="forgot-button"
            type="button"
            onClick={() => window.alert('Password reset is not connected in this demo workspace yet.')}
          >
            Forgot password?
          </button>
        </div>

        <button type="submit">Login to dashboard</button>
        <button className="link-button" type="button" onClick={onSwitchToRegister}>
          Need a workspace? Book a demo
        </button>
      </form>
    </section>
  )
}

export default LoginPage
