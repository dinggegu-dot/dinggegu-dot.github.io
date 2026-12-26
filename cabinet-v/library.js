(()=>{
 const {photos,works,thumbSrc,photoSrc}=window.YUGUANG_DATA;
 const path=p=>new URL('../'+p,location.href).href;
 const $=s=>document.querySelector(s), pad=i=>String(i).padStart(2,'0');
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const icon=k=>'<svg aria-hidden="true"><use href="#'+k+'"/></svg>';
 const quiet=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
 const rolls=works.filter(w=>w.kind==='photo').map((w,i)=>{
   const frames=w.pics.map(id=>({...photos.find(p=>p.id===id),...recordBook[id],thumb:path(thumbSrc(id)),src:path(photoSrc(id))}));
   return {num:i+1,style:i,category:['山野','村落','湖泊'][i],title:w.desc,en:w.title,note:w.note,frames,date:frames[0].date};
 });
 const host=window.frameElement?.filmHost;
 function phases(roll) {
   roll.frames.forEach((frame,i)=>{frame.phase=(roll.num-1)*.5+i*4/roll.frames.length});
 }
 if(host)rolls.forEach(phases);
 const tones=['#8aa49b','#d89d68','#85a8ba','#b48281','#a5a396'];
 const desk=$('#desk'), reader=$('#reader'), editor=$('#editor');
 const sky=$('.sky');
 const room=$('#room'),lake=rolls.flatMap(r=>r.frames).find(p=>p.id===3780);
 let currentPaper=lake;
 function reflect(p){
   currentPaper=p;
   photoLight.paper(room,p);
 }
 let cloud='',timer;
 function light(r){
   const frame=r?r.frames[r.local?0:[0,1,3][r.style]]:lake;
   const image=frame.src;
   reflect(frame);
   if(cloud===image)return;
   cloud=image;
   const img=new Image();img.src=image;img.alt='';
   img.onload=()=>{
     if(cloud!==image)return;
     sky.append(img);
     requestAnimationFrame(()=>requestAnimationFrame(()=>img.classList.add('in')));
     clearTimeout(timer);
     timer=setTimeout(()=>{for(const item of [...sky.children])if(item!==img)item.remove()},1080);
   };
 }
 const capacity=5;
 let indexed=false, filter='', query='', group=[], boxPage=host?.state.boxPage||0;
 const pageOf=r=>Math.max(0,Math.floor(group.indexOf(r)/capacity));
 // 快切时保留最后一张已解码的画面，迟到的请求不再改写标题或图像。
 function expose(host,p,duration,onReady,fail){
   const request=host.request=Symbol(),img=new Image();
   const valid=()=>host.isConnected&&host.request===request;
   host.setAttribute('aria-busy','true');
   img.alt=p.title;
   img.onload=async()=>{
     try{await img.decode()}catch{}
     if(!valid())return;
     const old=host.querySelector('img:last-child');
     img.className='ready';
     host.replaceChildren(...old?[old,img]:[img]);
     if(old&&!quiet()){
       const opts={duration,easing:'ease-in-out'};
       old.animate([{opacity:1},{opacity:0}],opts).finished.then(()=>old.remove());
       img.animate([{opacity:0},{opacity:1}],opts);
     }else old?.remove();
     host.removeAttribute('aria-busy');
     onReady(img);
   };
   img.onerror=()=>{
     if(!valid())return;
     if(p.thumb&&img.src!==p.thumb){img.src=p.thumb;return}
     host.removeAttribute('aria-busy');
     const retry=document.createElement('button');
     retry.className='retry';retry.textContent='照片载入失败，点此重试';
     retry.onclick=()=>expose(host,p,duration,onReady,fail);
     host.replaceChildren(retry);fail?.();
   };
   img.src=p.src;
 }
 window.dg={icon,esc,pad,quiet,$,expose};
 function switchView(mode){
   host?.view(mode);indexed=mode;filter='';query='';render();window.scrollTo(0,0);
 }
 $('#home').onclick=$('#brand').onclick=()=>switchView(false);
 $('#catalog').onclick=()=>switchView(true);
 $('#about').onclick=()=>{photoLight.paper($('#story'),currentPaper);$('#story').showModal()};
 const categories=()=>[...new Set(rolls.map(r=>r.category))];
 function render(){
   $('#room').classList.toggle('catalogue',indexed);
   $('#totals').textContent=pad(rolls.length)+' 卷　/　'+pad(rolls.reduce((a,r)=>a+r.frames.length,0))+' 张照片';
   $('#home').setAttribute('aria-current',indexed?'false':'page');
   $('#catalog').setAttribute('aria-current',indexed?'page':'false');
   desk.innerHTML=`<div class="head wrap"><h1>${indexed?'底片索引<i>Contact Sheets</i>':'胶卷陈列室<i>Film Archive</i>'}</h1>
    <div class="cat" aria-label="按题材选卷">${['',...categories()].map(c=>`<button data-cat="${esc(c)}" aria-pressed="${c===filter}">${esc(c||'全部')}<sup>${pad(rolls.filter(r=>!c||r.category===c).length)}</sup></button>`).join('')}</div></div>
    ${indexed?`<div class="find wrap">
      <input type="search" aria-label="查找照片" aria-controls="stack" placeholder="搜索照片、地点、日期或卷名" maxlength="80" autocomplete="off">
      <span id="found" role="status" aria-atomic="true"></span>
    </div>
    <div class="find-tags wrap" aria-label="按关键词查找" role="group">
      ${['雪山','木屋','飞鸟','红色'].map(tag=>`<button type="button" data-find="${tag}" aria-pressed="false">${tag}</button>`).join('')}
      <button type="button" data-reset hidden>清除筛选</button>
    </div>`:''}
    <section id="stack" aria-label="${indexed?'底片索引':'胶卷架'}"></section>`;
   if(indexed){
     const field=$('.find input');field.value=query;
     let composing=false;
     const commit=()=>{
       if(composing||field.value===query)return;
       query=field.value;fill();
     };
     field.addEventListener('compositionstart',()=>{composing=true});
     field.addEventListener('compositionend',()=>{composing=false;commit()});
     field.oninput=e=>{if(!e.isComposing)commit()};
     field.onkeydown=e=>{
       if(e.isComposing||composing||e.keyCode===229){e.stopPropagation();return}
       if(e.key==='ArrowDown'||e.key==='Enter'){
         const first=$('#stack .print');
         if(first){e.preventDefault();first.focus()}
       }else if(e.key==='Escape'&&field.value){
         e.stopPropagation();e.preventDefault();field.value='';commit();
       }
     };
   }
   fill();
 }
 function slot(r,seat){

   return `<article class="slot" style="--seat:${seat}" data-roll="${r.num}">
    <button class="take" aria-label="抽卷放映《${esc(r.title)}》"><span class="object">${cassette(r)}</span></button>
    <div class="slotInfo"><button class="tag" aria-label="查看《${esc(r.title)}》整卷印样"><img alt="" class="sample" src="${r.frames[0].thumb}"><strong><em>${pad(r.num)}</em><b title="${esc(r.title)}">${esc(r.title)}</b></strong><small><i>${esc(r.en)}</i> <span>印样　${pad(r.frames.length)} 张</span></small></button>
    <button class="start" aria-label="放映《${esc(r.title)}》"><span>${icon('tri')}</span>放映</button></div></article>`;
 }
 const print=(p,i)=>`<button class="print" data-i="${i}" aria-label="第 ${i+1} 格，${esc(p.title)}"><img src="${p.thumb}" loading="lazy" alt=""><small>${pad(i+1)} <span>${esc(p.title)}</span></small></button>`;
 const contactKey=btn=>btn.closest('[data-roll]').dataset.roll+'-'+btn.dataset.i;
 const toTerms=s=>s.trim().toLowerCase().split(/\s+/).filter(Boolean);
 function fill(){
   const stack=$('#stack');
   const before=new Map();
   if(indexed&&!quiet()&&stack.classList.contains('index')){
     for(const button of stack.querySelectorAll('.print')){
       const box=button.getBoundingClientRect();
       if(box.bottom>0&&box.top<innerHeight)before.set(contactKey(button),box);
     }
   }

   group=rolls.filter(r=>!filter||r.category===filter);
   let html='';
   if(indexed){
     const terms=toTerms(query);
     for(const b of desk.querySelectorAll('[data-find]'))b.setAttribute('aria-pressed',String(terms.includes(b.dataset.find)));
     desk.querySelector('[data-reset]').hidden=!terms.length&&!filter;
     let total=0;
     for(const r of group){
       const matches=r.frames.map((p,i)=>[p,i]).filter(([p])=>{
         const words=[p.title,p.place,p.tags,p.date,p.id,r.title,r.en,r.category].join(' ').toLowerCase();
         return terms.every(term=>words.includes(term));
       });
       if(!matches.length)continue;
       total+=matches.length;
       html+=`<article class="wrap" data-roll="${r.num}"><div class="rowTitle"><button class="openRoll"><span class="dot" style="background:${tones[r.style]}"></span>${pad(r.num)}　${esc(r.title)} ${icon('arr')}</button><button class="start">${icon('tri')} 放映整卷</button></div>
        <div class="prints">${matches.map(([p,i])=>print(p,i)).join('')}</div></article>`;
     }
     const found=$('#found');
     if(found.textContent!==total+' 张'){
       if(found.textContent&&!quiet()){
         found.getAnimations().forEach(a=>a.cancel());
         found.animate([{translate:'0 3px',opacity:.45},{translate:'none',opacity:1}],{duration:160,easing:'ease-out'});
       }
       found.textContent=total+' 张';
     }
     if(!total)html='<p class="wrap">没有找到相符的照片。试试其他关键词或题材。</p>';
   }else{
     const pages=Math.max(1,Math.ceil(group.length/capacity));
     boxPage=Math.min(boxPage,pages-1);
     const contents=group.slice(boxPage*capacity,(boxPage+1)*capacity);
     const first=Math.floor((capacity-contents.length)/2);
     html=`<div class="shelf boxed ${contents.length>3?'many':''}" style="--cols:${contents.length}">
       <span class="seat-line"></span><div class="dock">${filmPouch()}${contents.map((r,i)=>slot(r,first+i)).join('')}
       ${pages>1?`<div class="box-turn"><button data-turn="-1" aria-label="上一盒" ${boxPage?'':'disabled'}>${icon('arr')}</button>
       <span role="status">第 <b>${pad(boxPage+1)}/${pad(pages)}</b> 盒</span>
       <button data-turn="1" aria-label="下一盒" ${boxPage===pages-1?'disabled':''}>${icon('arr')}</button></div>`:'<span class="touch-note">轻点预览<br>再点放映</span>'}
     </div></div>`;
   }
   stack.className=indexed?'index':'';
   stack.innerHTML=html;
   measure();
   requestAnimationFrame(measure);
   const base=filter&&group.length?group[0]:null;
   if(!indexed)light(base);
   else{
     const prints=stack.querySelectorAll('.print');
     const fromButton=button=>group.find(r=>r.num===+button.closest('[data-roll]').dataset.roll)?.frames[+button.dataset.i];
     const first=prints.length?fromButton(prints[0]):null;
     reflect(first);
     for(const btn of prints){
       // 保留照片在印样纸上的移动方向。只动图像，标题和点击范围直接到位。
       if(before.size){
         const old=before.get(contactKey(btn)),now=btn.getBoundingClientRect();
         if(now.bottom>0&&now.top<innerHeight){
           const x=old?old.left-now.left:0, y=old?old.top-now.top:10;
           const scale=Math.min(1,22/Math.max(1,Math.hypot(x,y)));
           if(x||y)btn.querySelector('img').animate([
             {translate:`${x*scale}px ${y*scale}px`,opacity:old ? .68 : .15},{translate:'none',opacity:1}
           ],{duration:218,easing:'cubic-bezier(.2,.78,.22,1)'});
         }
       }
       btn.onpointerenter=e=>{if(e.pointerType==='mouse')reflect(fromButton(btn))};
       btn.onpointerleave=()=>reflect(first);
       btn.onfocus=()=>reflect(fromButton(btn));
       btn.onblur=()=>reflect(first);
     }
   }
   let selected=null, touch=null, mouseInside=false;
   const dock=stack.querySelector('.dock');
   if(dock){
     // 整个选卷区管开合。跨过行间空白时，保留上一卷和它的预览。
     dock.onpointerenter=e=>{
       if(e.pointerType!=='mouse')return;
       mouseInside=true;
       openCase();
     };
     dock.onpointerleave=e=>{
       if(e.pointerType!=='mouse')return;
       mouseInside=false;
       if(!$('dialog[open]'))inspect(null);
     };
     dock.querySelector('.case-area').onclick=e=>{
       e.stopPropagation();
       if(e.pointerType==='touch'){
         touch=touch?null:dock.querySelector('.slot');
         inspect(touch);
       }
     };
   }
   function openCase(){
     dock?.classList.toggle('open',mouseInside||!!selected||!!dock.querySelector('.unloaded'));
   }
   function inspect(el){
     if(selected===el){openCase();return}
     selected?.classList.remove('inspect');
     selected=el;
     selected?.classList.add('inspect');openCase();
     light(el?group.find(r=>r.num===+el.dataset.roll):base);
   }
   for(const el of stack.querySelectorAll('.slot')){
     const take=el.querySelector('.take');
     for(const target of [take,el.querySelector('.slotInfo')]){
       target.onpointerenter=e=>{if(e.pointerType==='mouse'){touch=null;inspect(el)}};
     }
     el.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))inspect(el)});
     el.addEventListener('focusout',e=>{if(!el.contains(e.relatedTarget)&&!$('dialog[open]'))inspect(null)});
     take.onclick=e=>{
       if(e.pointerType==='touch'&&touch!==el){
         e.stopPropagation();touch=el;inspect(el);
         return;
       }
       touch=null;
     };
   }
   stack.release=()=>{
     touch=null;
     const target=stack.querySelector(':focus-visible')||(matchMedia('(hover:hover)').matches?stack.querySelector('.take:hover,.slotInfo:hover'):null);
     inspect(target?.closest('.slot')||null);
   };
   stack.onclick=e=>{
     if(!e.target.closest('button')&&touch){touch=null;inspect(null)}
   };
   if(!quiet())stack.animate([{opacity:.1,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:470,easing:'ease-out'});
 }
 document.addEventListener('close',()=>{
   if(!$('dialog[open]'))$('#stack')?.release?.();
 },true);
 function measure(){
   const line=desk.querySelector('.seat-line');
   if(!line)return;
   room.style.setProperty('--nav-height',$('.nav').getBoundingClientRect().height+'px');
   // 排除进场动画对测量的影响，按原来卷架淡入时的 7px 起点定位。
   const stackTop=$('#stack').getBoundingClientRect().top;
   const baseline=line.getBoundingClientRect().top-stackTop+$('.head').getBoundingClientRect().bottom+scrollY;
   sky.style.height=(baseline-25+(quiet()?0:7))+'px';
   // 极窄或横屏时只把页脚向下让开，上面的照片保持原尺寸。
   const dock=$('.dock');
   const extra=dock.getBoundingClientRect().bottom-stackTop-$('#stack').clientHeight+10;
   room.style.setProperty('--clearance',Math.max(0,extra)+'px');
 }
 addEventListener('resize',()=>requestAnimationFrame(measure));
 function showBox(){
   const pouch=$('.pouch');
   if(pouch)window.scrollTo({top:Math.max(0,pouch.getBoundingClientRect().bottom+scrollY-innerHeight+6),behavior:'instant'});
 }
 desk.onclick=e=>{
   const btn=e.target.closest('button');if(!btn)return;
   if(indexed&&btn.matches('[data-find],[data-reset]')){
     const field=$('.find input');
     if(btn.hasAttribute('data-reset')){
       filter='';query='';
       for(const b of desk.querySelectorAll('[data-cat]'))b.setAttribute('aria-pressed',String(!b.dataset.cat));
       field.focus({preventScroll:true});
     }else{
       const tag=btn.dataset.find;
       const terms=query.trim().split(/\s+/).filter(Boolean);
       const next=terms.includes(tag)?terms.filter(w=>w!==tag):terms.concat(tag);
       const value=next.join(' ');
       if(value.length>field.maxLength){field.focus();return}
       query=value;
     }
     field.value=query;fill();return;
   }
   if(btn.hasAttribute('data-cat')){
     if(btn.dataset.cat===filter)return;
     boxPage=0;filter=btn.dataset.cat;
     for(const b of desk.querySelectorAll('[data-cat]'))b.setAttribute('aria-pressed',b===btn);
     fill();return;
   }
   if(btn.hasAttribute('data-turn')){
     boxPage+=Number(btn.dataset.turn);fill();
     const next=desk.querySelector('[data-turn="'+btn.dataset.turn+'"]:enabled')||desk.querySelector('[data-turn]:enabled');
     next?.focus({preventScroll:true});
     showBox();return;
   }
   const box=btn.closest('[data-roll]');if(!box)return;
   const r=rolls.find(t=>t.num===+box.dataset.roll);
   if(btn.matches('.start,.take'))present(r,0,null,true);
   else read(r,Number(btn.dataset.i)||0,box.querySelector('.cartridge')?.getBoundingClientRect());
 };
 function present(r,i,back,auto=false){
   if(host)host.lastRoll=r.num;
   const next=group[group.indexOf(r)+1];
   function locateBox(){
     if(indexed||boxPage===pageOf(r))return;
     boxPage=pageOf(r);fill();
     $('#stack').getAnimations().forEach(a=>a.finish());
   }
   if(!back){
     locateBox();
     if(!indexed)desk.querySelector('.dock').classList.add('open');
   }
   function home(shelf){
     if(!shelf&&back)return $('.mini .cartridge');
     if(!shelf&&indexed)return null;
     if(reader.open)reader.close();
     if(indexed){boxPage=pageOf(r);indexed=false;query='';render();$('#stack').getAnimations().forEach(a=>a.finish())}
     locateBox();
     const home=desk.querySelector('[data-roll="'+r.num+'"] .cartridge');
     if(home){
       home.closest('.dock').classList.add('open');
       const box=home.getBoundingClientRect();
       if(box.top<0||box.bottom>innerHeight)showBox();
     }
     return home;
   }
   const source=back?$('.mini .cartridge'):desk.querySelector('[data-roll="'+r.num+'"] .cartridge');
   screenRoll(r,i,back,indexed,next,()=>{
     if(back){read(next,0);$('.playHere').click()}
     else present(next,0,null,true);
   },source,home,auto);
 }
 // 取出一卷，暗盒沿原来的方向落在印样旁边。
 function read(r,i,origin){
   const list=group, at=list.indexOf(r);
   photoLight.paper(reader,r.frames[i]);
   reader.innerHTML=`<section class="board wrap">
   <div class="dialogNav"><button class="back">${icon('arr')}${indexed?'底片索引':'陈列室'}</button><div class="nextRow">
   <button class="prev" aria-label="上一卷" ${at===0?'disabled':''}>${icon('arr')}</button>
   <span class="micro">ROLL　${pad(r.num)}</span><button class="next" aria-label="下一卷" ${at===list.length-1?'disabled':''}>${icon('arr')}</button></div></div>
   <div class="pair"><figure><div id="gate"></div><figcaption><div class="legend"></div><div class="exif"></div></figcaption></figure>
   <div class="slate"><div class="mini">${cassette(r)}</div><div><div class="code">${esc(r.category)}　/　${pad(r.frames.length)} FRAMES</div>
   <h2>${esc(r.title)}</h2><p>${esc(r.note)}</p><button class="solid playHere">${icon('tri')}从这格看整卷</button>
   ${r.local?'<button id="remove">移除此卷</button>':''}</div></div></div>
   <div class="rollLine"><div class="track">${r.frames.map(print).join('')}</div></div></section>`;
   if(!reader.open)reader.showModal();
   reader.scrollTop=0;
   const gate=$('#gate'),track=$('.track'),mini=$('.mini');
   if(!quiet()){
     const end=mini.getBoundingClientRect();
     if(origin&&end.width)mini.animate([{transform:`translate(${origin.left-end.left}px,${origin.top-end.top}px) scale(${origin.width/end.width})`,transformOrigin:'top left'},{transform:'none',transformOrigin:'top left'}],{duration:810,easing:'cubic-bezier(.19,.78,.22,1)'});
     track.animate([{opacity:0,transform:'translateX(10%)'},{opacity:1,transform:'none'}],{duration:800,easing:'ease-out'});
   }
   function select(n){
     if(n<0||n>=r.frames.length)return;
     i=n;
     const p=r.frames[i];
     const caption=()=>{
       $('.legend').textContent=pad(i+1)+'　'+p.title;
       $('.exif').textContent=p.camera?`${p.date}  ·  ${p.camera}  ${p.mm}mm  f/${p.f}  1/${p.shutter}s  ISO ${p.iso}`:'本机收藏';
     };
     expose(gate,p,390,()=>{
       caption();photoLight.paper(reader,p);
     },caption);
     [...track.children].forEach((el,j)=>el.setAttribute('aria-pressed',j===i));
     const choice=track.children[i];
     track.scrollTo({left:choice.offsetLeft+(choice.clientWidth-track.clientWidth)/2,behavior:quiet()?'instant':'smooth'});
   }
   select(i);
   track.onclick=e=>{const b=e.target.closest('button');if(b)select(+b.dataset.i)};
   $('.back').onclick=()=>reader.close();
   $('.prev').onclick=()=>read(list[at-1],0);
   $('.next').onclick=()=>read(list[at+1],0);
   $('.playHere').onclick=()=>present(r,i,select);
   reader.onkeydown=e=>{
     if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(i+(e.key==='ArrowRight'?1:-1))}
   };
   let x;
   gate.onpointerdown=e=>{
     if(e.target.closest('button')||!e.isPrimary)return;
     x=e.clientX;gate.setPointerCapture(e.pointerId);
   };
   gate.onpointerup=e=>{
     if(!gate.hasPointerCapture(e.pointerId))return;
     if(Math.abs(e.clientX-x)>32)select(i+(x>e.clientX?1:-1));
   };
   if(r.local)$('#remove').onclick=async()=>{
     if(!confirm('从此浏览器移除《'+r.title+'》？原文件不受影响。'))return;
     try{await save('delete',r.num)}catch{return alert('移除失败，请检查浏览器存储权限。')}
     rolls.splice(rolls.indexOf(r),1);reader.close();switchView(false);
   };
 }
 // 每次写入以整卷为单位提交，关闭页面不会留下半卷。
 let db;
 function save(action,arg){
   return new Promise((resolve,reject)=>{
     const tx=db.transaction('rolls',action==='getAll'?'readonly':'readwrite');
     const store=tx.objectStore('rolls'),req=action==='getAll'?store.getAll():store[action](arg);
     tx.oncomplete=()=>resolve(req.result);tx.onabort=()=>reject(tx.error);
   });
 }
 async function boot(){
   try{
     db=await new Promise((resolve,reject)=>{
       const req=indexedDB.open('dingge-film-library',1);
       req.onupgradeneeded=()=>req.result.createObjectStore('rolls',{keyPath:'num'});
       req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
     });
     const local=await save('getAll');
     if(local.length){
       if(host)local.forEach(phases);
       rolls.push(...local);
       boxPage=host?.state.boxPage??boxPage;
       render();
     }
   }catch{db=null}
 }
 async function scale(file,i){
   const img=await createImageBitmap(file);
   function jpeg(size){
     const ratio=Math.min(size/Math.max(img.width,img.height),1);
     const canvas=document.createElement('canvas');
     canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio));
     const ctx=canvas.getContext('2d');
     ctx.fillStyle='#151513';ctx.fillRect(0,0,canvas.width,canvas.height);
     ctx.drawImage(img,0,0,canvas.width,canvas.height);
     return canvas.toDataURL('image/jpeg',.91);
   }
   try{return {id:i+1,title:file.name.replace(/\.[^.]*$/,''),thumb:jpeg(500),src:jpeg(2240)}}
   finally{img.close()}
 }
 $('#add').onclick=()=>{
   const num=rolls.at(-1).num+1,date=String(new Date().getFullYear());
   let frames=[],style=(num-1)%5,busy=false,saving=false;
   editor.innerHTML=`<form><button type="button" class="x" aria-label="关闭">${icon('cross')}</button>
    <div class="proof"></div><div class="fields">
    <div class="micro">ROLL　${pad(num)}　/　LOCAL</div><h2 id="editTitle">新建胶卷</h2>
    <label>卷名<input name="name" placeholder="例如，六月的海边" maxlength="22" required></label>
    <label>分类<input name="category" list="existing" placeholder="选择或输入新题材" maxlength="10" required></label>
    <datalist id="existing">${categories().map(c=>'<option value="'+esc(c)+'"></option>').join('')}</datalist>
    <div class="options">侧签 ${['松绿','赭石','湖蓝','梅紫','银灰'].map((name,i)=>`<button type="button" aria-label="${name}" data-color="${i}" style="--inkColor:${tones[i]}"></button>`).join('')}</div>
    <label class="attach"><input type="file" multiple accept="image/jpeg,image/png,image/webp">＋　选择照片</label>
    <p role="status" id="note"></p><div class="sorting"></div>
    <p class="small">仅在当前浏览器保存照片副本。清除网站数据会移除本机胶卷，请保留原片。</p>
    <button class="solid" type="submit">收入陈列室 ${icon('arr')}</button></div></form>`;
   const form=editor.querySelector('form'),note=$('#note'),input=form.querySelector('[type=file]'),submit=form.querySelector('[type=submit]');
   function proof(){
     photoLight.paper(editor,frames[0]||currentPaper);
     $('.proof').innerHTML=cassette({style,frames,num,date,local:true});
     for(const b of form.querySelectorAll('[data-color]'))b.setAttribute('aria-pressed',+b.dataset.color===style);
     submit.disabled=busy||!frames.length||!db;
   }
   function update(){
     proof();
     $('.sorting').innerHTML=frames.map((p,i)=>`<div><img src="${p.thumb}" alt="${esc(p.title)}"><div><button type="button" data-move="${i}" ${i===0?'disabled':''} aria-label="将第 ${i+1} 格前移">←</button><button type="button" data-drop="${i}" aria-label="移除第 ${i+1} 格">×</button></div></div>`).join('');
     note.textContent=!db?'浏览器存储不可用，请允许本地存储后刷新。':frames.length?frames.length+' 张 · 用左箭头调整顺序':'每卷 1–36 张 · JPG、PNG 或 WebP';
   }
   function dismiss(){
     if(saving)return;
     if((busy||frames.length||form.elements.name.value||form.elements.category.value)&&!confirm('放弃这卷尚未保存的照片和排序？'))return;
     editor.close();
   }
   editor.oncancel=e=>{e.preventDefault();dismiss()};
   form.onclick=e=>{
     const btn=e.target.closest('button');if(!btn)return;
     if(btn.matches('.x')){dismiss();return}
     if(busy)return;
     if(btn.dataset.color){style=+btn.dataset.color;proof()}
     if(btn.dataset.drop){frames.splice(+btn.dataset.drop,1);update()}
     if(btn.dataset.move){const i=+btn.dataset.move;frames.splice(i-1,0,frames.splice(i,1)[0]);update()}
   };
   input.onchange=async()=>{
     const files=[...input.files];input.value='';
     if(frames.length+files.length>36){note.textContent='每卷最多 36 张，请分卷收入。';return}
     busy=input.disabled=true;submit.disabled=true;
     let failed=0;
     for(const [i,file] of files.entries()){
       if(!form.isConnected||!editor.open)return;
       note.textContent='正在整理 '+(i+1)+' / '+files.length;
       try{frames.push(await scale(file,frames.length))}catch{failed++}
     }
     if(!form.isConnected||!editor.open)return;
     busy=input.disabled=false;update();if(failed)note.textContent=failed+' 张无法读取，已跳过。';
   };
   form.onsubmit=async e=>{
     e.preventDefault();if(!db||busy||!frames.length)return;
     const title=form.elements.name.value.trim(),category=form.elements.category.value.trim();
     if(!title||!category){note.textContent='请填写卷名与分类。';return}
     const r={local:true,title,category,num,style,frames,date,en:'Local edition',note:'本机收藏'};
     frames.forEach((p,i)=>{p.id=i+1;p.edge='DG '+pad(num)+' · '+pad(i+1)});
     saving=busy=input.disabled=submit.disabled=true;
     note.textContent='正在保存…';
     try{await save('add',r)}catch{
       saving=busy=input.disabled=submit.disabled=false;note.textContent='未能保存，请检查剩余空间，或刷新后重试。';return;
     }
     if(host)phases(r);rolls.push(r);boxPage=Math.floor((rolls.length-1)/capacity);editor.close();switchView(false);
     desk.querySelector('[data-roll="'+num+'"] .take').focus({preventScroll:true});
     showBox();
   };
   update();editor.showModal();
 };
 // 共享同一套放映器。收藏室单独打开时不挂载站内导航。
 if(host){
   const state=host.state;
   indexed=state.indexed;filter=state.filter||'';query=state.query||'';
   const brand=$('#brand'),nav=$('.nav nav');
   brand.innerHTML=icon('arr')+' '+host.label;
   brand.setAttribute('aria-label',host.label);
   brand.onclick=host.back;
   const projects=document.createElement('button');
   projects.id='projects';projects.textContent='AI 产品 ↗';nav.append(projects);
   projects.onclick=()=>host.projects({indexed,filter,query,boxPage,y:scrollY});
   document.body.classList.add('in-portfolio');
   $('#cinema').addEventListener('close',()=>{
     if($('#cinema').open)return;
     host.rest(indexed);
     if(!reader.open&&!indexed&&document.activeElement===document.body){
       desk.querySelector('[data-roll="'+host.lastRoll+'"] .take')?.focus({preventScroll:true});
     }
   });
   addEventListener('keydown',e=>{
     if(e.key!=='Escape'||e.defaultPrevented||e.isComposing||$('dialog[open]'))return;
     if(indexed&&e.target.closest('#stack .print')){
       e.preventDefault();$('.find input').focus();return;
     }
     if(e.target.matches('input,textarea')){
       e.preventDefault();
       if(e.target.value){e.target.value='';e.target.dispatchEvent(new Event('input',{bubbles:true}))}
       else e.target.blur();
       return;
     }
     e.preventDefault();if(indexed)switchView(false);else host.back();
   });
   host.rewind=()=>$('#leave')?.click();
 }
 render();boot();
 if(host)addEventListener('load',()=>{
   const {roll,frame,y}=host.state;
   window.scrollTo(0,y||0);
   const selected=rolls.find(r=>r.num===roll);
   const take=selected&&desk.querySelector('[data-roll="'+roll+'"] .take');
   if(take){
     take.scrollIntoView({block:'nearest',behavior:'instant'});
     take.focus({preventScroll:true});
   }else if(host.state.returning||host.state.keyboard){
     $(host.state.returning?'#projects':'#brand').focus({preventScroll:true});
   }else{
     const title=$('.head h1');
     title.tabIndex=-1;title.style.outline='none';title.focus({preventScroll:true});
   }
   // 直达单张照片时，先让放映窗口接管键盘，再将收藏室标为可交互。
   if(take)present(selected,Math.min(frame,selected.frames.length-1),null);
   host.ready();
 },{once:true});
 // 透光预览直达指定内置卷的第一格。普通入口仍从卷架开始。
 const preview=new URLSearchParams(location.search).get('film-light');
 const selected=rolls.find(r=>String(r.num)===preview);
 if(selected)document.addEventListener('DOMContentLoaded',()=>{
   present(selected,0,null);
   $('#advance')?.click();
 },{once:true});
})();
