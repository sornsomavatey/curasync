import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import type { Appointment, Prescription, User } from '../../App'
import './index.css'

type PatientDashboardProps = {
  appointments: Appointment[]
  doctors: User[]
  onBookAppointment: (appointment: Omit<Appointment, 'id' | 'status' | 'createdAt'>) => void
  prescriptions: Prescription[]
  user: User
}

function PatientDashboard({
  appointments,
  doctors,
  onBookAppointment,
  prescriptions,
  user,
}: PatientDashboardProps) {
  const [doctorId, setDoctorId] = useState(doctors[0]?.id ?? '')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [reason, setReason] = useState('')

  const patientAppointments = useMemo(
    () => appointments.filter((appointment) => appointment.patientId === user.id),
    [appointments, user.id],
  )

  const patientPrescriptions = useMemo(
    () => prescriptions.filter((prescription) => prescription.patientId === user.id),
    [prescriptions, user.id],
  )

  const doctorName = (id: string) =>
    doctors.find((doctor) => doctor.id === id)?.name ?? 'Assigned doctor'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!doctorId) {
      return
    }

    onBookAppointment({
      patientId: user.id,
      doctorId,
      date,
      reason,
    })
    setReason('')
  }

  return (
    <section className="dashboard-layout patient-dashboard">
      <div className="dashboard-header">
        <div>
          <span className="eyebrow">Patient dashboard</span>
          <h1>{user.name}</h1>
          <p>Book appointments and review doctor-issued prescriptions.</p>
        </div>
        <div className="stat-strip">
          <div>
            <strong>{patientAppointments.length}</strong>
            <span>Appointments</span>
          </div>
          <div>
            <strong>{patientPrescriptions.length}</strong>
            <span>Prescriptions</span>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <form className="form-panel" onSubmit={handleSubmit}>
          <h2>Book appointment</h2>
          <label>
            Doctor
            <select
              required
              value={doctorId}
              onChange={(event) => setDoctorId(event.target.value)}
            >
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialty}
                </option>
              ))}
            </select>
          </label>

          <label>
            Date
            <input
              required
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </label>

          <label>
            Reason
            <textarea
              required
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Describe the appointment reason"
            />
          </label>

          <button type="submit" disabled={!doctors.length}>
            Request appointment
          </button>
        </form>

        <div className="panel-list">
          <h2>Appointment status</h2>
          {patientAppointments.length === 0 ? (
            <p className="empty-state">No appointments yet.</p>
          ) : (
            patientAppointments.map((appointment) => (
              <article className="record-card" key={appointment.id}>
                <div>
                  <strong>{doctorName(appointment.doctorId)}</strong>
                  <span className={`status-pill ${appointment.status}`}>
                    {appointment.status}
                  </span>
                </div>
                <p>{appointment.reason}</p>
                <small>{appointment.date}</small>
              </article>
            ))
          )}
        </div>

        <div className="panel-list prescriptions-panel">
          <h2>Prescriptions</h2>
          {patientPrescriptions.length === 0 ? (
            <p className="empty-state">Approved prescriptions will appear here.</p>
          ) : (
            patientPrescriptions.map((prescription) => (
              <article className="record-card" key={prescription.id}>
                <div>
                  <strong>{doctorName(prescription.doctorId)}</strong>
                  <small>{prescription.createdAt}</small>
                </div>
                <p><b>Diagnosis:</b> {prescription.diagnosis}</p>
                <p><b>Medicines:</b> {prescription.medicines}</p>
                {prescription.notes && <p><b>Notes:</b> {prescription.notes}</p>}
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

export default PatientDashboard
