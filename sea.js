// Reproducible pixel-art seascape
const ctx=document.querySelector('canvas').getContext('2d')
let seed=71
const random=()=> (seed=seed*16807%2147483647)/2147483647
function box(x,y,w,h,color){
  ctx.fillStyle=color
  ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))
}
function gradient(y,h,colors){
  const g=ctx.createLinearGradient(0,y,0,y+h)
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c))
  box(0,y,540,h,g)
}
gradient(0,164,['#101736','#414781','#c26e88','#ffad72','#ffe49a'])
for(let i=0;i<130;i++)box(random()*540,random()*90,1,1,'#ffecdb88')
for(let y=-39;y<=39;y++){
  const r=Math.sqrt(39**2-y*y)
  box(449-r,112+y,2*r,1,y<10?'#fff5b9':'#ffdf95')
}
for(let i=0;i<48;i++){
  const x=random()*540,y=42+random()*104
  for(let j=0;j<4;j++)box(x+j*5,y-j*2,random()*45,2,'#ffc1a738')
}
for(let layer=0;layer<3;layer++){
  for(let x=0;x<540;x+=3){
    const height=(15+10*Math.sin(x/17+layer)+random()*5+Math.max(0,x-502)*.8)*(1-layer*.23)
    box(x,164-height,3,height+1,['#925578','#503d65','#272e50'][layer])
  }
}
gradient(164,76,['#ff9677','#564c80','#204063','#091934'])
const backdrop=document.createElement('canvas')
backdrop.width=540
backdrop.height=240
backdrop.getContext('2d').drawImage(ctx.canvas,0,0)
const oceanSeed=seed
function render(time){
ctx.drawImage(backdrop,0,0)
seed=oceanSeed
for(let i=0;i<32;i++){
  ctx.globalAlpha=.5+.5*Math.sin(time*1.6+i*7)
  box(220+i*73%320,8+i*31%70,1,1,'#fffada')
}
ctx.globalAlpha=1
for(let i=0;i<1600;i++){
  const x=random()*540,y=random()*76
  const phase=time*1.9+y*.6+x*.05
  box(x+3*Math.sin(phase),164+y,random()*13*(1+.35*Math.cos(phase)),1,Math.abs(x-444)<random()*40?'#ffcd8499':random()<.5?'#131a4466':'#75d9ef55')
}
const ink='#100f22',edge='#392039'
function line(x,y,a,b,c=ink){
  const n=Math.max(Math.abs(x-a),Math.abs(y-b))
  for(let i=0;i<=n;i++)box(x+(a-x)*i/n,y+(b-y)*i/n,1,1,c)
}
// Rigging, masts and billowing square sails
const bob=Math.round(2*Math.sin(time*1.4))
ctx.save()
ctx.translate(Math.round(2*Math.sin(time*.7)),bob)
for(const [x,y,w] of [[359,82,17],[395,35,28],[435,72,17]]){
  line(x,y+12,x-32,163)
  line(x,y+12,x+34,164)
  box(x-1,y,3,132-y+35,ink)
  for(let j=0;j<23;j++)box(x-j,y+2+Math.sin(j/4-time*4+x)*j*.13,1,10-j*.3,'#9b2540')
  for(let k=0;k<2;k++){
    const top=y+19+k*(w+7),width=w+k*5
    box(x-width-4,top,2*width+8,2,ink)
    for(let i=-width;i<=width;i++){
      const t=i/width
      const h=w+2-5*t*t
      box(x+i,top+2+3*t,1,h,t>.84?'#f68c57':i%9===0?edge:'#20152f')
      box(x+i,top+2+3*t+h,1,2,ink)
    }
  }
}
;['001111100','011111110','111111111','100111001','100111001','011101110','001111100','001010100'].forEach((row,y)=>[...row].forEach((v,x)=>{
  if(v==='1')box(386+x*2,62+y*2,2,2,'#ffe7bb')
}))
line(435,84,478,151)
for(let i=0;i<29;i++)box(442+i,104+i*1.6,1,45-i*1.55,edge)
line(432,159,484,144)
line(432,160,484,145)
for(let i=0;i<17;i++)box(338+i,153+i,125-i*2,1,ink)
box(338,140,26,16,ink)
box(334,138,33,3,edge)
box(325,142,14,4,ink)
box(324,141,3,6,edge)
box(327,142,11,1,'#99576a')
box(442,149,20,6,ink)
for(let i=0;i<5;i++)box(341+i*4,144,2,5,'#ffb04e')
for(let i=0;i<12;i++)box(353+i*8,158,3,2,'#ffa454')
ctx.restore()
for(let i=0;i<130;i++)box(350+random()*94+4*Math.sin(time*2+i),170+bob+random()*24,random()*17,1,'#100f2299')
for(let i=0;i<8;i++){
  const x=Math.round(275+random()*56+15*Math.sin(time*.28))
  const y=Math.round(65+random()*55+4*Math.sin(time*.8+i))
  const wing=Math.round(2*Math.sin(time*4+i))
  line(x-4,y+wing,x,y+2)
  line(x,y+2,x+4,y-1+wing)
}
if(shot)drawShot(shot.age)
}

