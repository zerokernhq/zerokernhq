const menus = document.querySelectorAll("header details")
document.addEventListener("click", event => {
  for(const menu of menus) if (!menu.querySelector("summary").contains(event.target)) menu.open=false
})
document.addEventListener("keydown", event => {
  if(event.key==="Escape") for(const menu of menus) if(menu.open){
    menu.open=false
    menu.querySelector("summary").focus()
  }
})
