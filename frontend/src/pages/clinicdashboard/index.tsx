import { useState } from 'react'
import type { FormEvent } from 'react'
import type { ClinicAppointment, ClinicUser, FollowUpTask, Patient } from '../../App'
import './index.css'

type ClinicDashboardProps = {
  appointments: ClinicAppointment[]
  clinic: ClinicUser
  onCompleteTask: (taskId: string) => void
  onCreateAppointment: (appointment: Omit<ClinicAppointment, 'id'>) => void
  onMarkPatientPaid: (patientId: string) => void
  onUpdateAppointmentStatus: (
    appointmentId: string,
    status: ClinicAppointment['status'],
  ) => void
  patients: Patient[]
  tasks: FollowUpTask[]
}

const navItems = ['Overview', 'Schedule', 'Patients', 'Messages', 'Billing']
type DashboardSection = (typeof navItems)[number]

function ClinicDashboard({
  appointments,
  clinic,
  onCompleteTask,
  onCreateAppointment,
  onMarkPatientPaid,
  onUpdateAppointmentStatus,
  patients,
  tasks,
}: ClinicDashboardProps) {
  const [activeSection, setActiveSection] = useState<DashboardSection>('Overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [isCreatingAppointment, setIsCreatingAppointment] = useState(false)
  const [newAppointmentPatientId, setNewAppointmentPatientId] = useState(patients[0]?.id ?? '')
  const [newAppointmentService, setNewAppointmentService] = useState('Consultation')
  const [newAppointmentTime, setNewAppointmentTime] = useState('03:30 PM')

  const patientById = (patientId: string) =>
    patients.find((patient) => patient.id === patientId)

  const nextAppointment = appointments[0]
  const nextPatient = nextAppointment ? patientById(nextAppointment.patientId) : null

  const normalizedSearch = searchQuery.trim().toLowerCase()
  const patientMatchesSearch = (patient: Patient | undefined) => {
    if (!normalizedSearch || !patient) {
      return true
    }

    return [patient.name, patient.phone, patient.channel, patient.lastContact]
      .some((value) => value.toLowerCase().includes(normalizedSearch))
  }
  const appointmentMatchesSearch = (appointment: ClinicAppointment) => {
    const patient = patientById(appointment.patientId)

    if (!normalizedSearch) {
      return true
    }

    return [
      patient?.name ?? '',
      patient?.phone ?? '',
      appointment.service,
      appointment.time,
      appointment.status,
    ].some((value) => value.toLowerCase().includes(normalizedSearch))
  }
  const filteredAppointments = appointments.filter(appointmentMatchesSearch)
  const filteredTasks = tasks.filter((task) => patientMatchesSearch(patientById(task.patientId)))
  const searchedPatients = patients.filter(patientMatchesSearch)
  const filteredPatients = activeSection === 'Billing'
    ? searchedPatients.filter((patient) => patient.paymentStatus !== 'Paid')
    : searchedPatients
  const showSchedule = activeSection === 'Overview' || activeSection === 'Schedule'
  const showRightColumn = (
    activeSection === 'Overview' ||
    activeSection === 'Schedule' ||
    activeSection === 'Messages'
  )
  const showPatients = (
    activeSection === 'Overview' ||
    activeSection === 'Patients' ||
    activeSection === 'Messages' ||
    activeSection === 'Billing'
  )
  const scheduleTitle = activeSection === 'Schedule' ? 'Appointments' : 'Today\'s patient flow'
  const scheduleEyebrow = activeSection === 'Schedule' ? 'Schedule' : 'Live schedule'
  const patientsTitle = activeSection === 'Billing'
    ? 'Payment follow-up'
    : activeSection === 'Messages'
      ? 'Patient conversations'
      : 'Recent profiles'
  const patientsEyebrow = activeSection === 'Billing'
    ? 'Billing'
    : activeSection === 'Messages'
      ? 'Messages'
      : 'Patient list'
  const taskHeading = activeSection === 'Messages' ? 'Open conversations' : 'Needs attention'
  const taskEyebrow = activeSection === 'Messages' ? 'Messages' : 'Priority queue'
  const channelHeading = activeSection === 'Messages' ? 'Channels' : 'Patient responses'

  const handleCreateAppointment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!newAppointmentPatientId || !newAppointmentService || !newAppointmentTime) {
      return
    }

    onCreateAppointment({
      patientId: newAppointmentPatientId,
      service: newAppointmentService,
      time: newAppointmentTime,
      status: 'Pending',
    })
    setNewAppointmentService('Consultation')
    setNewAppointmentTime('03:30 PM')
    setIsCreatingAppointment(false)
    setActiveSection('Schedule')
  }

  return (
    <section className="clinic-dashboard">
      <aside className="dashboard-rail" aria-label="Clinic workspace navigation">
        <div className="rail-clinic-card">
          <strong>{clinic.clinicName}</strong>
          <small>{clinic.clinicType} - Phnom Penh</small>
        </div>
        <nav>
          {navItems.map((item) => (
            <button
              className={item === activeSection ? 'active' : ''}
              key={item}
              type="button"
              onClick={() => setActiveSection(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      <div className="dashboard-workspace">
        <header className="top-toolbar">
          <div className="workspace-actions">
            <label>
              <input
                value={searchQuery}
                placeholder="Search patient, phone, appointment"
                onChange={(event) => setSearchQuery(event.target.value)}
              />
            </label>
            {searchQuery && (
              <button
                className="secondary-button"
                type="button"
                onClick={() => setSearchQuery('')}
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCreatingAppointment((currentValue) => !currentValue)}
            >
              {isCreatingAppointment ? 'Close' : 'New appointment'}
            </button>
          </div>
        </header>

        {isCreatingAppointment && (
          <form className="appointment-composer" onSubmit={handleCreateAppointment}>
            <label>
              Patient
              <select
                required
                value={newAppointmentPatientId}
                onChange={(event) => setNewAppointmentPatientId(event.target.value)}
              >
                {patients.map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Service
              <input
                required
                value={newAppointmentService}
                onChange={(event) => setNewAppointmentService(event.target.value)}
              />
            </label>
            <label>
              Time
              <input
                required
                value={newAppointmentTime}
                onChange={(event) => setNewAppointmentTime(event.target.value)}
              />
            </label>
            <button type="submit">Add to schedule</button>
          </form>
        )}

        <div className="workspace-grid">
          {showSchedule && <section className="schedule-surface">
            <div className="surface-heading">
              <div>
                <span>{scheduleEyebrow}</span>
                <h2>{scheduleTitle}</h2>
              </div>
              <div className="next-visit">
                <span>Next visit</span>
                <strong>
                  {nextAppointment?.time ?? 'No appointment'}
                  {nextPatient ? ` - ${nextPatient.name}` : ''}
                </strong>
              </div>
            </div>

            <div className="appointment-table" role="table" aria-label="Appointments">
              <div className="table-head" role="row">
                <span>Patient</span>
                <span>Service</span>
                <span>Time</span>
                <span>Status</span>
                <span>Action</span>
              </div>
              {filteredAppointments.length === 0 && (
                <p className="surface-empty">No appointments match your current view.</p>
              )}
              {filteredAppointments.map((appointment) => {
                const patient = patientById(appointment.patientId)

                return (
                  <article className="appointment-row" key={appointment.id} role="row">
                    <div>
                      <strong>{patient?.name ?? 'Patient'}</strong>
                      <small>{patient?.phone ?? 'No phone'}</small>
                    </div>
                    <span>{appointment.service}</span>
                    <strong className="row-time">{appointment.time}</strong>
                    <span className={`clinic-status ${appointment.status.toLowerCase()}`}>
                      {appointment.status}
                    </span>
                    <div className="row-actions">
                      <button
                        disabled={appointment.status === 'Confirmed'}
                        type="button"
                        onClick={() => onUpdateAppointmentStatus(appointment.id, 'Confirmed')}
                      >
                        Confirm
                      </button>
                      <button
                        className="secondary-button"
                        disabled={appointment.status === 'Missed'}
                        type="button"
                        onClick={() => onUpdateAppointmentStatus(appointment.id, 'Missed')}
                      >
                        Missed
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>}

          {showRightColumn && <aside className="right-column">
            <section className="queue-surface">
              <div className="surface-heading compact">
                <div>
                  <span>{taskEyebrow}</span>
                  <h2>{taskHeading}</h2>
                </div>
              </div>
              {filteredTasks.length === 0 ? (
                <p className="empty-state">No follow-up tasks left.</p>
              ) : (
                filteredTasks.map((task) => {
                  const patient = patientById(task.patientId)

                  return (
                    <article className="task-row" key={task.id}>
                      <div>
                        <strong>{patient?.name ?? 'Patient'}</strong>
                        <span className={`priority ${task.priority.toLowerCase()}`}>
                          {task.priority}
                        </span>
                      </div>
                      <p>{task.reason}</p>
                      <footer>
                        <small>{task.due}</small>
                        <button type="button" onClick={() => onCompleteTask(task.id)}>
                          Done
                        </button>
                      </footer>
                    </article>
                  )
                })
              )}
            </section>

            <section className="queue-surface">
              <div className="surface-heading compact">
                <div>
                  <span>Channels</span>
                  <h2>{channelHeading}</h2>
                </div>
              </div>
              {['Telegram', 'Messenger', 'SMS'].map((channel) => {
                const count = patients.filter((patient) => patient.channel === channel).length
                const percent = Math.max(
                  18,
                  Math.round((count / Math.max(patients.length, 1)) * 100),
                )

                return (
                  <div className="channel-row" key={channel}>
                    <div>
                      <strong>{channel}</strong>
                      <span>{count} patient{count === 1 ? '' : 's'}</span>
                    </div>
                    <div className="channel-bar" aria-hidden="true">
                      <span style={{ width: `${percent}%` }}></span>
                    </div>
                  </div>
                )
              })}
            </section>
          </aside>}

          {showPatients && <section className="patients-surface">
            <div className="surface-heading">
              <div>
                <span>{patientsEyebrow}</span>
                <h2>{patientsTitle}</h2>
              </div>
              <p>
                {activeSection === 'Billing'
                  ? 'Patients who still need payment action'
                  : 'Communication, follow-up, and payment status'}
              </p>
            </div>

            <div className="patient-list">
              {filteredPatients.length === 0 && (
                <p className="surface-empty">No patients match your current view.</p>
              )}
              {filteredPatients.map((patient) => (
                <article className="patient-row" key={patient.id}>
                  <div>
                    <strong>{patient.name}</strong>
                    <small>{patient.phone} - {patient.channel}</small>
                  </div>
                  <p>{patient.lastContact}</p>
                  <span className={`follow-up ${patient.followUpStatus.toLowerCase()}`}>
                    {patient.followUpStatus}
                  </span>
                  <span className={`payment ${patient.paymentStatus.toLowerCase()}`}>
                    {patient.paymentStatus}
                  </span>
                  <button
                    className="secondary-button"
                    disabled={patient.paymentStatus === 'Paid'}
                    type="button"
                    onClick={() => onMarkPatientPaid(patient.id)}
                  >
                    {patient.paymentStatus === 'Paid' ? 'Paid' : 'Mark Paid'}
                  </button>
                </article>
              ))}
            </div>
          </section>}
        </div>
      </div>
    </section>
  )
}

export default ClinicDashboard
