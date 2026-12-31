import logo from '../assets/logo.png'

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="footer">
        <div class="footer__top">
          <a class="footer__brand" href="/">
            <span class="doodle footer__logo"><img src="${logo}" alt="" loading="lazy" /></span>
            felicia
          </a>
          <nav class="footer__links" aria-label="Footer">
            <a href="/#work">work</a>
            <a href="/playground">play</a>
            <a href="/about">about</a>
          </nav>
          <div class="footer__meta">
            <span data-clock></span>
            <div class="footer__social">
              <!-- TODO: add your profile URLs -->
              <a href="#https://www.instagram.com/fyip.design/" aria-label="Instagram">
                <svg viewBox="0 0 32 32"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/felicia-yip/" aria-label="LinkedIn">
                <svg viewBox="0 0 32 32"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v6M8 7.5v.01M12 17v-6m0 2.5c0-3.5 5-3.5 5 0V17"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div class="footer__legal">
          <span>© 2026 felicia yip. all rights reserved.</span>
          <span>made with ♥ &amp; matcha lattes</span>
        </div>
      </footer>
    `
  }
}

customElements.define('site-footer', SiteFooter)
