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

const openDropdown = () => desktop.querySelector('details[open]')
let hovered
for (const dropdown of desktop.querySelectorAll('details')) {
  let closeTimer
  dropdown.onpointerenter = (event) => {
    if (event.pointerType !== 'mouse') return
    clearTimeout(closeTimer)
    if (!dropdown.open) {
      hovered = dropdown
      dropdown.open = true
    }
  }
  dropdown.onpointerleave = (event) => {
    if (event.pointerType !== 'mouse') return
    closeTimer = setTimeout(() => {
      if (!dropdown.querySelector('.dropdown :focus-visible')) dropdown.open = false
    }, 170)
  }
}

matchMedia('(max-width: 800px)').onchange = () => {
  setMenu(false)
  openDropdown()?.removeAttribute('open')
}

document.addEventListener('focusin', (event) => {
  const dropdown = openDropdown()
  if (dropdown && !dropdown.contains(event.target)) dropdown.open = false
})
document.addEventListener('click', (event) => {
  const dropdown = openDropdown()
  if (dropdown && !dropdown.querySelector('summary').contains(event.target)) dropdown.open = false
  else if (dropdown && dropdown === hovered && event.detail) event.preventDefault()
  hovered = null
})
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  if (!menu.hidden) {
    setMenu(false)
    trigger.focus({ preventScroll: true })
    return
  }
  const dropdown = openDropdown()
  if (dropdown) {
    dropdown.open = false
    dropdown.querySelector('summary').focus()
  }
})

const inboxes = document.querySelector('.inboxes')
inboxes?.addEventListener('toggle', () => {
  inboxes.querySelector('div').inert = !inboxes.open
})
