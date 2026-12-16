import {fixedViews} from './fallback'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {model,screen,door,bottle,water} from './model'
const $=q=>document.querySelector(q),canvas=$('canvas'),context=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true}),renderer=context?new T.WebGLRenderer({canvas,context,alpha:true,antialias:true,preserveDrawingBuffer:true}):null
const scene=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.07,30),ctrl=new OrbitControls(cam,canvas)
scene.add(model)
ctrl.enablePan=false;ctrl.minDistance=.36;ctrl.maxDistance=10;ctrl.maxPolarAngle=1.73;ctrl.minPolarAngle=.22
let env=new Float32Array(512*256*4)
for(let i=0;i<512*256;i++){
 let u=i%512/512,v=Math.floor(i/512)/256
 let val=v<.48?.28:.52
 for(let [x,y,w,h,p] of [[.1,.55,.045,.29,4],[.23,.54,.016,.3,2],[.44,.44,.07,.29,2],[.65,.53,.012,.3,5],[.82,.49,.06,.29,2],[.5,.87,.5,.1,1.8]])if(Math.abs(u-x)<w&&Math.abs(v-y)<h)val=p
 env.set([val,val,val*1.03,1],i*4)
}
let tex=new T.DataTexture(env,512,256,T.RGBAFormat,T.FloatType);tex.mapping=T.EquirectangularReflectionMapping;tex.needsUpdate=true;scene.environment=tex;scene.environmentIntensity=.51
let sun=new T.DirectionalLight(0xfffaf3,1.18);sun.position.set(-3,4,4);scene.add(sun)
let lamp=new T.PointLight(0x087aff,.094,.69,1.6);lamp.position.set(.03,1.3,.296);scene.add(lamp)
let glow=new T.PointLight(0x15cfff,.041,.4,1.7);glow.position.set(-.04,1.18,.219);scene.add(glow)
for(let [s,o] of [[1.45,.52],[2.5,.21],[1.14,.65]]){
 let c=document.createElement('canvas');c.width=c.height=256;let a=c.getContext('2d')
 for(let j=0;j<90;j++){a.fillStyle='rgba(20,33,51,'+(.03*(1-j/90))+')';a.beginPath();a.roundRect(66-j*.68,66-j*.68,124+j*1.36,124+j*1.36,14+j*.7);a.fill()}
 let shadow=new T.Mesh(new T.PlaneGeometry(s,s*.78),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:o,depthWrite:false}));shadow.rotation.x=-Math.PI/2;scene.add(shadow)
}
let shade=document.createElement('canvas');shade.width=shade.height=256
let ctx=shade.getContext('2d'),g=ctx.createLinearGradient(0,0,0,256);g.addColorStop(0,'#1c203783');g.addColorStop(.4,'#1c203726');g.addColorStop(1,'#1c203700');ctx.fillStyle=g;ctx.fillRect(0,0,256,256)
let ao=new T.Mesh(new T.PlaneGeometry(.66,.116),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false}));ao.position.set(0,.72,.332);scene.add(ao)
let jet=new T.Mesh(new T.CylinderGeometry(.005,.004,1,16),new T.MeshStandardMaterial({color:0x9feafa,metalness:.25,roughness:.08,emissive:0x3388cc,transparent:true,opacity:.91}));scene.add(jet);jet.visible=false
let preset=0,tween,dirty=true
let viewIndex=0
const still=renderer?null:fixedViews(canvas,()=>dirty=true)
if(still){
 ctrl.enabled=false
 $('#hint').textContent='Фиксированные ракурсы · WebGL недоступен'
}
const gl=context,info=gl?.getExtension('WEBGL_debug_renderer_info')
const software=info&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
const ratio=Math.min(devicePixelRatio,2)
function layout(){
 let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return
 renderer?.setPixelRatio(ratio);renderer?.setSize(w,h,false);cam.aspect=w/h
 let mobile=getComputedStyle(document.body).display==='flex'
 let center=mobile?w/2:Math.min(w*.36,($('section').offsetLeft)/2+15)
 cam.setViewOffset(w,h,w/2-center,mobile?-15:(preset===0?h*.047:0),w,h);cam.updateProjectionMatrix();focus(preset,true)
}
function focus(n,now=false){
 if(still){viewIndex=0;now=true}
 let mobile=getComputedStyle(document.body).display==='flex',r=cam.aspect, [x,y,z,dist,angle,elev]=[[0,.995,0,Math.max(mobile?5.75:6.14,3.8/r),.39,.139],[0,1.299,.29,Math.max(1.69,1.62/r),.09,.075],[.242,1.303,.323,Math.max(1.39,.92/r),0,0]][n]
 $('header').style.visibility=n===0?'visible':'hidden';preset=n;cam.view.offsetY=getComputedStyle(document.body).display==='flex'?-15:(n===0?canvas.clientHeight*.047:0);cam.updateProjectionMatrix();document.querySelectorAll('nav button').forEach((a,i)=>a.classList.toggle('on',i===n))
 let target=new T.Vector3(x,y,z),pos=target.clone().add(new T.Vector3().setFromSphericalCoords(dist,Math.PI/2-elev,angle))
 tween={t:performance.now()-(now?800:0),a:ctrl.target.clone(),b:cam.position.clone(),target,pos};dirty=true
}
new ResizeObserver(layout).observe(canvas)
ctrl.addEventListener('change',()=>dirty=true);ctrl.addEventListener('start',()=>tween=null)
document.querySelectorAll('nav button').forEach((a,i)=>a.onclick=()=>{if(i<3)focus(i);else if(still){let n=preset?1:(viewIndex+1)%4;focus(0);viewIndex=n}else{tween=null;cam.position.sub(ctrl.target).applyAxisAngle(new T.Vector3(0,1,0),Math.PI/2).add(ctrl.target);ctrl.update()}})
let stage=0,vol=5,cash=false,paid=0,liters=0,busy=false,motion,refund=0,elapsed=0
let fmt=n=>Number(n.toFixed(2)).toLocaleString('ru-RU'),cost=()=>vol*5
let action=$('.main'),back=$('#back')
function draw(){
 dirty=true
 let step=[0,1,2,2,2,3][stage]
 $('#steps').innerHTML=[0,1,2,3].map(i=>'<i class="'+(i<=step?'done':'')+'"></i>').join('')
 $('#stage').textContent='Шаг '+(step+1)+' из 4'
 $('h1').textContent=['Выберите объём','Способ оплаты','Всё готово','Идёт розлив','Розлив на паузе','Заберите воду'][stage]
 $('p').textContent=['Установите пустую бутыль выбранного объёма в камеру розлива.',cash?'Внесите точную сумму. Автомат не выдаёт сдачу.':'Приложите карту к считывателю на панели или нажмите кнопку оплаты.','Бутыль установлена, оплата принята. Нажмите «Пуск» для подачи воды.','Водомат остановится автоматически, когда бутыль наполнится.','Продолжите розлив или завершите его с возвратом остатка.',refund?'Возврат за оставшийся объём — '+fmt(refund)+' ₽.':'Бутыль наполнена. Спасибо за покупку!'][stage]
 let choices=$('#choices');choices.innerHTML=''
 if(stage<2)(stage?['Карта','Наличные']:[1.5,5,10,19]).forEach((v,i)=>{let b=document.createElement('button');b.textContent=stage?v:fmt(v)+' л';b.className=(stage?+cash===i:vol===v)?'sel':'';b.disabled=busy||paid>0;b.onclick=()=>{if(stage)cash=!!i;else vol=v;draw()};choices.append(b)})
 if(stage===3||stage===4)choices.innerHTML='<progress max="'+vol+'"></progress>'
 action.textContent=['Установить бутыль',cash?'Внести '+fmt(Math.min(10,cost()-paid))+' ₽':'Оплатить '+fmt(cost())+' ₽','Пуск','Пауза','Продолжить','Забрать бутыль'][stage]
 action.disabled=busy;back.hidden=!stage||stage===5||busy;back.textContent=stage>=3?'Завершить досрочно':paid?'Отмена · Вернуть '+fmt(paid)+' ₽':'Изменить объём'
 $('#status').textContent=['Водомат готов','Ожидание оплаты','Оплачено','Идёт розлив','Пауза','Розлив завершён'][stage]
 update()
}
function update(){
 let l=liters.toFixed(2).replace('.',',')+' л',v=fmt(vol)+' л',price=fmt(cost())+' ₽'
 $('#total').innerHTML='<span>'+['К оплате',cash?'Внесено':'К оплате','Оплачено','Налито','Налито','Налито'][stage]+'</span><strong>'+(stage>=3?l+' / '+v:stage===1&&cash?fmt(paid)+' / '+price:stage?v+' · '+price:price)+'</strong>'
 if($('progress'))$('progress').value=liters
 screen(['ЖИВАЯ ВОДА','К ОПЛАТЕ','ПУСК','РОЗЛИВ','ПАУЗА','ГОТОВО'][stage],stage>=3?l:stage===1?fmt(cost()-paid)+' ₽':v+'  '+price)
}
function move(inside){
 busy=true;focus(1);motion={t:performance.now(),inside};bottle.scale.setScalar(({1.5:.51,5:.72,10:.86,19:1})[vol]);draw();action.textContent=inside?'Установка…':'Извлечение…'
}
function go(){
 if(busy)return
 if(stage===0)return move(true)
 if(stage===1){paid=cash?Math.min(cost(),paid+10):cost();if(paid===cost())stage=2}
 else if(stage===5)return move(false)
 else{if(stage===2)focus(1);stage=stage===3?4:3}
 draw()
}
function stop(){if(!stage||busy||stage===5)return;if(stage<3)move(false);else{stage=5;refund=Math.round((cost()-Number(liters.toFixed(2))*5)*100)/100;draw()}}
action.onclick=go;back.onclick=stop
let start,ray=new T.Raycaster()
canvas.addEventListener('pointerdown',e=>start=[e.clientX,e.clientY])
canvas.addEventListener('pointerup',e=>{
 if(still&&start&&!busy){
  let dx=e.clientX-start[0]
  if(Math.abs(dx)>35){let n=(viewIndex+(dx<0?1:3))%4;focus(0);viewIndex=n;return}
  let [x,y]=still.coords(e.clientX,e.clientY)
  if(!preset){focus(1);return}
  if(preset===1){if(x>236)focus(2);else if(!stage||stage===5)go();else focus(0);return}
  if(y>226&&y<304&&Math.abs(x)<100){
   if(x<-30)go()
   else if(x<30)stage===3?go():stop()
   else if(!stage){let vs=[1.5,5,10,19];vol=vs[(vs.indexOf(vol)+1)%4];draw()}
  }else if(stage===1&&y>380&&y<839){if(!paid)cash=x>0||y>725;go()}
  else focus(0)
  return
 }
 if(!start||busy||Math.hypot(start[0]-e.clientX,start[1]-e.clientY)>5)return
 ray.setFromCamera(new T.Vector2(e.clientX/canvas.clientWidth*2-1,1-e.clientY/canvas.clientHeight*2),cam)
 let hit=ray.intersectObject(model)[0];if(!hit)return
 let key=hit.object.userData.key
 if(key==='next'&&!stage){let vs=[1.5,5,10,19];vol=vs[(vs.indexOf(vol)+1)%4];draw()}
 else if(key==='go')go()
 else if(key==='stop')stage===3?go():stop()
 else if(stage===1&&(key==='card'||key==='cash')&&(!paid||key==='cash')){cash=key==='cash';go()}
 else if((!stage||stage===5)&&[door,bottle].includes(hit.object.parent))go()
 else if(hit.point.z>.3&&hit.point.y>1.04&&hit.point.y<1.57)focus(hit.point.x>.155?2:1)
 else focus(0)
})
let last=performance.now(),ease=t=>{t=T.MathUtils.clamp(t,0,1);return t*t*(3-2*t)}
function loop(t){
 let dt=Math.min(1,(t-last)/1000);last=t
 if(tween){let u=ease((t-tween.t)/650);ctrl.target.lerpVectors(tween.a,tween.target,u);cam.position.lerpVectors(tween.b,tween.pos,u);ctrl.update();if(u===1)tween=null;dirty=true}
 if(motion){
 let u=(t-motion.t)/2000,k=motion.inside?u:1-u
 door.rotation.y=-1.85*(ease(k*3.4)-ease((k-.705)*3.4))
 bottle.visible=k>.29;bottle.position.z=.25+.47*(1-ease((k-.3)/.4));bottle.position.y=1.047+.055*(1-ease((k-.48)/.22))
 if(u>=1){stage=motion.inside?1:0;motion=null;busy=false;paid=liters=refund=0;cash=false;draw();if(!stage)focus(0)}
 dirty=true
 }
 if(stage===3){
 liters=Math.min(vol,liters+dt*Math.max(.55,vol/13));elapsed+=dt
 if(liters>=vol){stage=5;draw()}else if(elapsed>.065){update();elapsed=0}
 dirty=true
 }
 if(dirty){
 water.visible=liters>0;water.scale.y=.308*liters/vol;water.position.y=.006+water.scale.y/2
 jet.visible=stage===3;jet.scale.y=.467-(.006+water.scale.y)*bottle.scale.y;jet.position.set(0,1.514-jet.scale.y/2,.25);jet.scale.x=1+.09*Math.sin(t*.05)
 let quality=software&&(motion||tween||stage===3)?Math.min(ratio,480/canvas.clientHeight,640/canvas.clientWidth):ratio
 if(still)still.draw(preset,viewIndex,model.getObjectByName('Дисплей').material.map.image,bottle,liters,vol,stage===3)
 else {if(renderer.getPixelRatio()!==quality)renderer.setPixelRatio(quality)
 renderer.render(scene,cam)}dirty=false
 }
 requestAnimationFrame(loop)
}
draw();layout();requestAnimationFrame(loop)
window.exportGLB=async()=>{let data=await new GLTFExporter().parseAsync(model,{binary:true});let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data]));a.download='Voda.glb';a.click()}
