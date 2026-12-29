import './case-study-back.css'
import arrow from '../assets/arrow-left.svg'

const TOP_ZONE = 24 // always visible at or above this scrollY
const THRESHOLD = 16 // px of travel before hiding or showing

class CaseStudyBack extends HTMLElement {
  #lastY = 0
  #frame = 0

  connectedCallback() {
    this.#render()
    this.#lastY = this.#scrollY()
    this.removeAttribute('data-hidden')
    window.addEventListener('scroll', this.#onScroll, { passive: true })
  }

  disconnectedCallback() {
    window.removeEventListener('scroll', this.#onScroll)
    cancelAnimationFrame(this.#frame)
    this.#frame = 0
  }

  #render() {
    if (this.querySelector('.cs-back')) return

    const link = document.createElement('a')
    link.className = 'cs-back'
    link.href = this.getAttribute('href') || '/'
    link.innerHTML = `
      <img src="${arrow}" alt="" />
      <span>back</span>
    `
    this.append(link)
  }

  // Clamped so rubber-band overscroll doesn't read as a change of direction
  #scrollY() {
    const max = document.documentElement.scrollHeight - window.innerHeight
    return Math.min(Math.max(window.scrollY, 0), Math.max(max, 0))
  }

  #onScroll = () => {
    if (this.#frame) return
    this.#frame = requestAnimationFrame(this.#update)
  }

  #update = () => {
    this.#frame = 0
    const y = this.#scrollY()
    const delta = y - this.#lastY

    if (y <= TOP_ZONE) {
      this.removeAttribute('data-hidden')
    } else if (Math.abs(delta) < THRESHOLD) {
      return // keep lastY, so slow scrolling still adds up
    } else {
      this.toggleAttribute('data-hidden', delta > 0)
    }

    this.#lastY = y
  }
}

customElements.define('case-study-back', CaseStudyBack)