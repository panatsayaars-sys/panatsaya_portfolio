(()=>{
const stage=document.querySelector('.stage'),card=stage.querySelector('.credential'),motion=matchMedia('(prefers-reduced-motion: reduce)')
function tilt(x,y){
card.style.setProperty('--rx',(-y*2)+'deg')
card.style.setProperty('--ry',(x*3)+'deg')
}
stage.addEventListener('pointermove',e=>{
if(motion.matches)return
const r=stage.getBoundingClientRect()
tilt(2*(e.clientX-r.left)/r.width-1,2*(e.clientY-r.top)/r.height-1)
})
for(const type of ['pointerleave','pointercancel','pointerup'])stage.addEventListener(type,()=>tilt(0,0))
motion.addEventListener('change',()=>tilt(0,0))
})()
