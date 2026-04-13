import './section.css'
import './gallery.css'

const GALLERY_CATEGORIES = [
  {
    id: 'modular-kitchen',
    title: 'MODULAR KITCHEN',
    description: 'Modern kitchen designs with premium finishes',
    image: '/assets/gallery/modular-kitchen/kitchen-1.jpg',
    images: [
      '/assets/gallery/modular-kitchen/kitchen-1.jpg',
      '/assets/gallery/modular-kitchen/kitchen-2.jpg'
    ]
  },
  {
    id: 'wardrobes',
    title: 'WARDROBES',
    description: 'Custom wardrobe solutions for every space',
    image: '/assets/gallery/wardrobes/wardrobe-2.jpg',
    images: [
      '/assets/gallery/wardrobes/wardrobe-1.jpg',
      '/assets/gallery/wardrobes/wardrobe-2.jpg'
    ]
  },
  {
    id: 'wood-craft',
    title: 'WOOD CRAFT',
    description: 'Handcrafted furniture from natural wood',
    image: '/assets/gallery/wood-craft/wood-craft-1.jpg',
    images: [
      '/assets/gallery/wood-craft/wood-craft-1.jpg',
      '/assets/gallery/wood-craft/wood-craft-2.jpg'
    ]
  },
  {
    id: 'gypsum-plastering',
    title: 'GYPSUM PLASTERING',
    description: 'Professional plastering and finishing work',
    image: '/assets/gallery/gypsum-plastering/gypsum-1.jpg',
    images: [
      '/assets/gallery/gypsum-plastering/gypsum-1.jpg'
    ]
  },
  {
    id: 'living-room',
    title: 'LIVING ROOM',
    description: 'Complete living room interior solutions',
    image: '/assets/gallery/living-room/living-room-2.jpg',
    images: [
      '/assets/gallery/living-room/living-room-1.jpg',
      '/assets/gallery/living-room/living-room-2.jpg'
    ]
  }
]

function CategoryCard({ category }) {
  return (
    <div className="galleryCard">
      <div className="galleryCardImage">
        <img src={category.image} alt={category.title} loading="lazy" />
        <div className="galleryCardOverlay">
          <div className="galleryCardContent">
            <h3 className="galleryCardTitle">{category.title}</h3>
            <p className="galleryCardDescription">{category.description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Offerings() {
  return (
    <section id="offerings" className="section">
      <div className="container">
        <header className="sectionHeader">
          <div className="kicker">What we offer</div>
          <h2 className="h2">Everything you need, under one roof.</h2>
          <p className="lead">
            From modular kitchens and wardrobes to complete home interiors — explore what we
            deliver with care.
          </p>
        </header>

        <div className="galleryGrid">
          {GALLERY_CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}
