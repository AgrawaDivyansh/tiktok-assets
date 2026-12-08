// Runs in the TikTok Studio upload tab (Photos tab open). Reads slides from IndexedDB and puts them in the file input.
(async(id)=>{const d=await new Promise((res,rej)=>{const q=indexedDB.open('pc',1);q.onupgradeneeded=()=>q.result.createObjectStore('slides');q.onsuccess=()=>res(q.result);q.onerror=rej});
const blobs=await new Promise((res,rej)=>{const g=d.transaction('slides').objectStore('slides').get(id);g.onsuccess=()=>res(g.result);g.onerror=rej});
if(!blobs)return 'no slides for '+id;const dt=new DataTransfer();blobs.forEach((b,i)=>dt.items.add(new File([b],`${String(i+1).padStart(2,'0')}.jpg`,{type:'image/jpeg'})));
const inp=document.querySelector('input[type=file]');inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));return 'injected '+dt.files.length})(POST_ID)
