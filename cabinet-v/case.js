// 卷架和放映共用同一段带孔片基。静止露出 124 个单位，片窗为 288 × 192。
(()=>{
 let serial=0;
 const cache=new Map(),files=['roll1.webp','roll2.webp','roll3.webp'];
 function body(r){
   if(!r.local&&r.num===r.style+1&&r.num<=3&&r.frames.length===7)return files[r.num-1];
   const key=[r.num,r.style,r.frames.length].join('/');
   if(!cache.has(key)){
     const canvas=makeCan(r);
     cache.set(key,URL.createObjectURL(dataBlob(canvas.toDataURL('image/webp',.93))));
   }
   return cache.get(key);
 }
 function dataBlob(data){
   const bytes=Uint8Array.from(atob(data.split(',')[1]),c=>c.charCodeAt(0));
   return new Blob([bytes],{type:data.slice(5,data.indexOf(';'))});
 }
 function stock(r,i,full){
   const k='acetate'+(++serial),w=full?1480:296,x=w-1480;
   const hole=j=>`<rect x="${1115+(j-29.5)*288/.958/8-10.5}" y="8" width="21" height="14" rx="2.9"/><rect x="${1115+(j-29.5)*288/.958/8-10.5}" y="258" width="21" height="14" rx="2.9"/>`;
   const shape='M0 0H1270 C1334 0 1389 6 1465 0 Q1479 -1 1480 11 V119 Q1480 131 1470 132 L1434 134 Q1408 134 1408 163 V270 Q1408 280 1396 280 H0 Z';
   const count=String(i+1).padStart(2,'0'),num=String(r.num).padStart(2,'0');
   return `<svg class="stock" viewBox="${-x} 0 ${w} 280" aria-hidden="true" preserveAspectRatio="none">
   <defs>
    <linearGradient id="${k}ink">
    <stop stop-color="#241911"/><stop offset=".56" stop-color="#241a16"/><stop offset=".84" stop-color="#3a2216"/><stop offset=".89" stop-color="#64301c"/>
    <stop offset=".935" stop-color="#412115"/><stop offset=".978" stop-color="#895234"/><stop offset="1" stop-color="#351f16"/>
    </linearGradient>
    <linearGradient id="${k}light" x2="0" y2="1"><stop stop-color="#ffd9b8" stop-opacity=".21"/><stop offset=".03" stop-color="#fbc190" stop-opacity=".04"/><stop offset=".29" stop-color="#fdc6a3" stop-opacity=".07"/><stop offset=".6" stop-color="#170d08" stop-opacity=".23"/><stop offset="1" stop-color="#643922" stop-opacity=".11"/></linearGradient>
    <mask id="${k}cut" maskUnits="userSpaceOnUse" x="0" y="-100" width="1540" height="480"><path d="${shape}" fill="white"/><g fill="black" stroke="#643" stroke-width=".66">
    ${Array.from({length:full?40:8},(_,j)=>hole(j+(full?0:32))).join('')}</g></mask>
   </defs>
   <g mask="url(#${k}cut)"><path d="${shape}" fill="url(#${k}ink)" fill-opacity=".97"/>
   <path d="${shape}" fill="url(#${k}light)" stroke="#ecaf79" stroke-width="1" stroke-opacity=".75"/>
   <path d="M1 2H1240Q1370 9 1480 2M0 277H1400M1420 134L1473 131" fill="none" stroke="#fcc590" stroke-width=".8" opacity=".5"/>
   <path d="M1334 10 C1387 11 1410 10 1480 7" fill="none" stroke="#fbe1b1" stroke-width=".5" opacity=".5"/>
   <g fill="#efae65" font-family="Menlo,monospace" font-size="9" letter-spacing="1.1">
   <text x="970" y="37">▸ ${count}　　 PROVIA　 100F　　 1 3 5　　 № ${num}</text>
   <text x="970" y="251">${count} A　 ▸　 　 DINGGE GU</text>
   <text x="1310" y="40" font-size="8" opacity=".7">DG　${num}　・　▸</text>
   ${full?Array.from({length:36},(_,i)=>`<rect x="${1154+i*2.7}" y="244" width="${i%5?1:2}" height="${i%3?8:5}"/>`).join(''):''}
   </g></g></svg>`;
 }
 window.cassette=(r,i=0,project=false)=>`<span class="cartridge">
    <span class="mouth"><span class="acetate">${stock(r,i,project)}${project?'<span class="aperture"></span>':''}</span></span>
    <span class="feltShadow"></span><img class="housing" alt="" draggable="false" src="${body(r)}">
    </span>`;
})();
