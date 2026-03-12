import './section.css'

const OFFERINGS = [
  'Modular kitchens',
  'Modular wardrobes',
  'Nature wood craft furniture\'s',
  'Gypsum plastering',
  'Lighting',
  'Flooring',
  'Electrical work',
  'Civil work',
  'False ceiling',
  'Wall design & painting',
]

export function Offerings() {
  return (
    <section id="offerings" className="section">
      <div className="container">
        <header className="sectionHeader">
          <div className="kicker">What we offer</div>
          <h2 className="h2">Everything you need, under one roof.</h2>
          <p className="lead">
            Choose full-home interiors or specific services — we'll tailor the scope to your space.
          </p>
        </header>

        <div className="cards">
          {OFFERINGS.map((o) => (
            <div className="card" key={o}>
              <h3 className="cardTitle">{o}</h3>
              <p className="cardText">
                Thoughtfully planned, neatly executed, and finished to feel premium.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