let shot=null
function drawShot(age){
  const {x,y}=shot
  const t=age/.8
  ctx.save()
  if(age<.14){
    box(x-12,y-3,13,6,'#ff912a')
    box(x-8,y-6,5,12,'#ffc554')
    box(x-8,y-2,9,4,'#fffada')
  }
  if(t<1){
    const px=x-64*t, py=y-75*t+(181-y+75)*t*t
    box(px-2,py-2,5,5,'#100f22')
    box(px-1,py-1,2,1,'#ffce87')
    ctx.globalAlpha=.75*(1-t)
    for(let i=0;i<10;i++){
      const size=3+6*t+i%3
      box(x-5-26*t+i%4*3-6,y-4-20*t+Math.sin(i*4)*6,size,size,'#ffe8cd')
    }
  }else{
    const u=(age-.8)/.55
    ctx.globalAlpha=Math.max(0,1-u*u)
    box(x-68-15*u,181,9+30*u,1,'#fff5df')
    for(let i=-6;i<=6;i++){
      const height=26-2*Math.abs(i)+5*Math.cos(i*7)
      box(x-64+i*3*u,181-height*4*u*(1-u),2,3,i%2?'#bbfaff':'#fff9e6')
    }
  }
  ctx.restore()
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const fire=document.createElement('button')
fire.className='cannon'
fire.ariaLabel=fire.title='Kanone abfeuern'
ctx.canvas.parentElement.append(fire)
// Match the canvas cover crop and object-position at both breakpoints.
function placeTarget(){
  const c=ctx.canvas
  const scale=Math.max(c.clientWidth/c.width,c.clientHeight/c.height)
  const [x,y]=getComputedStyle(c).objectPosition.split(' ').map(v=>parseFloat(v)/100)
  Object.assign(fire.style,{
    left:c.offsetLeft+(c.clientWidth-c.width*scale)*x+324*scale+'px',
    top:c.offsetTop+(c.clientHeight-c.height*scale)*y+34*scale+'px',
    width:161*scale+'px',height:138*scale+'px'
  })
}
new ResizeObserver(placeTarget).observe(ctx.canvas)
window.addEventListener('resize',placeTarget)
placeTarget()
fire.onclick=()=>{
  if(shot)return
  shot={age:0,x:324+Math.round(2*Math.sin(elapsed*.7)),y:144+Math.round(2*Math.sin(elapsed*1.4))}
  last=performance.now()
  render(elapsed)
  sync()
}
const toggle=document.createElement('button')
toggle.className='motion'
ctx.canvas.parentElement.append(toggle)
let visible=true, paused=reduced.matches, frame, last=0, elapsed=0
function tick(now){
  if(now-last>=50){
    const dt=Math.min(now-last,100)/1000
    if(!paused)elapsed+=dt
    if(shot && (shot.age+=dt)>=1.35)shot=null
    render(elapsed)
    last=now
  }
  if(!paused || shot)frame=requestAnimationFrame(tick)
}
function sync(){
  cancelAnimationFrame(frame)
  toggle.textContent=paused?'▶':'Ⅱ'
  toggle.ariaLabel=toggle.title=paused?'Animation starten':'Animation pausieren'
  if(visible && (!paused || shot)) frame=requestAnimationFrame(tick)
}
toggle.onclick=()=>{paused=!paused;sync()}
reduced.onchange=()=>{paused=reduced.matches;sync()}
render(0)
sync()
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  sync()
}).observe(ctx.canvas)
