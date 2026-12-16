import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export const model=new T.Group(),door=new T.Group(),bottle=new T.Group()
model.name='Живая вода';door.name='Дверца';bottle.name='Бутыль'
function mat(color,metalness=0,roughness=.38,opts={}){return new T.MeshStandardMaterial({color,metalness,roughness,...opts})}
const white=mat(0xe1e2e4,.23,.3),porcelain=mat(0xfafafb,.1,.23),steel=mat(0xbfc4ce,.87,.27),chrome=mat(0xe7ebf1,.97,.14),black=mat(0x090c13,.38,.28),rubber=mat(0x20232b),voidm=mat(0x060811),amber=mat(0xf19613),blue=mat(0x006fea,.25,.18),led=mat(0xdfffff,0,.2,{emissive:0x91eaff,emissiveIntensity:2})
function add(g,m,x,y,z,p=model,name='Деталь'){let a=new T.Mesh(g,m);a.name=name;a.position.set(x,y,z);p.add(a);return a}
function box(x,y,z,w,h,d,m,r=.002,p=model,name){return add(r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z,p,name)}
function cyl(x,y,z,r,h,m,p=model,axis='y',name){let a=add(new T.CylinderGeometry(r,r,h,40),m,x,y,z,p,name);if(axis==='z')a.rotation.x=Math.PI/2;if(axis==='x')a.rotation.z=Math.PI/2;return a}
const navy='#111b31',ink='#15345c',ocean='#1773c7',snow='#fff'
function paint(w,h,draw,lit=.18){
 let c=document.createElement('canvas');c.width=w;c.height=h
 let a=c.getContext('2d')
 function rect(x,y,b,d,f,r=0){a.fillStyle=f;a.beginPath();a.roundRect(x,y,b,d,r);a.fill()}
 function txt(s,x,y,size,color=navy,bold=800,max=w){a.fillStyle=color;a.font=bold+' '+size+'px Arial,sans-serif';a.textAlign='center';a.textBaseline='middle';a.fillText(s,x,y,max);if(bold>=800){a.lineWidth=size*.031;a.strokeStyle=color;a.strokeText(s,x,y,max)}}
 function drop(x,y,k,f=ocean){a.save();a.translate(x,y);a.scale(k,k);a.fillStyle=f;a.beginPath();a.moveTo(0,-54);a.bezierCurveTo(-15,-20,-57,20,-21,45);a.bezierCurveTo(10,67,55,33,26,-8);a.closePath();a.fill();a.fillStyle=snow;a.beginPath();a.moveTo(-2,-30);a.bezierCurveTo(-53,42,12,52,15,28);a.quadraticCurveTo(-9,33,-2,-30);a.fill();a.restore()}
 rect(0,0,w,h,snow);draw(rect,txt,drop,a)
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 return mat(0xffffff,0,.85,{map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:lit})
}
function label(x,y,z,w,h,m,rot=0,p=model,name='Графика'){let o=add(new T.PlaneGeometry(w,h),m,x,y,z,p,name);o.rotation.y=rot;return o}
let sign=paint(1600,640,(r,t,d,a)=>{
 for(let i=0;i<8;i++){a.save();a.translate(800,228);a.scale(.91,.91);a.rotate(i*Math.PI/4);a.strokeStyle=navy;a.lineWidth=18;a.beginPath();a.moveTo(0,0);a.lineTo(-38,-106);a.bezierCurveTo(-85,-206,85,-206,38,-106);a.closePath();a.stroke();a.restore()}
 r(740,168,120,120,navy,60);r(758,186,84,84,'#ff9e14',42);d(800,373,.92)
 t('10',315,156,185);t('СТУПЕНЕЙ',315,281,55);t('ОЧИСТКИ',315,343,55);t('ВОДЫ',315,405,55)
 t('ПЕЙ',1082,131,87,ink);t('БОЛЬШЕ',1320,140,60,ink);t('ЖИВИ ДОЛЬШЕ',1245,231,59,ink)
 for(let i=0;i<2;i++){d(1018,317+i*68,.5,i?ocean:'#43905a');t(['ПИТЬЕВАЯ ВОДА','ЧИСТЫЙ ВКУС'][i],1234,320+i*68,35,ink)}
 t('ЖИВАЯ ВОДА',800,515,116);t('ПИТЬЕВАЯ   •   НЕГАЗИРОВАННАЯ',800,603,25)
 for(let i of [0,1]){a.save();a.translate(i*1600,0);a.scale(i?-1:1,1);a.transform(1,.4,0,1,0,0);[i?navy:'#cdd2dc',i?'#ffaf1a':ink,i?'#f4f4f4':'#c71d34'].forEach((f,j)=>r(0,404+61*j,199,62,f));a.restore();d(i?1510:90,132,.72,'#ce3825')}
},.3)
let banner=paint(1600,370,(r,t,d)=>{t('ВОДА',800,199,333,navy,900,1080);d(130,190,2.38);d(1470,190,2.38)},.36)
let side=paint(360,2800,(r,t,d,a)=>{let g=a.createLinearGradient(0,0,360,0);g.addColorStop(0,'#acf0ff');g.addColorStop(.21,snow);g.addColorStop(.79,snow);g.addColorStop(1,'#acf0ff');r(0,0,360,2800,g);[...'ВОДА•ВОДА'].forEach((l,i)=>i===4?d(180,1400,2.3):t(l,180,185+i*305,286,navy,900,270))},.45)
let instructions=paint(600,1860,(r,t,d)=>{
 t('ИНСТРУКЦИЯ',300,77,68);r(35,137,530,5,navy)
 ;['Выберите объём','Поставьте бутыль','Внесите оплату','Нажмите «Пуск»'].forEach((s,i)=>{let y=213+i*107;r(33,y-35,70,70,ocean,35);t(i+1,68,y,43,snow);t(s,351,y,42,ink,700,432)})
 r(0,649,600,601,ink);t('ИНСТРУКЦИЯ',300,723,61,snow);t('по бесконтактной оплате',300,790,34,snow)
 for(let i=0;i<3;i++){let x=i*188+35;r(x,856,153,183,'#325486',12);r(x+19,899,113,80,'#f6fbff',9);r(x+19,916,113,17,ocean);r(x+31,951,39,12,'#ff9d24');t(i+1,x+77,1109,45,snow)}
 t('ВЫБОР     ОПЛАТА     РОЗЛИВ',300,1197,34,snow)
 r(0,1250,600,610,'#a9202c');t('В ЭТОМ АППАРАТЕ',300,1328,48,snow);t('ВОДА С МИНЕРАЛАМИ',300,1391,39,snow)
 ;['Mg','Ca','K','Na','O₂'].forEach((s,i)=>{let x=136+164*(i%3)+80*(i>2),y=1540+153*(i>2);r(x-69,y-69,138,138,snow,68);t(s,x,y,53)})
})
// Cabinet. Centre of the front plane is at z = .31.
box(0,.049,-.003,.807,.096,.598,black,.023,model,'Цоколь')
box(0,1.04,-.086,.84,1.922,.45,white,.019,model,'Корпус')
box(0,.548,.224,.838,.936,.178,white,.015)
box(0,1.788,.224,.838,.425,.178,white,.015)
for(let s of [-1,1]){
 let x=s*.283
 box(x,1.295,.222,.272,.588,.179,white,.009)
 box(s*.414,1.04,.215,.016,1.896,.168,white,.008)
 box(s*.4199,1.042,.118,.001,.1+1.754,.003,steel,0)
 box(s*.421,1.06,-.078,.014,1.695,.304,porcelain,.007)
 label(s*.4283,1.06,-.078,.291,1.678,side,s*Math.PI/2)
 box(s*.388,1.04,-.312,.007,1.826,.002,steel)
 for(let y of [.17,1.82])cyl(s*.353,y,-.319,.008,.004,chrome,model,'z')
}
box(0,1.04,-.312,.765,1.855,.012,white,.006)
for(let i=0;i<14;i++)for(let x of [-.117,.117])box(x,.26+i*.014,-.319,.206,.006,.003,black)
box(0,1.06,-.319,.19,.085,.003,steel)
label(0,1.06,-.321,.18,.076,paint(540,228,(r,t)=>{t('ЖИВАЯ ВОДА',270,54,49);t('АВТОМАТ РОЗЛИВА  •  220 В',270,121,27);t('СЕРИЯ  01    /    000001',270,172,26)}),Math.PI)
for(let y of [.161,1.79]){
 box(.362,y,.316,.044,.104,.012,steel,.006)
 box(.362,y,.324,.033,.085,.009,black)
 box(.362,y,.33,.029,.077,.009,chrome,.004)
 cyl(.362,y-.014,.336,.009,.005,steel,model,'z');box(.362,y-.014,.339,.003,.012,.002,voidm)
}
box(-.026,1.791,.317,.642,.265,.014,porcelain,.007)
label(-.026,1.791,.3242,.631,.252,sign)
box(-.005,.9,.338,.736,.245,.144,white,.022)
box(-.005,1.019,.342,.748,.044,.156,chrome,.012)
box(-.005,1.018,.42,.702,.033,.002,black)
box(-.005,.898,.411,.61,.143,.013,porcelain,.006)
label(-.005,.898,.4177,.597,.134,banner)
for(let s of [-1,1]){box(.289*s,.752,.359,.032,.069,.059,steel,.005);box(.289*s,.724,.385,.042,.016,.06,chrome)}
// Folded front facade
for(let [cy,h] of [[.444,.715],[1.79,.402]]){
 box(-.027,cy,.32,.455,h,.023,white,.005)
 for(let left of [true,false]){
 let width=left?.143:.191
 let panel=box(left?-.253-width/2:.199+width/2,cy,.316,width+.003,h,.009,left?mat(0xc3c5ca,.3,.34):white,.003)
 panel.rotation.y=(left?-1:1)*.019/width
 }
}
sign.depthWrite=true
for(let o of model.children){if(o.position.y===1.791)o.position.z+=.02;if(o.position.x===.362)o.position.z+=.013}
// Recessed chamber
box(0,1.301,.110,.295,.556,.08,mat(0x387fca,.5,.31,{emissive:0x005af9,emissiveIntensity:.42}))
label(0,1.301,.151,.292,.546,paint(512,1024,(r,t,d,a)=>{
 let g=a.createRadialGradient(304,678,3,259,608,599)
 ;['#6bfaff','#00cdff','#0079ff','#032beb','#031388'].forEach((c,i)=>g.addColorStop(i/4,c));r(0,0,512,1024,g)
 for(let i=0;i<34;i++){a.strokeStyle='#b8faff55';a.lineWidth=2;a.beginPath();a.arc(380+Math.sin(i*72)*103,880-i*19,3+(i*31)%17,0,7);a.stroke()}
 t('ЧИСТАЯ ВОДА',353,302,31,'#003887');t('КАЖДЫЙ ДЕНЬ',353,341,26,'#003887')
},.48))
for(let s of [-1,1]){
 box(.145*s,1.301,.236,.004,.55,.151,steel)
 box(.138*s,1.302,.184,.006,.527,.008,led)
}
box(0,1.043,.264,.284,.005,.208,steel)
for(let i=-12;i<=12;i++)box(i*.0106,1.046,.261,.005,.0015,.169,black,.0007)
box(0,1.568,.244,.284,.016,.156,steel)
box(0,1.557,.227,.232,.004,.015,led)
for(let x of [-.092,.092]){box(x,1.063,.207,.012,.034,.019,chrome);box(x,1.079,.238,.012,.008,.072,steel)}
cyl(0,1.549,.25,.033,.02,chrome);cyl(0,1.527,.25,.014,.028,steel);cyl(0,1.514,.25,.011,.004,voidm)
model.add(door);door.position.set(-.145,1.303,.347)
box(.145,0,0,.288,.518,.005,mat(0x0756f8,.035,.23,{transparent:true,opacity:.22,depthWrite:false}),.002,door,'Стекло')
for(let s of [-1,1]){box(.145,s*.259,0,.289,.004,.006,blue,.001,door);box(0,s*.207,-.017,.017,.041,.045,steel,.003,door);cyl(0,s*.207,0,.009,.044,chrome,door)}
box(.27,0,.012,.012,.108,.023,chrome,.005,door)
label(-.253,1.307,.312,.153,.477,instructions)
box(.243,1.304,.314,.161,.506,.014,porcelain,.007)
box(.243,1.469,.324,.15,.166,.012,black,.006)
export const lcd=label(.243,1.511,.3302,.122,.054,paint(512,224,()=>{},.55),0,model,'Дисплей')
export function screen(a,b){let map=lcd.material.map,c=map.image.getContext('2d');c.fillStyle='#73d8ff';c.fillRect(0,0,512,224);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#0a325f';c.font='bold 59px monospace';c.fillText(a,256,64,480);c.font='bold 53px monospace';c.fillText(b,256,159,480);map.needsUpdate=true}
screen('ЖИВАЯ ВОДА','5 ₽ / Л')
for(let i=0;i<3;i++){let x=.21+i*.033;cyl(x,1.452,.333,.014,.009,chrome,model,'z');let a=cyl(x,1.452,.339,.010,.008,mat([0x16bd5b,0xf33b32,0x1d63dc][i]),model,'z');a.userData.key=['go','stop','next'][i]}
label(.243,1.415,.331,.133,.027,paint(532,108,(r,t)=>{r(0,0,532,108,'#181b22');t('ПУСК     СТОП    ОБЪЁМ',266,54,42,snow)}))
box(.243,1.298,.327,.15,.186,.01,amber)
box(.207,1.334,.334,.066,.094,.009,black,.004)
label(.207,1.334,.339,.058,.081,paint(290,405,(r,t,d,a)=>{r(0,0,290,405,'#1276ad');for(let i=0;i<4;i++){a.strokeStyle=snow;a.lineWidth=10;a.beginPath();a.arc(67,156,60+i*30,-.76,.76);a.stroke()}t('КАРТА',145,328,47,snow)})).userData.key='card'
box(.279,1.286,.335,.059,.127,.013,steel,.006)
box(.279,1.314,.343,.006,.04,.004,voidm).userData.key='cash'
cyl(.279,1.266,.345,.015,.013,black,model,'z','Возврат').userData.key='stop'
box(.211,1.169,.329,.082,.103,.015,steel)
box(.211,1.19,.338,.074,.009,.005,voidm).userData.key='cash'
label(.243,1.085,.322,.133,.041,paint(532,164,(r,t)=>{t('АППАРАТ',266,49,46,'#9b3024');t('СДАЧУ НЕ ВЫДАЁТ',266,115,43,'#9b3024')}))
for(let i=0;i<3;i++)cyl(.185+i*.02,1.248,.335,.007,.006,porcelain,model,'z')
model.add(bottle);bottle.position.set(0,1.047,.25)
let profile=[[0,0],[.083,0],[.093,.008],[.097,.017]]
for(let i=0;i<6;i++){let y=.025+i*.046;profile.push([.097,y],[.097,y+.024],[.092,y+.029],[.092,y+.034],[.097,y+.04])}
profile.push([.096,.311],[.092,.326],[.076,.341],[.034,.359],[.025,.365],[.025,.391])
add(new T.LatheGeometry(profile.map(q=>new T.Vector2(...q)),72),mat(0x7ad4fa,.18,.13,{transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false}),0,0,0,bottle)
for(let y of [.371,.382,.387,.392])add(new T.TorusGeometry(.026,.002,8,56),blue,0,y,0,bottle).rotation.x=Math.PI/2
export const water=cyl(0,0,0,.091,1,mat(0x129fea,.1,.15,{transparent:true,opacity:.83}),bottle)
water.visible=bottle.visible=false;water.renderOrder=1;bottle.children[0].renderOrder=2;door.children[0].renderOrder=3
