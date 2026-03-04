import './section.css'
import './warranty.css'
import { Pill } from '../components/Pill.jsx'

const BRANDS = ['Blum', 'Godrej', 'Hettich', 'Ebco', 'Berlin']

export function WarrantyBrands() {
  return (
    <section id="warranty" className="section">
      <div className="container">
        <header className="sectionHeader">
          <div className="kicker">Warranty & hardware</div>
          <h2 className="h2">Built to last, backed by warranty.</h2>
          <p className="lead">
            We combine reliable materials with trusted hardware brands for long-term performance.
          </p>
        </header>

        <div className="grid2">
          <div className="cards">
            <div className="card">
              <h3 className="cardTitle">FLAT 10-year warranty¹</h3>
              <p className="cardText">
                Stay worry-free with our warranty policy on modular products.
              </p>
            </div>
            <div className="card">
              <h3 className="cardTitle">Up to 1-year on-site service warranty¹</h3>
              <p className="cardText">
                Warranty on on-site services such as painting, electrical, plumbing and more.
              </p>
            </div>
          </div>

          <div className="brandBox">
            <div className="brandBoxTitle">Selective hardware brands</div>
            <div className="pillRow">
              {BRANDS.map((b) => (
                <Pill key={b}>{b}</Pill>
              ))}
            </div>
            <div className="brandFineprint">¹ Terms & conditions apply.</div>
          </div>
        </div>
      </div>
    </section>
  )
}

