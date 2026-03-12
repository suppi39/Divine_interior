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
                <span>Name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </label>
              <label className="field">
                <span>Phone</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                />
              </label>
            </div>
            <label className="field">
              <span>Message</span>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} />
            </label>

            <div className="contactActions">
              <button className="btn btnPrimary" type="submit">
                WhatsApp us
              </button>
              <a className="btn btnGhost" href="mailto:hello@divinespace.in">
                Email
              </a>
              <a className="btn btnGhost" href="tel:+918618640424">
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

