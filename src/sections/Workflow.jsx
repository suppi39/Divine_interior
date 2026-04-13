import './section.css'
import './workflow.css'

const STEPS = [
  { 
    title: 'Meet a Designer', 
    text: 'Share your ideas, lifestyle needs, and budget. We align on style & scope.',
    icon: '👥',
    payment: 'Free Consultation',
    duration: '1-2 Hours'
  },
  { 
    title: 'Book a Renovation', 
    text: '5% payment to confirm the project and lock in the execution schedule.',
    icon: '📋',
    payment: '5% Payment',
    duration: '1-3 Days'
  },
  { 
    title: 'Execution Begins', 
    text: '60% payment at kickoff. Production & site work starts with regular updates.',
    icon: '🔨',
    payment: '60% Payment',
    duration: '2-8 Weeks'
  },
  { 
    title: 'Final Installations', 
    text: '100% payment on completion. Handover with final checks and finishing touches.',
    icon: '✨',
    payment: '35% Final Payment',
    duration: '1-2 Weeks'
  },
]

export function Workflow() {
  return (
    <section id="workflow" className="section">
      <div className="container">
        <header className="sectionHeader">
          <div className="kicker">Our Workflow</div>
          <h2 className="h2">Your Journey to a Divine Space</h2>
          <p className="lead">
            From concept to completion - a transparent roadmap that ensures quality, timelines, and your peace of mind.
          </p>
        </header>

        <div className="roadmapContainer">
          <div className="roadmapPath">
            {STEPS.map((step, idx) => (
              <div className="roadmapStep" key={step.title}>
                <div className="stepConnector">
                  {idx < STEPS.length - 1 && <div className="connectorLine"></div>}
                </div>
                
                <div className="stepCard">
                  <div className="stepNumber">{String(idx + 1).padStart(2, '0')}</div>
                  <div className="stepIcon">{step.icon}</div>
                  <div className="stepContent">
                    <h3 className="stepTitle">{step.title}</h3>
                    <p className="stepDescription">{step.text}</p>
                    <div className="stepDetails">
                      <div className="stepPayment">{step.payment}</div>
                      <div className="stepDuration">{step.duration}</div>
                    </div>
                  </div>
                  <div className="stepGlow"></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="roadmapSummary">
            <div className="summaryCard">
              <h4>Complete Timeline</h4>
              <p>4-12 weeks total project duration</p>
            </div>
            <div className="summaryCard">
              <h4>Payment Structure</h4>
              <p>Flexible milestone-based payments</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

