import './home.css'

const revealElements = document.querySelectorAll('[data-reveal]')
const revealThreshold = 0.12

if (revealElements.length && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.intersectionRatio >= revealThreshold) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: revealThreshold })

  const viewportWidth = document.documentElement.clientWidth
  const viewportHeight = window.innerHeight

  revealElements.forEach((element) => {
    const bounds = element.getBoundingClientRect()
    const visibleWidth = Math.max(0, Math.min(bounds.right, viewportWidth) - Math.max(bounds.left, 0))
    const visibleHeight = Math.max(0, Math.min(bounds.bottom, viewportHeight) - Math.max(bounds.top, 0))
    const visibleRatio = bounds.width && bounds.height
      ? (visibleWidth * visibleHeight) / (bounds.width * bounds.height)
      : 0

    element.classList.add('reveal-ready')

    if (visibleRatio >= revealThreshold) {
      element.classList.add('is-visible')
    } else {
      revealObserver.observe(element)
    }
  })
}

// Sydney time, set once on load
const clock = document.querySelector('[data-clock]')
if (clock) {
  clock.textContent = new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Sydney',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  }).format(new Date())
}

// Project cards: a Figma-style bubble that follows the cursor
const bubbleCards = document.querySelectorAll('.card[data-bubble]')

if (bubbleCards.length) {
  const bubble = document.createElement('div')
  bubble.className = 'card-bubble'
  bubble.setAttribute('aria-hidden', 'true')
  document.body.append(bubble)

  const moveBubble = ({ clientX, clientY }) => {
    const gap = 14
    const flip = clientX + gap + bubble.offsetWidth > document.documentElement.clientWidth
    const x = flip ? clientX - gap - bubble.offsetWidth : clientX + gap
    bubble.classList.toggle('is-flipped', flip)
    bubble.style.translate = `${x}px ${clientY + gap}px`
  }

  bubbleCards.forEach((card) => {
    card.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return
      bubble.textContent = card.dataset.bubble
      bubble.style.setProperty('--card-accent', card.style.getPropertyValue('--card-accent'))
      moveBubble(event)
      bubble.classList.add('is-on')
    })
    card.addEventListener('pointermove', moveBubble)
    card.addEventListener('pointerleave', () => bubble.classList.remove('is-on'))
  })
}