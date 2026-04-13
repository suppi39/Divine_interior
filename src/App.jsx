import './App.css'
import { Navbar } from './components/Navbar.jsx'
import { Hero } from './components/Hero.jsx'
import { About } from './sections/About.jsx'
import { Services } from './sections/Services.jsx'
import { Workflow } from './sections/Workflow.jsx'
import { WarrantyBrands } from './sections/WarrantyBrands.jsx'
import { Offerings } from './sections/Offerings.jsx'
import { Gallery } from './sections/Gallery.jsx'
import { Contact } from './sections/Contact.jsx'
import { Footer } from './sections/Footer.jsx'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Offerings />
        <About />
        <Services />
        <Workflow />
        <WarrantyBrands />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
