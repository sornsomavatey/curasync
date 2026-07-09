import { useState } from 'react'
import type { FormEvent } from 'react'
import type { ClinicUser } from '../../App'
import './index.css'

type RegisterPageProps = {
  onRegister: (clinic: Omit<ClinicUser, 'id'>) => void
  onSwitchToLogin: () => void
}

function RegisterPage({ onRegister, onSwitchToLogin }: RegisterPageProps) {
  const [clinicName, setClinicName] = useState('')
  const [contactName, setContactName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [clinicType, setClinicType] = useState('Dental clinic')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onRegister({
      clinicName,
      contactName,
      email,
      password,
      clinicType,
    })
    setClinicName('')
    setContactName('')
    setEmail('')
    setPassword('')
    setClinicType('Dental clinic')
  }

  return (
    <section className="auth-layout register-page">
      <div className="auth-copy">
        <span className="eyebrow">Book a demo</span>
        <h1>Start organizing patient follow-up.</h1>
        <p>
          Create a clinic workspace for appointment reminders, missed-call
          tracking, payment follow-up, and patient communication history.
        </p>
      </div>

      <form className="form-panel auth-form" onSubmit={handleSubmit}>
        <label>
          Clinic name
          <input
            required
            value={clinicName}
            onChange={(event) => setClinicName(event.target.value)}
            placeholder="Sokha Dental Clinic"
          />
        </label>

        <label>
          Contact person
          <input
            required
            value={contactName}
            onChange={(event) => setContactName(event.target.value)}
            placeholder="Dara Sok"
          />
        </label>

        <label>
          Clinic type
          <select value={clinicType} onChange={(event) => setClinicType(event.target.value)}>
            <option>Dental clinic</option>
            <option>Eye clinic</option>
            <option>General clinic</option>
            <option>Skin/beauty clinic</option>
            <option>Small hospital</option>
            <option>Lab/diagnostic center</option>
            <option>Other</option>
          </select>
        </label>

        <label>
          Email
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="clinic@example.com"
          />
        </label>

        <label>
          Password
          <input
            required
            minLength={6}
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 6 characters"
          />
        </label>

        <button type="submit">Submit Demo Request</button>
        <button className="link-button" type="button" onClick={onSwitchToLogin}>
          Already have a workspace? Login
        </button>
      </form>
    </section>
  )
}

export default RegisterPage
