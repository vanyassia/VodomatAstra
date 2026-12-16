import views from './views.json'
export function fixedViews(canvas,refresh){
 const ctx=canvas.getContext('2d')
 const images=views.map(src=>{let img=new Image();img.onload=refresh;img.src=src;return img})
 const dpr=Math.min(devicePixelRatio,2)
 let area={}
 function draw(preset,angle,lcd,bottle,liters,vol,running){
  const w=canvas.clientWidth,h=canvas.clientHeight
  const mobile=getComputedStyle(document.body).display==='flex'
  const center=mobile?w/2:Math.min(w*.36,document.querySelector('section').offsetLeft/2+15)
  const height=Math.min(mobile?h-12:h-86,center*(preset?2.36:3.25))
  const y=mobile?(h-height)/2+12:(h-height)/2-28
  const scale=height/1080
  area={x:center,y,scale}
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
  }
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
  ctx.translate(center,y);ctx.scale(scale,scale)
  const img=images[preset?preset+3:angle]
  if(img.naturalWidth)ctx.drawImage(img,-450,0,900,1080)
  if(preset===2)ctx.drawImage(lcd,-110,158,223,99)
  if(preset===1)ctx.drawImage(lcd,280,174,170,82)
  if(!bottle.visible||preset===2||(!preset&&angle))return
  ctx.translate(preset?0:38,preset?912:529)
  const s=bottle.scale.y*(preset?1:.30)
  ctx.scale(s,s)
  if(running){
   ctx.fillStyle='#baf7ff';ctx.fillRect(-6,(preset?-700:-670)/s*(preset?1:.3),12,(preset?700:670)/s*(preset?1:.3)-445*liters/vol)
  }
  let g=ctx.createLinearGradient(-140,0,140,0)
  ;['#1271a8ad','#d2f9ffae','#74c9f49c','#3192c792','#97eeffcd'].forEach((c,i)=>g.addColorStop(i/4,c))
  ctx.fillStyle=g;ctx.lineWidth=4;ctx.strokeStyle='#c3f6ffd4'
  ctx.beginPath();ctx.moveTo(-36,-563);ctx.lineTo(-36,-519);ctx.bezierCurveTo(-36,-495,-140,-498,-140,-451);ctx.lineTo(-140,-30);ctx.quadraticCurveTo(-140,0,-109,0);ctx.lineTo(109,0);ctx.quadraticCurveTo(140,0,140,-30);ctx.lineTo(140,-451);ctx.bezierCurveTo(140,-498,36,-495,36,-519);ctx.lineTo(36,-563);ctx.closePath();ctx.fill();ctx.stroke()
  ctx.save();ctx.clip()
  if(liters>0){
   const level=445*liters/vol
   ctx.fillStyle='#0766bbbe';ctx.fillRect(-140,-level,280,level)
   ctx.fillStyle='#72e4ff';ctx.beginPath();ctx.ellipse(0,-level,140,10,0,0,2*Math.PI);ctx.fill()
  }
  ctx.strokeStyle='#d2f5ff8a'
  for(let i=0;i<7;i++){ctx.beginPath();ctx.ellipse(0,-36-63*i,144,11,0,0,2*Math.PI);ctx.stroke()}
  ctx.restore();ctx.fillStyle='#125bdc';for(let i=0;i<3;i++)ctx.fillRect(-41,-565+10*i,82,6)
 }
 return {draw,coords(x,y){return [(x-area.x)/area.scale,(y-area.y)/area.scale]}}
}
