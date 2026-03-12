import './section.css'

const SERVICES = [
  {
    title: 'Design & space planning',
    text: 'Smart layouts, circulation, storage planning, and a cohesive style direction that fits your lifestyle.',
  },
  {
    title: 'Material & finish selection',
    text: 'Guidance across laminates, veneers, stones, fabrics, lighting temperatures, and durable hardware choices.',
  },
  {
    title: 'Project execution',
    text: 'Skilled craftsmanship, quality checks, and clear coordination across trades for smooth delivery.',
  },
  {
    title: 'Bespoke interiors',
    text: 'Custom solutions built to your space — wardrobes, TV units, pooja units, partitions, and more.',
  },
  {
    title: 'Nature wood craft furniture',
    text: 'Unique, handcrafted pieces from reclaimed and natural wood — console tables, coffee tables, benches, and custom furniture with organic, sculptural forms.',
  },
  {
    title: 'Gypsum plastering',
    text: 'Professional gypsum plastering and false ceiling work — smooth finishes, decorative moldings, recessed lighting integration, and modern ceiling designs.',
  },
]

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <header className="sectionHeader">
          <div className="kicker">Our services</div>
          <h2 className="h2">Design. Build. Deliver.</h2>
          <p className="lead">
            We provide end-to-end interior solutions — from first concepts to final installations —
            tailored to each client.
          </p>
        </header>

        <div className="cards">
          {SERVICES.map((s) => (
            <div className="card" key={s.title}>
              {s.image && (
                <div className="cardImageWrap">
                  <img src={s.image} alt="" className="cardImage" />
                </div>
              )}
              <h3 className="cardTitle">{s.title}</h3>
              <p className="cardText">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

