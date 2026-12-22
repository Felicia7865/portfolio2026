import './home.css'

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