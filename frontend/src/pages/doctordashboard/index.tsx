import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import type { Appointment, AppointmentStatus, Prescription, User } from '../../App'
import './index.css'

type DoctorDashboardProps = {
  appointments: Appointment[]
  onCreatePrescription: (prescription: Omit<Prescription, 'id' | 'createdAt'>) => void
  onUpdateAppointmentStatus: (appointmentId: string, status: AppointmentStatus) => void
  patients: User[]
  prescriptions: Prescription[]
  user: User
}

function DoctorDashboard({
  appointments,
  onCreatePrescription,
  onUpdateAppointmentStatus,
  patients,
  prescriptions,
  user,
}: DoctorDashboardProps) {
  const doctorAppointments = useMemo(
    () => appointments.filter((appointment) => appointment.doctorId === user.id),
    [appointments, user.id],
  )
  const approvedAppointments = doctorAppointments.filter(
    (appointment) => appointment.status === 'approved',
  )
  const pendingCount = doctorAppointments.filter(
    (appointment) => appointment.status === 'pending',
  ).length

  const [selectedAppointmentId, setSelectedAppointmentId] = useState(
    approvedAppointments[0]?.id ?? '',
  )
  const [diagnosis, setDiagnosis] = useState('')
  const [medicines, setMedicines] = useState('')
  const [notes, setNotes] = useState('')

  const selectedAppointment = approvedAppointments.find(
    (appointment) => appointment.id === selectedAppointmentId,
  ) ?? approvedAppointments[0]

  const patientName = (id: string) =>
    patients.find((patient) => patient.id === id)?.name ?? 'Patient'

  const prescriptionFor = (appointmentId: string) =>
    prescriptions.find((prescription) => prescription.appointmentId === appointmentId)

  const handlePrescriptionSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!selectedAppointment) {
      return
    }

    onCreatePrescription({
      appointmentId: selectedAppointment.id,
      patientId: selectedAppointment.patientId,
      doctorId: user.id,
      diagnosis,
      medicines,
      notes,
    })
    setDiagnosis('')
    setMedicines('')
    setNotes('')
  }

  return (
    <section className="dashboard-layout doctor-dashboard">
      <div className="dashboard-header">
        <div>
          <span className="eyebrow">Doctor dashboard</span>
          <h1>{user.name}</h1>
          <p>Review appointment requests and create prescriptions after approval.</p>
        </div>
        <div className="stat-strip">
          <div>
            <strong>{pendingCount}</strong>
            <span>Pending</span>
          </div>
          <div>
            <strong>{prescriptions.length}</strong>
            <span>Prescriptions</span>
          </div>
        </div>
      </div>

      <div className="dashboard-grid doctor-grid">
        <div className="panel-list appointment-requests">
          <h2>Appointment requests</h2>
          {doctorAppointments.length === 0 ? (
            <p className="empty-state">No requests assigned to you yet.</p>
          ) : (
            doctorAppointments.map((appointment) => (
              <article className="record-card" key={appointment.id}>
                <div>
                  <strong>{patientName(appointment.patientId)}</strong>
                  <span className={`status-pill ${appointment.status}`}>
                    {appointment.status}
                  </span>
                </div>
                <p>{appointment.reason}</p>
                <small>{appointment.date}</small>
                {appointment.status === 'pending' && (
                  <div className="inline-actions">
                    <button
                      type="button"
                      onClick={() => onUpdateAppointmentStatus(appointment.id, 'approved')}
                    >
                      Approve
                    </button>
                    <button
                      className="secondary-button"
                      type="button"
                      onClick={() => onUpdateAppointmentStatus(appointment.id, 'rejected')}
                    >
                      Reject
                    </button>
                  </div>
                )}
                {prescriptionFor(appointment.id) && (
                  <small>Prescription created</small>
                )}
              </article>
            ))
          )}
        </div>

        <form className="form-panel" onSubmit={handlePrescriptionSubmit}>
          <h2>Create prescription</h2>
          <label>
            Approved appointment
            <select
              required
              value={selectedAppointment?.id ?? ''}
              onChange={(event) => setSelectedAppointmentId(event.target.value)}
            >
              {approvedAppointments.map((appointment) => (
                <option key={appointment.id} value={appointment.id}>
                  {patientName(appointment.patientId)} - {appointment.date}
                </option>
              ))}
            </select>
          </label>

          <label>
            Diagnosis
            <input
              required
              value={diagnosis}
              onChange={(event) => setDiagnosis(event.target.value)}
              placeholder="Migraine"
            />
          </label>

          <label>
            Medicines
            <textarea
              required
              value={medicines}
              onChange={(event) => setMedicines(event.target.value)}
              placeholder="Medication, dosage, and duration"
            />
          </label>

          <label>
            Notes
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Follow-up instructions"
            />
          </label>

          <button type="submit" disabled={!selectedAppointment}>
            Save prescription
          </button>
        </form>
      </div>
    </section>
  )
}

export default DoctorDashboard
