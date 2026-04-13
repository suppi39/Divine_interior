import { useMemo, useState } from 'react'
import './section.css'
import './contact.css'

function buildWhatsAppLink({ name, phone, message }) {
  const text = `Hi Divine Space,%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(
    phone,
  )}%0A%0A${encodeURIComponent(message)}`
  const waNumber = '918618640424'
  return `https://wa.me/${waNumber}?text=${text}`
}

export function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('I’d like to discuss an interior project. Please call me back.')

  const wa = useMemo(() => buildWhatsAppLink({ name, phone, message }), [name, phone, message])

  return (
    <section id="contact" className="section">
      <div className="container">
        <header className="sectionHeader">
          <div className="kicker">Contact</div>
          <h2 className="h2">Let’s build your next space.</h2>
          <p className="lead">
            Share your requirements and we’ll schedule a consultation. Reach us on WhatsApp or call.
          </p>
        </header>

        <div className="contactGrid">
          <form
            className="contactCard"
            onSubmit={(e) => {
              e.preventDefault()
              window.open(wa, '_blank', 'noopener,noreferrer')
            }}
          >
            <div className="fieldRow">
              <label className="field">
                <span className="fieldLabel">NAME</span>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </label>
              <label className="field">
                <span className="fieldLabel">PHONE</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                />
              </label>
            </div>
            <label className="field">
              <span className="fieldLabel">MESSAGE</span>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} />
            </label>

            <div className="contactActions">
              <button className="btn btnPrimary" type="submit">
                <svg className="btnIcon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.488"/>
                </svg>
                WhatsApp us
              </button>
              <a className="btn btnGhost" href="https://mail.google.com/mail/?view=cm&to=hello@divinespace.in" target="_blank" rel="noopener noreferrer">
                <svg className="btnIcon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.749L12 10.724l9.615-6.903h.749c.904 0 1.636.732 1.636 1.636z"/>
                </svg>
                Email
              </a>
              <a className="btn btnGhost" href="tel:+918618640424">
                <svg className="btnIcon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                Call
              </a>
            </div>
          </form>

          <div className="contactCard info">
            <div className="infoBlock">
              <div className="infoTitle">Address</div>
              <div className="infoText">
                No. 03, 13th Block, Srirampura 2nd stage, Madhuvana Layout, Mysuru, Karnataka 570034
              </div>
            </div>
            <div className="infoBlock">
              <div className="infoTitle">Hours</div>
              <div className="infoText">Mon–Sat • 10:00 AM – 7:00 PM</div>
            </div>
            <a
              href="https://maps.app.goo.gl/7vCtrq1nKGS698EG9?g_st=iwb"
              target="_blank"
              rel="noopener noreferrer"
              className="mapPreview"
              aria-label="Open location in Google Maps"
            >
              <div className="mapGrid" />
              <div className="mapPin" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

