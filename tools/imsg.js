// iMessage-style chat video renderer. Run in www.tiktok.com/robots.txt tab.
// IM.make(id,{name:'peerco',label:'skit',msgs:[{me:true,t:'yo'},{me:false,t:'nah'}],gap:1.6,typing:1.1,hold:2.5,preview:true})
// -> records 1080x1920 mp4 (silent track) into IDB 'pc'/'slides' under id as [Blob]
window.IM=(()=>{
const W=1080,H=1920,F='-apple-system, "SF Pro Text", "Helvetica Neue", Arial, sans-serif';
function db(){return new Promise((res,rej)=>{const q=indexedDB.open('pc',1);q.onupgradeneeded=()=>q.result.createObjectStore('slides');q.onsuccess=()=>res(q.result);q.onerror=rej})}
async function save(id,v){const d=await db();return new Promise((res,rej)=>{const t=d.transaction('slides','readwrite');t.objectStore('slides').put(v,id);t.oncomplete=res;t.onerror=rej})}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function wrap(c,t,maxw){const out=[];for(const para of t.split('\n')){let cur='';for(const w of para.split(' ')){const s=cur?cur+' '+w:w;if(c.measureText(s).width<=maxw)cur=s;else{if(cur)out.push(cur);cur=w}}out.push(cur)}return out}
function layout(c,msgs){c.font='54px '+F;const L=[];for(const m of msgs){const lines=wrap(c,m.t,700);const w=Math.max(...lines.map(l=>c.measureText(l).width))+56;const h=lines.length*66+40;L.push({...m,lines,w,h})}return L}
function header(c,o){c.fillStyle='#F6F6F6';c.fillRect(0,0,W,330);c.fillStyle='#D1D1D6';c.fillRect(0,330,W,2);
 // status bar
 c.fillStyle='#000';c.font='600 40px '+F;c.textAlign='left';c.fillText(o.clock||'11:47',90,95);
 c.textAlign='right';c.fillText('5G',W-170,95);rr(c,W-150,68,70,34,9);c.lineWidth=3;c.strokeStyle='#000';c.stroke();c.fillRect(W-145,73,52,24);
 // back chevron
 c.strokeStyle='#0A84FF';c.lineWidth=7;c.beginPath();c.moveTo(70,170);c.lineTo(45,200);c.lineTo(70,230);c.stroke();
 // avatar
 c.fillStyle='#111';c.beginPath();c.arc(W/2,205,58,0,7);c.fill();c.fillStyle='#fff';c.font='700 64px '+F;c.textAlign='center';c.fillText(o.initial||'p',W/2,226);
 c.fillStyle='#000';c.font='500 34px '+F;c.fillText((o.name||'peerco')+' ›',W/2,305);
 c.textAlign='left'}
function bubble(c,b,y,alpha){c.globalAlpha=alpha;const x=b.me?W-40-b.w:40;c.fillStyle=b.me?'#0A84FF':'#E9E9EB';rr(c,x,y,b.w,b.h,42);c.fill();
 c.fillStyle=b.me?'#fff':'#000';c.font='54px '+F;b.lines.forEach((l,i)=>c.fillText(l,x+30,y+70+i*66));c.globalAlpha=1}
function typing(c,y,t){const x=40;c.fillStyle='#E9E9EB';rr(c,x,y,170,98,49);c.fill();for(let i=0;i<3;i++){const a=0.35+0.65*Math.max(0,Math.sin(t*6-i*0.9));c.fillStyle=`rgba(142,142,147,${a})`;c.beginPath();c.arc(x+48+i*37,y+49,13,0,7);c.fill()}}
function plan(o,L){let t=0.6;const ev=[];for(const b of L){if(!b.me){ev.push({b,typeAt:t,at:t+(b.typing??o.typing??1.1)});t+= (b.typing??o.typing??1.1)}else ev.push({b,at:t});t+=(b.gap??o.gap??1.5)}return{ev,end:t+(o.hold??2.5)}}
function draw(c,o,L,P,t){c.fillStyle='#fff';c.fillRect(0,0,W,H);
 const vis=P.ev.filter(e=>t>=e.at);let typ=P.ev.find(e=>e.typeAt!==undefined&&t>=e.typeAt&&t<e.at);
 // stack from bottom
 let total=vis.reduce((s,e)=>s+e.b.h+14,0)+(typ?112:0)+(o.dateLine?60:0);let y=Math.min(380,H-500-total);
 header(c,o);c.save();c.beginPath();c.rect(0,332,W,H-332);c.clip();
 if(o.dateLine){c.fillStyle='#8E8E93';c.font='500 30px '+F;c.textAlign='center';c.fillText(o.dateLine,W/2,y+20);c.textAlign='left';y+=60}
 for(const e of vis){const a=Math.min(1,(t-e.at)/0.12);bubble(c,e.b,y+(1-a)*20,a);y+=e.b.h+14}
 if(typ)typing(c,y,t);c.restore();
 if(o.label){c.font='600 34px '+F;const w=c.measureText(o.label).width+40;c.fillStyle='rgba(0,0,0,.55)';rr(c,W-w-40,150,w,58,29);c.fill();c.fillStyle='#fff';c.fillText(o.label,W-w-20,190)}
 // composer bar
 c.fillStyle='#fff';c.fillRect(0,H-470,W,470);c.strokeStyle='#D1D1D6';c.lineWidth=3;rr(c,150,H-450,880,86,43);c.stroke();c.fillStyle='#C7C7CC';c.font='38px '+F;c.fillText('iMessage',190,H-393);c.strokeStyle='#8E8E93';c.lineWidth=5;c.beginPath();c.moveTo(70,H-407);c.lineTo(110,H-407);c.moveTo(90,H-427);c.lineTo(90,H-387);c.stroke()}
async function make(id,o){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');const L=layout(c,o.msgs);const P=plan(o,L);
 if(o.preview){cv.style.cssText='position:fixed;top:0;left:0;height:100vh;z-index:9;background:#fff';document.body.appendChild(cv)}
 const vs=cv.captureStream(30);const ac=new AudioContext();const osc=ac.createConstantSource();const g=ac.createGain();g.gain.value=0;osc.connect(g);const dst=ac.createMediaStreamDestination();g.connect(dst);osc.start();
 const st=new MediaStream([...vs.getVideoTracks(),...dst.stream.getAudioTracks()]);
 const mime=MediaRecorder.isTypeSupported('video/mp4;codecs=avc1,mp4a.40.2')?'video/mp4;codecs=avc1,mp4a.40.2':'video/webm';
 const rec=new MediaRecorder(st,{mimeType:mime,videoBitsPerSecond:8e6});const chunks=[];rec.ondataavailable=e=>chunks.push(e.data);
 const done=new Promise(r=>rec.onstop=r);rec.start(250);const t0=performance.now();
 await new Promise(res=>{function f(){const t=(performance.now()-t0)/1000;draw(c,o,L,P,t);if(t<P.end)requestAnimationFrame(f);else res()}f()});
 rec.stop();await done;ac.close();const blob=new Blob(chunks,{type:mime.split(';')[0]});await save(id,[blob]);window.IM.last=blob;return {secs:P.end,size:blob.size,mime}}
function still(o,t){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');const L=layout(c,o.msgs);const P=plan(o,L);draw(c,o,L,P,t??P.end);cv.style.cssText='position:fixed;top:0;left:0;height:100vh;z-index:9';document.body.appendChild(cv);return P.end}
return {make,still}})();
