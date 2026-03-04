import './section.css'
import './workflow.css'

const STEPS = [
  { title: 'Meet a designer', text: 'Share your ideas, lifestyle needs, and budget. We align on style & scope.' },
  { title: 'Book a renovation', text: '5% payment to confirm the project and lock in the execution schedule.' },
  { title: 'Execution begins', text: '60% payment at kickoff. Production & site work starts with regular updates.' },
  { title: 'Final installations', text: '100% payment on completion. Handover with final checks and finishing touches.' },
]

export function Workflow() {
  return (
    <section id="workflow" className="section">
      <div className="container">
        <header className="sectionHeader">
          <div className="kicker">Our workflow</div>
          <h2 className="h2">A clear process, from first call to final install.</h2>
          <p className="lead">
            Transparent milestones make timelines predictable and keep quality consistent.
          </p>
        </header>

        <ol className="timeline">
          {STEPS.map((s, idx) => (
            <li className="timelineItem" key={s.title}>
              <div className="timelineIndex">{String(idx + 1).padStart(2, '0')}</div>
              <div className="timelineBody">
                <div className="timelineTitle">{s.title}</div>
                <div className="timelineText">{s.text}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

