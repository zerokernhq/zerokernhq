const header = document.querySelector('header')
const menu = document.querySelector('#menu')
const trigger = header.querySelector('.menu-toggle')
const socials = header.querySelector('.desktop details')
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
  socials.open = false
}

document.addEventListener('click', (event) => {
  if (!socials.querySelector('summary').contains(event.target)) socials.open = false
})
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  if (!menu.hidden) {
    setMenu(false)
    trigger.focus({ preventScroll: true })
  } else if (socials.open) {
    socials.open = false
    socials.querySelector('summary').focus()
  }
})
