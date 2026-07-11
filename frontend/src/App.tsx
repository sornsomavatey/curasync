import { useEffect, useState } from 'react'
import ClinicDashboard from './pages/clinicdashboard'
import HomePage from './pages/home'
import LoginPage from './pages/login'
import RegisterPage from './pages/register'
import './App.css'

export type View = 'home' | 'register' | 'login' | 'dashboard'

export type Role = 'patient' | 'doctor'

export type User = {
  id: string
  name: string
  email: string
  password: string
  role: Role
  specialty?: string
}

export type AppointmentStatus = 'pending' | 'approved' | 'rejected'

export type Appointment = {
  id: string
  patientId: string
  doctorId: string
  reason: string
  date: string
  status: AppointmentStatus
  createdAt: string
}

export type Prescription = {
  id: string
  appointmentId: string
  patientId: string
  doctorId: string
  diagnosis: string
  medicines: string
  notes: string
  createdAt: string
}

export type ClinicUser = {
  id: string
  clinicName: string
  contactName: string
  email: string
  password: string
  clinicType: string
}

export type Patient = {
  id: string
  name: string
  phone: string
  channel: 'Telegram' | 'SMS' | 'Messenger'
  lastContact: string
  paymentStatus: 'Paid' | 'Unpaid' | 'Partial' | 'Pending'
  followUpStatus: 'Needed' | 'Scheduled' | 'Completed'
}

export type ClinicAppointment = {
  id: string
  patientId: string
  time: string
  service: string
  status: 'Confirmed' | 'Pending' | 'Missed' | 'Cancelled'
}

export type FollowUpTask = {
  id: string
  patientId: string
  reason: string
  due: string
  priority: 'High' | 'Medium' | 'Low'
}

const demoClinic: ClinicUser = {
  id: 'clinic-1',
  clinicName: 'Sokha Dental Clinic',
  contactName: 'Dara Sok',
  email: 'clinic@clinicflow.test',
  password: 'clinic123',
  clinicType: 'Dental clinic',
}

const initialPatients: Patient[] = [
  {
    id: 'patient-1',
    name: 'Dara Chan',
    phone: '012 345 678',
    channel: 'Telegram',
    lastContact: 'Reminder sent today',
    paymentStatus: 'Pending',
    followUpStatus: 'Needed',
  },
  {
    id: 'patient-2',
    name: 'Sophea Kim',
    phone: '096 222 1188',
    channel: 'Messenger',
    lastContact: 'Confirmed yesterday',
    paymentStatus: 'Paid',
    followUpStatus: 'Scheduled',
  },
  {
    id: 'patient-3',
    name: 'Vanna Lim',
    phone: '010 888 552',
    channel: 'SMS',
    lastContact: 'Missed call at 9:20 AM',
    paymentStatus: 'Unpaid',
    followUpStatus: 'Needed',
  },
]

const initialAppointments: ClinicAppointment[] = [
  {
    id: 'appt-1',
    patientId: 'patient-1',
    time: '09:30 AM',
    service: 'Dental cleaning',
    status: 'Pending',
  },
  {
    id: 'appt-2',
    patientId: 'patient-2',
    time: '11:00 AM',
    service: 'Follow-up check',
    status: 'Confirmed',
  },
  {
    id: 'appt-3',
    patientId: 'patient-3',
    time: '02:15 PM',
    service: 'Consultation',
    status: 'Missed',
  },
]

const initialTasks: FollowUpTask[] = [
  {
    id: 'task-1',
    patientId: 'patient-3',
    reason: 'Return missed call and offer appointment slot',
    due: 'Today',
    priority: 'High',
  },
  {
    id: 'task-2',
    patientId: 'patient-1',
    reason: 'Send payment reminder with KHQR instructions',
    due: 'Tomorrow',
    priority: 'Medium',
  },
]

const viewPaths: Record<View, string> = {
  home: '/',
  register: '/book-demo',
  login: '/login',
  dashboard: '/clinic-dashboard',
}

const viewFromPath = (path: string): View => {
  const match = Object.entries(viewPaths).find(([, viewPath]) => viewPath === path)
  return match ? (match[0] as View) : 'home'
}

