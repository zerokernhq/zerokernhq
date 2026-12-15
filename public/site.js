const menu = document.querySelector('#menu')
const trigger = document.querySelector('header .menu-toggle')
const socials = document.querySelector('.desktop details')

trigger.onclick = () => {
  menu.showModal()
  trigger.setAttribute('aria-expanded', 'true')
}

menu.onclick = (event) => {
  if (event.target.closest('a, button')) menu.close()
}
menu.onclose = () => trigger.setAttribute('aria-expanded', 'false')

matchMedia('(max-width: 800px)').onchange = () => {
  menu.close()
  socials.open = false
}

document.addEventListener('click', (event) => {
  if (!socials.querySelector('summary').contains(event.target)) socials.open = false
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && socials.open) {
    socials.open = false
    socials.querySelector('summary').focus()
  }
})
