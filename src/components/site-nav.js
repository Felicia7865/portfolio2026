import logo from '../assets/logo.png'

class SiteNav extends HTMLElement {
  connectedCallback() {
   this.innerHTML = `
  <header class="site-header">
    <nav class="nav container" aria-label="Main">
      <div class="nav__links">
        <a href="/#work">work</a>
        <a href="/playground">play</a>
      </div>
      <a href="/" class="nav__logo" aria-label="Felicia, home">
        <img src="${logo}" alt="" />
      </a>
      <div class="nav__links nav__links--right">
        <a href="/about">about</a>
        <a href="mailto:felicia.syip16@gmail.com">say hi</a>
      </div>
    </nav>
  </header>
`
  }
}

customElements.define('site-nav', SiteNav)