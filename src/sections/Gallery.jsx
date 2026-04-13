import './section.css'

const GALLERY_IMAGES = [
  {
    id: 1,
    src: '/assets/gallery/living-room-4.jpg',
    alt: 'Modern Living Room with Wood Paneling',
    title: 'Contemporary Living Space'
  },
  {
    id: 2,
    src: '/assets/gallery/bedroom-2.jpg',
    alt: 'Elegant Bedroom with Built-in Wardrobes',
    title: 'Premium Wardrobe Design'
  },
  {
    id: 3,
    src: '/assets/gallery/luxury-living-new.jpg',
    alt: 'Elegant Living Room with Fireplace and Arched Alcoves',
    title: 'Luxury Living Room'
  },
  {
    id: 4,
    src: '/assets/gallery/modular-kitchen/kitchen-1.jpg',
    alt: 'Modern Kitchen Design',
    title: 'Modular Kitchen'
  },
  {
    id: 5,
    src: '/assets/gallery/living-room-3.jpg',
    alt: 'Premium Living Room with TV Unit',
    title: 'Modern TV Unit Design'
  },
  {
    id: 6,
    src: '/assets/gallery/bedroom-1.jpg',
    alt: 'Contemporary Bedroom Interior',
    title: 'Master Bedroom Suite'
  }
]

export function Gallery() {
  return (
    <section id="gallery" className="section">
      <div className="container">
        <header className="sectionHeader">
          <div className="kicker">Gallery</div>
          <h2 className="h2">Our Recent Projects</h2>
          <p className="lead">
            Explore our portfolio of completed interior design projects showcasing our craftsmanship and attention to detail.
          </p>
        </header>

        <div className="simpleGallery">
          {GALLERY_IMAGES.map((image) => (
            <div key={image.id} className="galleryItem">
              <img src={image.src} alt={image.alt} loading="lazy" />
              <div className="galleryItemOverlay">
                <h3 className="galleryItemTitle">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
