const cocktaBlue = '#46AAD3';
const miss = { lines: ['Več sreče', 'prihodnjič'], color: cocktaBlue, path: 'M0 -24L5 -6 23 0 5 5 0 24 -5 5 -23 0 -5 -6Z' };
const fields = [
  { lines: ['Obesek'], prize: 'obesek za ključe', prizeId: 'keychain', color: '#f5cd21', path: 'M-12 -8a12 12 0 1 0 0-24a12 12 0 1 0 0 24 M-5 -10L22 17l-6 6-6-6 3-3-7-7-3 3-11-13' },
  miss,
  { lines: ['Nahrbtnik'], prize: 'zložljiv nahrbtnik', prizeId: 'backpack', color: '#ffffff', path: 'M-8 -17v-5q8-11 16 0v5 M-18 17v-22q0-13 18-13t18 13v22q0 4-4 4h-28q-4 0-4-4z M-11 5h22v10h-22z' },
  { lines: ['Torba'], prize: 'mrežasta torba', prizeId: 'bag', color: '#f5cd21', path: 'M-20 -8h40l-4 28h-32z M-9 -8v-6q0-16 9-16t9 16v6 M-12 0l18 17 M0 0l12 12 M12 0l-18 17 M0 0l-12 12' },
  { ...miss, color: '#ffffff' },
  { lines: ['Cockta Lime'], prize: 'Cockta Lime', prizeId: 'lime', color: '#f5cd21', path: 'M-6 -27h12v6H5v8l7 12v23q0 3-3 3H-9q-3 0-3-3V-1l7-12v-8h-1z M-12 3h24 M-12 16h24' },
  miss,
  { lines: ['Dežnik'], prize: 'dežnik', prizeId: 'umbrella', color: '#ffffff', path: 'M-23 0q2-20 23-22Q19-21 23 0q-6-6-12 0Q5-6 0 0q-6-6-12 0-5-6-11 0z M0 0v18q0 12 9 7' },
  miss,
];
const sliceAngle = 2 * Math.PI / fields.length;
const missIndexes = fields.flatMap((field, index) => field.prizeId ? [] : [index]);
const wheel = document.querySelector('.wheelbox canvas');
const ctx = wheel.getContext('2d');
ctx.translate(500, 500);
fields.forEach((field, index) => {
  ctx.save();
  ctx.rotate(index * sliceAngle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 463, -Math.PI / 2 - sliceAngle / 2, -Math.PI / 2 + sliceAngle / 2);
  ctx.closePath();
  ctx.fillStyle = field.color;
  ctx.fill();
  // The pointer tip is at radius 410. Keep the entire icon inside that radius.
  ctx.translate(0, -363);
  ctx.strokeStyle = ctx.fillStyle = '#063648';
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.stroke(new Path2D(field.path));
  ctx.font = 'bold 27px Arial';
  ctx.textAlign = 'center';
  field.lines.forEach((line, row) => ctx.fillText(line, 0, 57 + row * 29));
  ctx.restore();
});
function circle(r,color){ctx.beginPath();ctx.arc(0,0,r,0,2*Math.PI);ctx.strokeStyle=color;ctx.lineWidth=10;ctx.stroke()}circle(469,'#fff5d3');circle(482,'#075163');for(let i=0;i<48;i++){ctx.rotate(Math.PI/24);ctx.beginPath();ctx.arc(0,-480,3,0,7);ctx.fillStyle='#ffdf7b';ctx.fill()}ctx.beginPath();ctx.arc(0,0,85,0,7);ctx.fillStyle=cocktaBlue;ctx.fill();circle(85,'#f5cd21');const logo=new Image();logo.onload=()=>ctx.drawImage(logo,-65,-65*logo.naturalHeight/logo.naturalWidth,130,130*logo.naturalHeight/logo.naturalWidth);logo.src='art/cockta-yellow.png';
const products=document.querySelector('.products');
const bottles=[...products.querySelectorAll('.bottle')];
let activeFlavor=0, flavorTimer;
function scheduleFlavors(){
  clearTimeout(flavorTimer);
  if(document.hidden || document.body.classList.contains('playing'))return;
  flavorTimer=setTimeout(()=>{
    activeFlavor=(activeFlavor+1)%bottles.length;
    bottles.forEach((bottle,i)=>{
      const position=(i-activeFlavor+bottles.length)%bottles.length;
      bottle.className='bottle '+['front','rear','hidden-bottle'][position];
    });
    products.classList.add('cycling');
    scheduleFlavors();
  },7000);
}
document.addEventListener('visibilitychange',scheduleFlavors);
scheduleFlavors();
const spin=document.querySelector('#spin'),dialog=document.querySelector('dialog');let angle=0;
const wheelBox=document.querySelector('.wheelbox');
function measureStage(){
  const rect=wheelBox.getBoundingClientRect();
  const viewport=window.visualViewport;
  const width=viewport?.width ?? innerWidth;
  const height=viewport?.height ?? innerHeight;
  const centerX=(viewport?.offsetLeft ?? 0)+width/2;
  const viewTop=viewport?.offsetTop ?? 0;
  const gap=Math.max(12,Math.min(24,Math.min(width,height)*.025));
  // Center the complete silhouette, including the pointer above the rim.
  const zoom=Math.min((width-2*gap)/rect.width,(height-2*gap)/(1.01*rect.height));
  const centerY=viewTop+height/2+.005*rect.height*zoom;
  wheelBox.style.setProperty('--shift-x',(centerX-rect.left-rect.width/2)+'px');
  wheelBox.style.setProperty('--shift-y',(centerY-rect.top-rect.height/2)+'px');
  wheelBox.style.setProperty('--zoom',zoom);
}
function updateStage(){if(document.body.classList.contains('playing'))measureStage()}
new ResizeObserver(updateStage).observe(wheelBox);
window.addEventListener('resize',updateStage);
window.visualViewport?.addEventListener('resize',updateStage);
window.visualViewport?.addEventListener('scroll',updateStage);
const spinLabel = document.querySelector('#spin-label');
const spinStatus = document.querySelector('#spin-status');