function App() {
  const [clinics, setClinics] = useState<ClinicUser[]>([demoClinic])
  const [currentClinic, setCurrentClinic] = useState<ClinicUser | null>(null)
  const [view, setView] = useState<View>(() => viewFromPath(window.location.pathname))
  const [patients, setPatients] = useState<Patient[]>(initialPatients)
  const [appointments, setAppointments] = useState<ClinicAppointment[]>(initialAppointments)
  const [tasks, setTasks] = useState<FollowUpTask[]>(initialTasks)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const handlePopState = () => {
      setNotice('')
      setView(viewFromPath(window.location.pathname))
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.title = view === 'home' ? 'ClinicFlow Cambodia' : `ClinicFlow | ${view}`
  }, [view])

  const selectView = (nextView: View) => {
    setNotice('')
    setView(nextView)

    const nextPath = viewPaths[nextView]
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ view: nextView }, '', nextPath)
    }
  }

  const registerClinic = (clinic: Omit<ClinicUser, 'id'>) => {
    const emailAlreadyExists = clinics.some(
      (item) => item.email.toLowerCase() === clinic.email.toLowerCase(),
    )

    if (emailAlreadyExists) {
      setNotice('That email is already registered. Try logging in instead.')
      return
    }

    const newClinic = {
      ...clinic,
      id: `clinic-${Date.now()}`,
    }

    setClinics((currentClinics) => [...currentClinics, newClinic])
    setCurrentClinic(newClinic)
    selectView('dashboard')
    setNotice(`Demo workspace created for ${newClinic.clinicName}.`)
  }

  const loginClinic = (email: string, password: string) => {
    const clinic = clinics.find(
      (item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password,
    )

    if (!clinic) {
      setNotice('Login failed. Use the demo clinic account or register a clinic.')
      return
    }

    setCurrentClinic(clinic)
    selectView('dashboard')
    setNotice(`Signed in to ${clinic.clinicName}.`)
  }

  const logout = () => {
    setCurrentClinic(null)
    selectView('home')
    setNotice('Signed out.')
  }

  const updateAppointmentStatus = (
    appointmentId: string,
    status: ClinicAppointment['status'],
  ) => {
    setAppointments((currentAppointments) =>
      currentAppointments.map((appointment) =>
        appointment.id === appointmentId ? { ...appointment, status } : appointment,
      ),
    )
    setNotice(`Appointment marked as ${status.toLowerCase()}.`)
  }

  const completeTask = (taskId: string) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
    setNotice('Follow-up task completed.')
  }

  const markPatientPaid = (patientId: string) => {
    setPatients((currentPatients) =>
      currentPatients.map((patient) =>
        patient.id === patientId ? { ...patient, paymentStatus: 'Paid' } : patient,
      ),
    )
    setNotice('Payment status updated.')
  }

  const createAppointment = (appointment: Omit<ClinicAppointment, 'id'>) => {
    setAppointments((currentAppointments) => [
      ...currentAppointments,
      {
        ...appointment,
        id: `appt-${Date.now()}`,
      },
    ])
    setNotice('Appointment added to today\'s schedule.')
  }

  const renderMainView = () => {
    if (view === 'register') {
      return <RegisterPage onRegister={registerClinic} onSwitchToLogin={() => selectView('login')} />
    }

    if (view === 'login') {
      return <LoginPage onLogin={loginClinic} onSwitchToRegister={() => selectView('register')} />
    }

    if (view === 'dashboard') {
      return (
        <ClinicDashboard
          appointments={appointments}
          clinic={currentClinic ?? demoClinic}
          onCompleteTask={completeTask}
          onCreateAppointment={createAppointment}
          onMarkPatientPaid={markPatientPaid}
          onUpdateAppointmentStatus={updateAppointmentStatus}
          patients={patients}
          tasks={tasks}
        />
      )
    }

    return <HomePage onNavigate={selectView} />
  }

  const isHomeView = view === 'home'
  const isDashboardView = view === 'dashboard'

  return (
    <div
      className={`app-shell ${
        isHomeView ? 'home-view' : isDashboardView ? 'dashboard-view' : 'app-view'
      }`}
    >
      {!isHomeView && (
        <header className="topbar">
          <button className="brand-button" type="button" onClick={() => selectView('home')}>
            ClinicFlow
          </button>
          <nav aria-label="Main navigation">
            <button type="button" onClick={() => selectView('register')}>
              Book Demo
            </button>
            <button type="button" onClick={() => selectView('login')}>
              Login
            </button>
            <button type="button" onClick={() => selectView('dashboard')}>
              Dashboard
            </button>
          </nav>
          {currentClinic ? (
            <button className="secondary-button" type="button" onClick={logout}>
              Logout
            </button>
          ) : (
            <span className="session-chip">Clinic demo</span>
          )}
        </header>
      )}

      {notice && !isHomeView && !isDashboardView && <p className="notice">{notice}</p>}

      <main>{renderMainView()}</main>
    </div>
  )
}

export default App
