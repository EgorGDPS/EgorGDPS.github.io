const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
function draw(){
 const w = canvas.width = Math.round(canvas.clientWidth/3)
 const h = canvas.height = Math.round(canvas.clientHeight/3)
 const mobile = w<h*1.9
 const cx=Math.floor(w*(mobile?.62:.76)), horizon=Math.floor(h*(mobile?.82:.7))
 const radius=Math.round(Math.min(w*.15,h*.21))
 let seed=93
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 function rect(color,x,y,width=1,height=1){
  ctx.fillStyle=color
  ctx.fillRect(Math.floor(x),Math.floor(y),Math.ceil(width),Math.ceil(height))
 }
 const sky=ctx.createLinearGradient(0,0,0,h)
 ;['#201442','#563593','#be61bb','#ff9392','#713ab1','#211745'].forEach((c,i)=>sky.addColorStop([0,.32,horizon/h-.12,horizon/h,horizon/h+.045,1][i],c))
 rect(sky,0,0,w,h)
 for(let i=0;i<w*.4;i++){
  const x=rand()*w,y=rand()*horizon*.75
  rect('#ffeaffaa',x,y)
  if(i%11===0){rect('#fff0ff',x-1,y,3);rect('#fff0ff',x,y-1,1,3)}
 }
 for(let i=-radius;i<=radius;i++){
  const r=Math.round(Math.sqrt(radius**2-i**2))
  if(i<4||i%4)rect(i<0?'#fff4bc':'#ffc497',cx-r,horizon-radius-4+i,r*2)
 }
 for(let i=0;i<45;i++)rect('#ffa2bc55',rand()*w,horizon-rand()*radius*1.5,rand()*22)
 for(let i=0;i<300;i++){
  const y=rand()*(h-horizon)
  rect(i%2?'#f7a6fc55':'#29125166',rand()*w,horizon+y,rand()*15)
  if(i%3===0)rect('#ffb499aa',cx+(rand()-.5)*(radius+y)-3,horizon+y,rand()*8)
 }
 ;['#9250a5','#582e89','#321f64','#171334'].forEach((color,k)=>{
  let noise=0
  for(let x=0;x<w;x++){
   noise=noise*.91+rand()*2-1
   const d=Math.abs(x-cx)
   const y=horizon+k*7- Math.min(35,d*.32)*(1+.28*Math.sin(x*.13+k*3)+.18*Math.sin(x*.31))+noise
   rect(color,x,y,1,Math.max(0,horizon+k*2-y))
   if(k===3){
    const bank=horizon+5+Math.max(0,48-d)*.82
    rect(color,x,bank,1,h-bank)
    if(y>=horizon+6) continue
    rect(color,x,y,1,horizon+6-y)
    if(rand()<.22){
     const size=3+rand()*Math.min(32,d*.39)
     for(let j=0;j<size;j++){
      const r=Math.floor(j*.21*(1-(j%5)*.09))
      rect(color,x-r,y-size+j,2*r+1,2)
     }
    }
   }
  }
 })
}
new ResizeObserver(draw).observe(canvas)
