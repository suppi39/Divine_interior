import './section.css'
import './gallery.css'

const GALLERY_IMAGES = [
  { file: 'nature-wood-craft-console.png', alt: 'Nature wood craft console table from reclaimed wood' },
  { file: 'nature-wood-craft-coffee-table.png', alt: 'Nature wood craft coffee table in living room' },
  { file: 'plastering-construction-work.png', alt: 'Construction team performing plastering and painting work on ceiling and walls' },
  { file: '01-media-wall-marble-console.png', alt: 'Modern media wall with marble and wooden console' },
  { file: '03-living-room-marble-feature.png', alt: 'Living room with marble feature wall and recessed lighting' },
  { file: '04-tv-unit-dark-marble.png', alt: 'TV unit with dark marble and warm wooden media console' },
  { file: '05-living-space-custom-shelving.png', alt: 'Elegant living space with custom shelving' },
  { file: '06-showroom-red-accents.png', alt: 'Contemporary showroom with red accents and wood paneling' },
  { file: '07-living-room-built-in-cove.png', alt: 'Spacious living room with built-in unit and cove lighting' },
  { file: '08-vanity-pooja-unit.png', alt: 'Integrated vanity with mirrored cabinets and Pooja unit' },
  { file: '09-bedroom-marble-wardrobe.png', alt: 'Bedroom cabinetry with marble-patterned wardrobe' },
  { file: '11-modular-kitchen.png', alt: 'Modular kitchen with high-gloss cabinetry' },
  { file: '12-patio-vertical-garden.png', alt: 'Patio with vertical garden and wooden-framed glass doors' },
  { file: '13-living-room-tv-shelving.png', alt: 'Living room with TV console and warm wood shelving' },
  { file: '14-wardrobe-white-dark-wood.png', alt: 'Minimalist wardrobe with white and dark wood tones' },
  { file: '15-wall-unit-display-shelving.png', alt: 'Contemporary wall unit with integrated display shelving' },
  { file: '16-marble-entertainment-fireplace.png', alt: 'Marble entertainment wall with fireplace and niche lighting' },
  { file: '17-built-in-entertainment-center.png', alt: 'Polished floor and sleek built-in entertainment center' },
  { file: '18-tv-unit-marble-drawers.png', alt: 'TV unit with wood and marble-effect drawers' },
  { file: '19-warm-interior-accent-walls.png', alt: 'Warm interior with peach and yellow accent walls' },
  { file: '21-entrance-carved-door.png', alt: 'Classic entrance with carved wooden door and recessed lighting' },
  { file: '21-entrance-carved-door.png', alt: 'Elegant entrance with carved wooden door and recessed lights' },
  { file: '22-custom-cabinetry-niches.png', alt: 'Custom cabinetry with glossy finishes and display niches' },
  { file: '25-open-plan-living.png', alt: 'Open-plan living with sectional sofa and feature wall' },
  { file: '26-wood-paneling-lighting.png', alt: 'Wood paneling and contemporary lighting design' },
  { file: '27-living-room-polished-floor.png', alt: 'Modern living room with dark polished flooring' },
]

function Img({ src, alt }) {
  return (
    <div className="gItem">
      <img src={src} alt={alt} loading="lazy" />
      <div className="gFallback" aria-hidden="true" />
    </div>
  )
}

export function Gallery() {
  return (
    <section id="gallery" className="section">
      <div className="container">
        <header className="sectionHeader">
          <div className="kicker">Gallery</div>
          <h2 className="h2">A glimpse of our recent work.</h2>
          <p className="lead">
            From modular kitchens and wardrobes to complete home interiors — explore projects we've
            delivered with care.
          </p>
        </header>

        <div className="gGrid">
          {GALLERY_IMAGES.map((g, i) => (
            <Img key={g.file || g.url || i} src={g.url || `/assets/gallery/${g.file}`} alt={g.alt} />
          ))}
        </div>
      </div>
    </section>
  )
}
