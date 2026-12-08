// Runs in a https://www.tiktok.com/robots.txt tab (no CSP, same origin as TikTok Studio).
// window.PC.render(postId, slides) -> renders 1080x1920 JPEGs, saves to IndexedDB 'pc'/'slides' key postId.
// slide: {bg:url|'#hex', text:'a\nb', size:62, cy:860, credit:'Photo: ...', focus:[.5,.5]}
window.PC = (() => {
  const W=1080,H=1920;
  async function font(){ if(PC._f) return; try{
    const b=await fetch('https://raw.githubusercontent.com/rsms/inter/v3.19/docs/font-files/Inter-Bold.woff2').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});
    const f=new FontFace('InterB',b); await f.load(); document.fonts.add(f); PC._fam='InterB';
  }catch(e){PC._fam='"Helvetica Neue", Arial'} PC._f=1; }
  async function img(u){const b=await fetch(u).then(r=>{if(!r.ok)throw new Error('bg '+r.status+' '+u);return r.blob()});return createImageBitmap(b);}
  function wrap(ctx,text,maxw){const out=[];for(const para of text.split('\n')){const ws=para.split(' ').filter(Boolean);if(!ws.length){out.push('');continue}
    const greedy=lim=>{const L=[];let c='';for(const w of ws){const t=(c+' '+w).trim();if(ctx.measureText(t).width<=lim)c=t;else{L.push(c);c=w}}L.push(c);return L};
    let L=greedy(maxw);const n=L.length;if(n>1){let lo=maxw*.5,hi=maxw;while(hi-lo>4){const m=(lo+hi)/2;const t=greedy(m);if(t.length<=n&&t.every(x=>x&&ctx.measureText(x).width<=m))hi=m;else lo=m}L=greedy(hi)}out.push(...L)}return out;}
  async function one(s){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const ctx=cv.getContext('2d');
    if(!s.bg||s.bg[0]==='#'){ctx.fillStyle=s.bg||'#222';ctx.fillRect(0,0,W,H)}else{const im=await img(s.bg);const k=Math.max(W/im.width,H/im.height);const w=im.width*k,h=im.height*k;const [fx,fy]=s.focus||[.5,.5];ctx.drawImage(im,-(w-W)*fx,-(h-H)*fy,w,h)}
    if(s.dim){ctx.fillStyle=`rgba(0,0,0,${s.dim})`;ctx.fillRect(0,0,W,H)}
    const size=s.size||62;ctx.font=`700 ${size}px ${PC._fam}`;ctx.textBaseline='top';const lines=wrap(ctx,s.text,760);const lh=size+34,px=26,py=14;
    let y=(s.cy||860)-lines.length*lh/2;y=Math.max(300,Math.min(y,1420-lines.length*lh));
    for(const ln of lines){if(ln){const tw=ctx.measureText(ln).width,x=(W-tw)/2;ctx.fillStyle='#fff';ctx.beginPath();ctx.roundRect(x-px,y,tw+2*px,size+2*py-4,18);ctx.fill();ctx.fillStyle='#000';ctx.fillText(ln,x,y+py-size*0.04)}y+=lh}
    if(s.credit){ctx.font=`500 22px ${PC._fam}`;ctx.lineWidth=4;ctx.strokeStyle='#000';ctx.strokeText(s.credit,40,1560);ctx.fillStyle='#fff';ctx.fillText(s.credit,40,1560)}
    return new Promise(r=>cv.toBlob(r,'image/jpeg',0.92));}
  function db(){return new Promise((res,rej)=>{const q=indexedDB.open('pc',1);q.onupgradeneeded=()=>q.result.createObjectStore('slides');q.onsuccess=()=>res(q.result);q.onerror=rej})}
  async function save(id,blobs){const d=await db();return new Promise((res,rej)=>{const t=d.transaction('slides','readwrite');t.objectStore('slides').put(blobs,id);t.oncomplete=res;t.onerror=rej})}
  async function render(id,slides){await font();const blobs=[];for(const s of slides)blobs.push(await one(s));await save(id,blobs);PC.last=blobs;return blobs.map(b=>b.size)}
  return {render,one,font};
})();
'PC ready'
