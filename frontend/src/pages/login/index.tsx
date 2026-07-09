import { useState } from 'react'
import type { FormEvent } from 'react'
import './index.css'

type LoginPageProps = {
  onLogin: (email: string, password: string) => void
  onSwitchToRegister: () => void
}

function LoginPage({ onLogin, onSwitchToRegister }: LoginPageProps) {
  const [email, setEmail] = useState('clinic@clinicflow.test')
  const [password, setPassword] = useState('clinic123')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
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
        <h1>Login to ClinicFlow</h1>
        <p>
          Use the demo clinic account or sign in with a workspace you created
          during this session.
        </p>
        <div className="demo-actions">
          <button type="button" onClick={fillDemoLogin}>
            Fill demo clinic
          </button>
        </div>
      </div>

      <form className="form-panel auth-form" onSubmit={handleSubmit}>
        <label>
          Email
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>

        <label>
          Password
          <input
            required
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>

        <button type="submit">Login</button>
        <button className="link-button" type="button" onClick={onSwitchToRegister}>
          Need a workspace? Book a demo
        </button>
      </form>
    </section>
  )
}

export default LoginPage
