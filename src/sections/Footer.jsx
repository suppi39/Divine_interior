import './footer.css'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footerInner">
        <div className="footerBrand">
          <img src="/assets/logo.svg" alt="Divine Space logo" className="footerLogo" />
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

