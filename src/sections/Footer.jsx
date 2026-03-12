import './footer.css'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footerInner">
        <div className="footerBrand">
          <div className="footerLogoWrap">
            <img src="/assets/logo.png" alt="Divine Space logo" className="footerLogo" />
            <span className="logoTagline">Homes • Interiors • Exteriors</span>
          </div>
          <div>
            <div className="footerTitle">Divine Space Interiors</div>
            <div className="footerSub">Meaningful spaces. Comfort. Elegance. Harmony.</div>
          </div>
        </div>
        <div className="footerMeta">© {year} Divine Space. All rights reserved.</div>
      </div>
    </footer>
  )
}

