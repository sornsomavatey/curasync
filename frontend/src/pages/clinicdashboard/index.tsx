import type { ClinicAppointment, ClinicUser, FollowUpTask, Patient } from '../../App'
import './index.css'

type ClinicDashboardProps = {
  appointments: ClinicAppointment[]
  clinic: ClinicUser
  onCompleteTask: (taskId: string) => void
  onMarkPatientPaid: (patientId: string) => void
  onUpdateAppointmentStatus: (
    appointmentId: string,
    status: ClinicAppointment['status'],
  ) => void
  patients: Patient[]
  tasks: FollowUpTask[]
}

function ClinicDashboard({
  appointments,
  clinic,
  onCompleteTask,
  onMarkPatientPaid,
  onUpdateAppointmentStatus,
  patients,
  tasks,
}: ClinicDashboardProps) {
  const patientById = (patientId: string) =>
    patients.find((patient) => patient.id === patientId)

  const confirmedAppointments = appointments.filter(
    (appointment) => appointment.status === 'Confirmed',
  ).length
  const missedAppointments = appointments.filter(
    (appointment) => appointment.status === 'Missed',
  ).length
  const unpaidPatients = patients.filter(
    (patient) => patient.paymentStatus === 'Unpaid' || patient.paymentStatus === 'Pending',
  ).length

  return (
    <section className="clinic-dashboard">
      <div className="clinic-dashboard-header">
        <div>
          <span>Clinic dashboard</span>
          <h1>{clinic.clinicName}</h1>
          <p>
            Manage appointments, reminders, missed calls, payment follow-up, and
            patient communication from one front-desk workspace.
          </p>
        </div>
        <div className="clinic-meta">
          <strong>{clinic.clinicType}</strong>
          <small>{clinic.contactName}</small>
        </div>
      </div>

      <div className="metric-grid">
        <article>
          <span>Today</span>
          <strong>{appointments.length}</strong>
          <p>Appointments</p>
        </article>
        <article>
          <span>Confirmed</span>
          <strong>{confirmedAppointments}</strong>
          <p>Patients replied</p>
        </article>
        <article>
          <span>Missed</span>
          <strong>{missedAppointments}</strong>
          <p>Needs recovery</p>
        </article>
        <article>
          <span>Unpaid</span>
          <strong>{unpaidPatients}</strong>
          <p>Payment follow-up</p>
        </article>
        <article>
          <span>Tasks</span>
          <strong>{tasks.length}</strong>
          <p>Follow-ups needed</p>
        </article>
      </div>

      <div className="clinic-grid">
        <div className="clinic-panel appointments-panel">
          <div className="panel-heading">
            <h2>Today's Appointments</h2>
            <p>Confirm, recover, or reschedule patients quickly.</p>
          </div>
          {appointments.map((appointment) => {
            const patient = patientById(appointment.patientId)

            return (
              <article className="appointment-row" key={appointment.id}>
                <div>
                  <strong>{patient?.name ?? 'Patient'}</strong>
                  <small>{appointment.service}</small>
                </div>
                <span>{appointment.time}</span>
                <span className={`clinic-status ${appointment.status.toLowerCase()}`}>
                  {appointment.status}
                </span>
                <div className="row-actions">
                  <button
                    type="button"
                    onClick={() => onUpdateAppointmentStatus(appointment.id, 'Confirmed')}
                  >
                    Confirm
                  </button>
                  <button
                    className="secondary-button"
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

        <div className="clinic-panel follow-up-panel">
          <div className="panel-heading">
            <h2>Follow-Up Tasks</h2>
            <p>Recover missed calls and keep treatment follow-up moving.</p>
          </div>
          {tasks.length === 0 ? (
            <p className="empty-state">No follow-up tasks left.</p>
          ) : (
            tasks.map((task) => {
              const patient = patientById(task.patientId)

              return (
                <article className="task-card" key={task.id}>
                  <div>
                    <strong>{patient?.name ?? 'Patient'}</strong>
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </div>
                  <p>{task.reason}</p>
                  <small>{task.due}</small>
                  <button type="button" onClick={() => onCompleteTask(task.id)}>
                    Mark Done
                  </button>
                </article>
              )
            })
          )}
        </div>

        <div className="clinic-panel patient-panel">
          <div className="panel-heading">
            <h2>Patient Profiles</h2>
            <p>Basic communication and payment status in one place.</p>
          </div>
          {patients.map((patient) => (
            <article className="patient-row" key={patient.id}>
              <div>
                <strong>{patient.name}</strong>
                <small>{patient.phone} · {patient.channel}</small>
              </div>
              <p>{patient.lastContact}</p>
              <span className={`payment ${patient.paymentStatus.toLowerCase()}`}>
                {patient.paymentStatus}
              </span>
              <button
                className="secondary-button"
                type="button"
                onClick={() => onMarkPatientPaid(patient.id)}
              >
                Mark Paid
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ClinicDashboard
