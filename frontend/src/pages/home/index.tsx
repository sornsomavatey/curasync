import callsImage from '../../assets/clinicflow-calls.png'
import followupImage from '../../assets/clinicflow-followup.png'
import clinicImage from '../../assets/clinicflow-frontdesk.png'
import type { View } from '../../App'
import './index.css'

type HomePageProps = {
  onNavigate: (view: View) => void
}

function HomePage({ onNavigate }: HomePageProps) {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <div className="home-page">
      <section className="home-shell" id="home-top">
        <img className="hero-background-image" src={clinicImage} alt="" />
        <div className="hero-dashboard" aria-hidden="true">
          <div className="dashboard-window">
            <div className="window-top">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="dashboard-preview-grid">
              {[
                ['24', "Today's Appointments"],
                ['18', 'Confirmed Patients'],
                ['7', 'Missed Calls'],
                ['5', 'Unpaid Patients'],
                ['9', 'Follow-Ups Needed'],
              ].map(([value, label]) => (
                <div className="preview-metric" key={label}>
                  <strong>{value}</strong>
                  <p>{label}</p>
                </div>
              ))}
            </div>
            <div className="preview-list">
              <p><b>Dara Chan</b><span>Telegram reminder sent</span></p>
              <p><b>Vanna Lim</b><span>Missed call follow-up</span></p>
              <p><b>Sophea Kim</b><span>Payment confirmed</span></p>
            </div>
            <div className="floating-chip chip-reminder">Reminder sent</div>
            <div className="floating-chip chip-payment">KHQR pending</div>
            <div className="floating-chip chip-call">Missed call</div>
          </div>
        </div>

        <div className="hero-topline">
          <button className="hero-brand" type="button" onClick={() => onNavigate('home')}>
            ClinicFlow
          </button>

          <nav className="hero-nav" aria-label="Homepage navigation">
            <button type="button" onClick={() => scrollToSection('features')}>
              Features
            </button>
            <button type="button" onClick={() => scrollToSection('how-it-works')}>
              How It Works
            </button>
            <button type="button" onClick={() => scrollToSection('use-cases')}>
              Use Cases
            </button>
            <button type="button" onClick={() => scrollToSection('pricing')}>
              Pricing
            </button>
            <button type="button" onClick={() => onNavigate('login')}>
              Login
            </button>
          </nav>

          <div className="hero-top-actions">
            <button type="button" onClick={() => onNavigate('register')}>
              Book a Demo
            </button>
          </div>
        </div>

        <div className="home-copy">
          <span>A patient communication platform for Cambodia</span>
          <h1>Simplify Patient Communication for Cambodian Clinics</h1>
          <p>
            Manage appointments, reminders, patient follow-ups, missed calls,
            and payment tracking from one simple platform built for clinics in Cambodia.
          </p>
          <div className="hero-actions">
            <button type="button" onClick={() => onNavigate('register')}>
              Book a Demo
            </button>
            <button
              className="hero-secondary"
              type="button"
              onClick={() => scrollToSection('how-it-works')}
            >
              See How It Works
            </button>
          </div>
        </div>
      </section>

      <section className="home-section problem-section">
        <div className="problem-visual" aria-hidden="true">
          <svg className="problem-loop-art" viewBox="0 0 760 420" role="img">
            <defs>
              <linearGradient id="loopLeftGradient" x1="60" y1="70" x2="380" y2="355">
                <stop offset="0%" stopColor="#063f38" />
                <stop offset="48%" stopColor="#0f766e" />
                <stop offset="100%" stopColor="#d8c58d" />
              </linearGradient>
              <linearGradient id="loopRightGradient" x1="370" y1="70" x2="700" y2="355">
                <stop offset="0%" stopColor="#d8c58d" />
                <stop offset="45%" stopColor="#2c8a77" />
                <stop offset="100%" stopColor="#0b4d43" />
              </linearGradient>
              <linearGradient id="loopBadgeGradient" x1="330" y1="180" x2="400" y2="250">
                <stop offset="0%" stopColor="#e7d39a" />
                <stop offset="100%" stopColor="#0f766e" />
              </linearGradient>
              <clipPath id="leftLoopPhoto">
                <circle cx="195" cy="220" r="114" />
              </clipPath>
              <clipPath id="rightLoopPhoto">
                <circle cx="535" cy="220" r="114" />
              </clipPath>
            </defs>

            <circle className="loop-main loop-left-main" cx="195" cy="220" r="172" />
            <circle className="loop-main loop-right-main" cx="535" cy="220" r="172" />

            <circle className="photo-white-ring" cx="195" cy="220" r="126" />
            <circle className="photo-white-ring" cx="535" cy="220" r="126" />
            <image
              href={callsImage}
              x="65"
              y="90"
              width="260"
              height="260"
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#leftLoopPhoto)"
            />
            <image
              href={followupImage}
              x="405"
              y="90"
              width="260"
              height="260"
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#rightLoopPhoto)"
            />
            <circle className="photo-inner-line" cx="195" cy="220" r="114" />
            <circle className="photo-inner-line" cx="535" cy="220" r="114" />

          </svg>
        </div>

        <div className="problem-copy">
          <span>Clinic communication gaps</span>
          <h2>Patients slip away when every conversation lives in a different place.</h2>
          <p>
            Cambodian clinics often manage calls, Telegram messages, appointment
            notes, payment status, and reminders across separate tools. The result
            is missed visits, slow follow-up, repeated work, and a front desk that
            has to remember too much by hand.
          </p>
          <button type="button" onClick={() => scrollToSection('how-it-works')}>
            See the workflow
          </button>
        </div>
      </section>

      <section className="home-section solution-section">
        <div className="solution-copy">
          <span>Solution</span>
          <h2>One Platform for Clinic Communication and Follow-Up</h2>
          <p>
            Organize patient communication, appointment reminders, missed-call
            follow-up, payment status, and patient history in one easy dashboard.
          </p>
          <div className="solution-points" aria-label="ClinicFlow strengths">
            <span>Unified patient profile</span>
            <span>Reminder automation</span>
            <span>Follow-up visibility</span>
          </div>
          <div className="clinic-photo-card">
            <img src={clinicImage} alt="Clinic front desk staff managing patient communication" />
            <div className="photo-caption">Front desk work, organized from one screen</div>
          </div>
        </div>
        <div className="workflow-list" id="how-it-works">
          <div className="workflow-heading">
            <span>How it works</span>
            <strong>From first message to completed follow-up</strong>
          </div>
          {[
            'Patient contacts clinic',
            'Clinic creates patient profile',
            'Appointment is scheduled',
            'Reminder is sent through Telegram, SMS, or Messenger',
            'Patient confirms appointment',
            'Clinic tracks visit, payment, and follow-up',
          ].map((step, index) => (
            <div className="workflow-step" key={step}>
              <span>{index + 1}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section feature-section" id="features">
        <div className="section-heading">
          <span>Features</span>
          <h2>Everything Your Front Desk Needs to Stay Organized</h2>
        </div>
        <div className="card-grid feature-grid">
          {[
            ['Patient Profiles', 'Keep contact info, appointment history, payment status, and communication history in one place.'],
            ['Appointment Calendar', 'View today’s bookings, confirmed patients, cancellations, and missed visits.'],
            ['Automated Reminders', 'Send reminders through Telegram, SMS, or Messenger so patients do not forget.'],
            ['Missed Call Follow-Up', 'Track missed calls before potential patients choose another clinic.'],
            ['Two-Way Messaging', 'Message patients directly and link every conversation to their profile.'],
            ['Payment Tracking', 'Mark paid, unpaid, partially paid, or pending and send payment reminders.'],
            ['Review Requests', 'Send feedback requests after visits to improve service and trust.'],
            ['Clinic Dashboard', 'See appointments, missed calls, unpaid patients, and follow-up tasks together.'],
          ].map(([title, description], index) => (
            <article className="info-card feature-card" key={title}>
              <span className="card-marker">{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section localization-section">
        <div>
          <span>Cambodia localization</span>
          <h2>Designed for the Way Cambodian Clinics Communicate</h2>
          <p>
            Built around local workflows, patient behavior, and the channels
            clinics already use every day.
          </p>
        </div>
        <div className="localization-tags" aria-label="Cambodia-ready features">
          {[
            'Telegram support',
            'Messenger support',
            'SMS reminders',
            'KHQR-style payment tracking',
            'Khmer and English interface',
            'Mobile-friendly design',
            'Affordable for small clinics',
            'Easy for non-technical staff',
          ].map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>

      <section className="home-section use-cases-section" id="use-cases">
        <div className="section-heading">
          <span>Use cases</span>
          <h2>Built for Cambodian Healthcare Providers</h2>
        </div>
        <div className="card-grid use-case-grid">
          {[
            ['Dental Clinics', 'Reduce missed appointments, send treatment follow-ups, and collect patient feedback.'],
            ['Eye Clinics', 'Manage check-up reminders, prescription follow-ups, and patient return visits.'],
            ['General Clinics', 'Organize daily appointments, patient messages, and follow-up tasks.'],
            ['Skin and Beauty Clinics', 'Send session reminders, payment updates, and post-treatment care instructions.'],
            ['Small Hospitals', 'Help front-desk teams manage patient communication across departments.'],
            ['Labs and Diagnostic Centers', 'Send test reminders, result pickup notifications, and payment updates.'],
          ].map(([title, description]) => (
            <article className="info-card" key={title}>
              <span className="card-marker">Clinic</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section pricing-section" id="pricing">
        <div className="section-heading">
          <span>Pricing</span>
          <h2>Simple Pricing for Clinics of Every Size</h2>
        </div>
        <div className="pricing-grid">
          {[
            ['Starter', 'For small clinics', 'Patient profiles, appointment calendar, manual reminders, basic dashboard, payment status tracking.'],
            ['Growth', 'For busy clinics', 'Automated Telegram/SMS reminders, missed-call follow-up, two-way messaging, communication history.'],
            ['Pro', 'For multi-branch clinics', 'Multi-branch dashboard, advanced reports, KHQR integration, AI reply assistant, priority support.'],
          ].map(([tier, audience, details], index) => (
            <article
              className={`pricing-card${index === 1 ? ' pricing-card-featured' : ''}`}
              key={tier}
            >
              <div className="pricing-topline">
                <span>{tier}</span>
                {index === 1 && <small>Popular</small>}
              </div>
              <h3>{audience}</h3>
              <p>{details}</p>
              <button type="button" onClick={() => onNavigate('register')}>
                Request Pricing
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <span>ClinicFlow Cambodia</span>
        <h2>Stop losing patients because of poor communication.</h2>
        <p>
          Start with appointment reminders, missed-call follow-up, payment
          tracking, and patient profiles.
        </p>
        <button type="button" onClick={() => onNavigate('register')}>
          Talk to Our Team
        </button>
      </section>

      <footer className="home-footer">
        <strong>ClinicFlow</strong>
        <p>Patient communication and follow-up for Cambodian clinics.</p>
        <small>Phnom Penh, Cambodia · hello@clinicflow.kh</small>
      </footer>

      <button
        className="back-to-top"
        type="button"
        onClick={() => scrollToSection('home-top')}
        aria-label="Scroll back to top"
      >
        <span aria-hidden="true">^</span>
      </button>
    </div>
  )
}

export default HomePage
