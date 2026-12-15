const header = document.querySelector('header')
const menu = document.querySelector('#menu')
const trigger = header.querySelector('.menu-toggle')
const desktop = header.querySelector('.desktop')
const background = document.querySelectorAll('main, footer')

function setMenu(open) {
  trigger.setAttribute('aria-expanded', String(open))
  trigger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  menu.hidden = !open
  menu.inert = !open
  for (const section of background) section.inert = open
  if (open) menu.scrollTop = 0
}

trigger.onclick = () => setMenu(menu.hidden)
header.addEventListener('click', (event) => {
  if (!menu.hidden && event.target.closest('a')) setMenu(false)
})

matchMedia('(max-width: 800px)').onchange = () => {
  setMenu(false)
  desktop.querySelector('details[open]')?.removeAttribute('open')
}

document.addEventListener('focusin', (event) => {
  const dropdown = desktop.querySelector('details[open]')
  if (dropdown && !dropdown.contains(event.target)) dropdown.open = false
})
document.addEventListener('click', (event) => {
  const dropdown = desktop.querySelector('details[open]')
  if (dropdown && !dropdown.querySelector('summary').contains(event.target)) dropdown.open = false
})
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  if (!menu.hidden) {
    setMenu(false)
    trigger.focus({ preventScroll: true })
    return
  }
  const dropdown = desktop.querySelector('details[open]')
  if (dropdown) {
    dropdown.open = false
    dropdown.querySelector('summary').focus()
  }
})
