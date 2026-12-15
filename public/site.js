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

const hero=document.querySelector(".hero")
if(hero){
  const scenes=[...hero.querySelectorAll(".scene")]
  let current=0
  function move(by){
    scenes[current].classList.remove("active")
    current=(current+by+scenes.length)%scenes.length
    scenes[current].classList.add("active")
    hero.dataset.slide=current
    document.querySelector("#current").textContent=String(current+1).padStart(2,"0")
    document.querySelector("#scene-name").textContent=["Origin","Drift","Echo"][current]
  }
  for(const button of hero.querySelectorAll("[data-step]")){
    button.onclick=()=>move(Number(button.dataset.step))
  }
  let start
  hero.addEventListener("touchstart",e=>{ start=e.touches.length===1?e.touches[0]:null },{passive:true})
  hero.addEventListener("touchend",e=>{
    if(!start)return
    const dx=e.changedTouches[0].clientX-start.clientX
    const dy=e.changedTouches[0].clientY-start.clientY
    if(Math.abs(dx)>60 && Math.abs(dx)>2*Math.abs(dy)) move(dx<0?1:-1)
    start=null
  })
  const audio=document.querySelector("#audio")
  let ctx,master
  function soundscape(){
    ctx=new AudioContext()
    master=ctx.createGain()
    master.gain.value=0
    master.connect(ctx.destination)
    for(const [index,hz] of [110,164.81,220.3,277.18,329.63,493.88].entries()){
      const tone=ctx.createOscillator(), volume=ctx.createGain()
      const swell=ctx.createOscillator(),depth=ctx.createGain()
      tone.frequency.value=hz
      swell.frequency.value=.035+index*.014
      volume.gain.value=.09/(index+1)
      depth.gain.value=volume.gain.value*.96
      swell.connect(depth).connect(volume.gain)
      tone.connect(volume).connect(master)
      tone.start()
      swell.start()
    }
  }
  function toggle(on){
    master.gain.setTargetAtTime(on?.44:0,ctx.currentTime,.14)
    audio.setAttribute("aria-pressed",String(on))
    document.querySelector("#sound-label").textContent=on?"Sound on":"Sound off"
  }
  audio.onclick=async()=>{
    try{
      if(!ctx)soundscape()
      await ctx.resume()
      toggle(audio.getAttribute("aria-pressed")!=="true")
    }catch{
      audio.textContent="Sound unavailable"
      audio.disabled=true
    }
  }
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden && ctx){toggle(false);ctx.suspend()}
  })
}
