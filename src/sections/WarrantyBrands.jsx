import './section.css'
import './warranty.css'
import { Pill } from '../components/Pill.jsx'

const BRANDS = [
  { name: 'Godrej', logo: '/assets/brands/godrej.png' },
  { name: 'Hettich', logo: '/assets/brands/hettich.png' },
  { name: 'Ebco', logo: '/assets/brands/ebco.png' }
]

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
              <h3 className="cardTitle">FLAT 10-year warranty*</h3>
              <p className="cardText">
                Stay worry-free with our warranty policy on modular products.
              </p>
            </div>
            <div className="card">
              <h3 className="cardTitle">Up to 1-year on-site service warranty*</h3>
              <p className="cardText">
                Warranty on on-site services such as painting, electrical, plumbing and more.
              </p>
            </div>
          </div>

          <div className="brandBox">
            <div className="brandBoxTitle">Selective hardware brands</div>
            <div className="brandLogos">
              {BRANDS.map((brand) => (
                <div key={brand.name} className="brandLogo">
                  <img 
                    src={brand.logo} 
                    alt={brand.name} 
                    title={brand.name}
                  />
                </div>
              ))}
            </div>
            <div className="brandFineprint">* Terms & conditions apply.</div>
          </div>
        </div>
      </div>
    </section>
  )
}

