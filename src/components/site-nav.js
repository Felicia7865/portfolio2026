import logo from '../assets/logo.png'
import { loop } from './nav-loops.js'

class SiteNav extends HTMLElement {
  connectedCallback() {
   this.innerHTML = `
  <header class="site-header">
    <nav class="nav container" aria-label="Main">
      <div class="nav__links">
        <a class="nav__link" href="/#work">work${loop('work')}</a>
        <button type="button" class="nav__link nav__link--soon" aria-describedby="play-soon">play${loop('play')}
          <span class="nav__soon" id="play-soon">coming soon</span>
        </button>
      </div>
      <a href="/" class="nav__logo" aria-label="Felicia, home">
        <img src="${logo}" alt="" />
      </a>
      <div class="nav__links nav__links--right">
        <a class="nav__link" href="/about">about${loop('about')}</a>
        <a class="nav__link" href="mailto:felicia.syip16@gmail.com">say hi${loop('say hi')}</a>
      </div>
    </nav>
  </header>
`

    // Touch screens have no hover, so a tap opens "play" and a tap elsewhere closes it
    const soon = this.querySelector('.nav__link--soon')
    soon.addEventListener('click', () => soon.classList.add('is-open'))
    soon.addEventListener('blur', () => soon.classList.remove('is-open'))
    this.onOutside = (e) => {
      if (!soon.contains(e.target)) soon.classList.remove('is-open')
    }
    document.addEventListener('pointerdown', this.onOutside)
  }

  disconnectedCallback() {
    document.removeEventListener('pointerdown', this.onOutside)
  }
}

customElements.define('site-nav', SiteNav)