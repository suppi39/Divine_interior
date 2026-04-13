import './section.css'
import './about.css'

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <header className="sectionHeader">
          <div className="kicker">About us</div>
          <h2 className="h2">Divine Space Interiors</h2>
        </header>

        <div className="aboutGrid">
          <div className="aboutImage">
            <img
              src="/assets/gallery/about-interior-new.jpg"
              alt="Divine Space interior — Elegant library with custom built-in bookshelves and sophisticated design"
              loading="lazy"
            />
          </div>
          <div className="aboutContent">
        <div className="card">
          <p className="cardText">
            Divine Space is a passionate interior design studio founded in 2013 with a vision to
            transform everyday spaces into inspiring environments that reflect personality, comfort,
            and functionality. Over the years, we have successfully delivered numerous residential,
            commercial, and bespoke interior projects across Karnataka, earning the trust of our
            clients through creativity, quality craftsmanship, and attention to detail.
          </p>
          <p className="cardText" style={{ marginTop: 12 }}>
            At Divine Space, we believe that great design is not just about aesthetics — it’s about
            creating spaces that enhance the way people live and work. Our team works closely with
            clients to understand their needs, lifestyle, and aspirations, ensuring every project is
            thoughtfully planned and beautifully executed.
          </p>
          <p className="cardText" style={{ marginTop: 12 }}>
            From concept development and space planning to material selection and final execution,
            we provide end-to-end interior solutions tailored to each client. Our commitment to
            innovation, timely delivery, and superior quality has helped us build long-lasting
            relationships and a strong reputation in the industry.
          </p>
          <p className="cardText" style={{ marginTop: 12 }}>
            As we continue to grow, our mission remains the same: to design meaningful spaces that
            bring comfort, elegance, and a sense of harmony — turning every project into a truly
            “Divine Space.”
          </p>
        </div>
          </div>
        </div>
      </div>
    </section>
  )
}