spin.onclick = async () => {
  if (spin.disabled) return;
  spin.disabled = true;
  spinStatus.textContent = '';

  let prizeId;
  try {
    prizeId = await reserveSpinPrize();
  } catch (error) {
    console.error('Could not read prize stock', error);
    spinStatus.textContent = 'Zaloga nagrad ni dostopna. Poskusi znova.';
    spin.disabled = false;
    return;
  }

  const index = prizeId === null
    ? missIndexes[Math.floor(Math.random() * missIndexes.length)]
    : fields.findIndex(field => field.prizeId === prizeId);

  measureStage();
  document.body.classList.add('playing');
  clearTimeout(flavorTimer);
  spinLabel.textContent = 'Kolo se vrti …';
  const target = (360 - index * 360 / fields.length) % 360;
  angle += 360 * 5 + (target - angle % 360 + 360) % 360;
  const fast = matchMedia('(prefers-reduced-motion: reduce)').matches;
  wheel.style.transitionDuration = fast ? '0s' : '4.3s';
  wheel.style.transform = 'rotate(' + angle + 'deg)';
  setTimeout(() => showResult(index), fast ? 100 : 4400);
};
function showResult(index){
  const won=Boolean(fields[index].prize);
  dialog.classList.toggle('win',won);
  document.querySelector('#mark path').setAttribute('d',fields[index].path);
  document.querySelector('#kicker').textContent=won?'Čestitamo!':'Več sreče';
  const prize = fields[index].prize;
  document.querySelector('#headline').textContent = won
    ? `Nagrada: ${prize.charAt(0).toUpperCase()}${prize.slice(1)}`
    : 'ob naslednjem Cockta meniju!';
  if(won && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    burstFromWheel();
    setTimeout(()=>{dialog.showModal();celebrate()},900);
  }else{
    dialog.showModal();
    if(won)celebrate();
  }
}
let celebrationFrame=0;
function celebrate(){
  const sky=document.querySelector('#sky');
  const pen=sky.getContext('2d');
  const palette=['#ffdb24','#fff','#4688ff','#ffed9a'];
  const paper=Array.from({length:90},(_,i)=>({
    x:Math.random(),delay:Math.random()*1.3,speed:.23+Math.random()*.14,
    phase:Math.random()*6.28,tint:palette[i%4]
  }));
  const blooms=[[.16,.25,.08],[.82,.19,.42],[.73,.64,1.2],[.23,.54,1.75]];
  const started=performance.now();
  const staticScene=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function paint(now){
    const w=sky.clientWidth,h=sky.clientHeight;
    const density=Math.min(devicePixelRatio,2);
    if(sky.width!==Math.round(w*density)||sky.height!==Math.round(h*density)){
      sky.width=Math.round(w*density);sky.height=Math.round(h*density);
    }
    pen.setTransform(density,0,0,density,0,0);
    pen.clearRect(0,0,w,h);
    const t=staticScene?0.72:(now-started)/1000;
    for(const [x,y,start] of blooms){
      const age=(t-start+3.3)%3.3;
      if(age<0||age>1.35)continue;
      for(let i=0;i<48;i++){
        const a=i*Math.PI/24;
        const radius=Math.min(w,h)*(.13+.035*Math.sin(i*7));
        const reach=u=>radius*(1-Math.exp(-3*u));
        const px=u=>x*w+Math.cos(a)*reach(u);
        const py=u=>y*h+Math.sin(a)*reach(u)+32*u*u;
        const tail=Math.max(0,age-.13);
        pen.globalAlpha=Math.min(1,(1.35-age)*1.5);
        pen.strokeStyle=palette[i%4];pen.lineWidth=2;
        pen.beginPath();pen.moveTo(px(tail),py(tail));pen.lineTo(px(age),py(age));pen.stroke();
        pen.fillStyle=palette[i%4];pen.fillRect(px(age),py(age),2.5,2.5);
      }
    }
    for(const bit of paper){
      const age=(t+bit.delay*3)%(1.12/bit.speed);
      pen.save();pen.globalAlpha=.97;
      pen.translate(w*bit.x+24*Math.sin(age*3+bit.phase),-14+h*age*bit.speed);
      pen.rotate(age*3+bit.phase);pen.fillStyle=bit.tint;
      pen.fillRect(-3,-5,2+4*Math.abs(Math.sin(age*5+bit.phase)),10);pen.restore();
    }
    pen.globalAlpha=1;
    if(dialog.open && !staticScene)celebrationFrame=requestAnimationFrame(paint);
  }
  celebrationFrame=requestAnimationFrame(paint);
}
function burstFromWheel(){
  const layer=document.querySelector('#blast');
  layer.replaceChildren();
  const rect=document.querySelector('.wheelclip').getBoundingClientRect();
  const x=rect.left+rect.width/2, y=rect.top+rect.height/2;
  function particle(className){
    const node=document.createElement('i');
    node.className='spark '+className;
    node.style.left=x+'px';
    node.style.top=y+'px';
    layer.append(node);
    return node;
  }
  const ring=particle('shock');
  ring.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:'translate(-50%,-50%) scale(6)',opacity:0}],{duration:580,fill:'forwards'});
  for(let i=0;i<92;i++){
    const ray=particle('');
    const theta=i*Math.PI*2/92+Math.random()*.12;
    const speed=(.3+Math.random()*.7)*Math.min(innerWidth,innerHeight)*.72;
    const dx=Math.cos(theta)*speed,dy=Math.sin(theta)*speed;
    const tint=['#ffde34','#fff8bd','#89d9ff','#fff'][i%4];
    ray.style.cssText+=';width:'+ (4+i%6)+'px;height:'+(6+i%13)+'px;background:'+tint+';border-radius:'+(i%3?'2px':'50%');
    ray.animate([
      {transform:'scale(.2)',opacity:1},
      {transform:'translate('+dx*.8+'px,'+dy*.8+'px) rotate('+i*5+'deg)',opacity:1,offset:.48},
      {transform:'translate('+dx+'px,'+(dy+85)+'px) rotate('+i*10+'deg)',opacity:0}
    ],{duration:620+Math.random()*390,easing:'ease-out',fill:'forwards'});
  }
  setTimeout(()=>layer.replaceChildren(),1100);
}
const resultCard=dialog.querySelector('.result-card');
dialog.addEventListener('click',event=>{
  if(!resultCard.contains(event.target))dialog.close();
});
document.querySelector('#again').onclick=()=>dialog.close();dialog.onclose=()=>{
  cancelAnimationFrame(celebrationFrame);
  const sky=document.querySelector('#sky');sky.getContext('2d').clearRect(0,0,sky.width,sky.height);
  document.body.classList.remove('playing');scheduleFlavors();
  spinLabel.textContent = 'Zavrti kolo';
  setTimeout(()=>{
    spin.disabled=false;
    spin.focus({preventScroll:true});
  },matchMedia('(prefers-reduced-motion: reduce)').matches?0:800);
};
