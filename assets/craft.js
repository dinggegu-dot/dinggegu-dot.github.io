/* 交互设计。六个成品共用主站的输入反馈、日照和产品资料。 */
window.YuguangCraft = (() => {
  const atlasName=YUGUANG_DATA.works[2].shortTitle;
  const items = [
    {id:'craft-button',name:'收藏',note:'雪线与湖岸　/　点选底片，收进选集'},
    {id:'craft-drag',name:'日照',note:'拍摄计划　/　天色和行程均为示意'},
    {id:'craft-space',name:'档案',note:'四件 AI 产品　/　点开或向上抽取'},
    {id:'craft-play',name:'回放',note:atlasName+' 图册　/　视频保持原速'}
  ];
  items.push({id:'craft-folio',name:'制册'},{id:'craft',name:'布展'});
  const sequence=[5,4,0,1,2,3];
  const step=(i,n=1)=>sequence[(sequence.indexOf(i)+n+sequence.length)%sequence.length];
  const aliases={'craft-wall':5,'craft-book':4,'craft-darkroom':1,'craft-physics':1,'craft-editing':0,'craft-notes':2,'craft-applied':2,'note-separation':2,'note-reliability':3};
  const indexOf=key=>aliases[key]??items.findIndex(d=>d.id===key);
  const indexOrFirst=key=>indexOf(key)<0?sequence[0]:indexOf(key);
  const svg=(path,size=22)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const arrow=svg('<path d="M3 12h18m-7-7 7 7-7 7"/>');
  const two=n=>String(n).padStart(2,'0');
  // 返回封面后再次查看同一次布展，保留访客的编辑，仅限当前文档的内存。
  let session={};
  function mount(dialog,root,press,openWork,options={}) {
    const life=new AbortController(),{signal}=life;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const on=(node,event,fn,opts)=>node.addEventListener(event,fn,{...opts,signal});
    const $=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s));
    const state=options.state||session;
    const first=indexOrFirst(options.anchor||state.key);
    const I18n = window.PortfolioI18n;
    const isEn = () => I18n?.isEn?.() === true;
    const displayNames = isEn() ? ['Collect', 'Daylight', 'Files', 'Review', 'Folio', 'Gallery'] : items.map(d => d.name);
    const displayNotes = isEn()
      ? ['Snowline & Shore / Select prints into folder', 'Photo Plan / Daylight & timing simulation', '4 AI Works / Pull out or click folder', atlasName + ' Film / Frame-accurate playback', 'Mountains & Lake / Open folio for plates', 'A frame is 60 cm wide. Tap a framed print to take it down.']
      : [items[0].note, items[1].note, items[2].note, items[3].note, '山湖之间　/　点书看原片', '每幅宽 60 cm　/　点画框取下相片'];
    root.innerHTML=`<article class="ix motion-ui">
      <header class="ix-head"><div class="ix-title"><h1 id="heading">${I18n ? I18n.t('craft.title') : '交互设计'} <small>${I18n ? I18n.t('craft.sub') : '六件作品'}</small></h1>
        ${options.embedded ? '' : MotionSheet.link()}</div>
        <div class="ix-tabs" role="tablist" aria-label="${isEn() ? 'Six interactive craft studies' : '六件独立交互作品'}">${sequence.map((i,n)=>`<button role="tab" data-feel="item" id="ix-tab-${i}" data-demo="${i}" aria-controls="ix-panel-${i}" aria-selected="false" tabindex="-1"><span data-press-face><small>${two(n+1)}</small>${displayNames[i]}</span></button>`).join('')}<i aria-hidden="true"></i></div>
      </header>
      <div id="ix-exhibit">
      <section class="ix-gallery" id="ix-panel-5" role="tabpanel" aria-labelledby="ix-tab-5" hidden></section>
      <div class="at-page" id="ix-panel-4" role="tabpanel" aria-labelledby="ix-tab-4" hidden>
        <div class="at-desk"></div>

      </div>
      ${items.slice(0,4).map((d,idx)=>`<section class="studio-scene" id="ix-panel-${idx}" role="tabpanel" aria-labelledby="ix-tab-${idx}" aria-label="${displayNames[idx]}" hidden></section>`).join('')}
      </div><footer class="ix-footer">
        <div class="ix-steps">
        <button class="ix-slow" data-feel="item" role="switch" aria-checked="false"><i></i><span data-press-face>${I18n ? I18n.t('craft.slow') : '放慢动效'}</span></button>
        <span class="ix-note"></span>
        <button class="ix-onward" data-feel="item" data-intent="next"><span data-press-face></span><i data-cue>${arrow}</i></button>
        </div>
        ${options.embedded ? '' : MotionSheet.sheet()}
      </footer>
    </article>`;
    const page=$('.ix');
    if(options.quiet)page.dataset.motion='off';
    const kit=MotionKit.mount(page);
    const tabs=items.map((_,i)=>$('#ix-tab-'+i)),panels=items.map((_,i)=>$('#ix-panel-'+i));
    const contact=MotionKit.contact(page,{speed:kit.speed,signal});
    const cursor=$('.ix-tabs i');
    const mark=kit.spring(sequence.indexOf(first),n=>cursor.style.transform='translateX('+n*100+'%)',17,.955,.0007);
    const normal=Number.parseFloat(getComputedStyle(page).getPropertyValue('--button-rate'))||.75;
    let active=-1,slow=!!state.slow;
    const slowControl=$('.ix-slow');
    const narrow=matchMedia('(max-width:800px)');
    function placeSwitch(){
      if(narrow.matches&&!options.embedded)$('.ix-title').after(slowControl);
      else $('.ix-steps').prepend(slowControl);
    }
    placeSwitch();
    on(narrow,'change',placeSwitch);
    function pace(){
      const useSlow=slow&&!reduced.matches&&!options.quiet;
      const rate=1/(useSlow ? .4 : normal);
      page.style.setProperty('--ix-rate',rate);
      slowControl.setAttribute('aria-checked',useSlow);
      slowControl.disabled=reduced.matches||!!options.quiet;
      slowControl.querySelector('span').textContent=slowControl.disabled?(I18n?I18n.t('craft.reduced'):'已减少动效'):useSlow?(I18n?I18n.t('craft.slowOn'):'慢放 0.4×'):(I18n?I18n.t('craft.slow'):'放慢动效');
      kit.setPace(rate);
      press.setPace(rate);
      page.style.setProperty('--m-factor',rate);
      page.style.setProperty('--feedback',155*rate+'ms');
      page.style.setProperty('--contact',80*rate+'ms');
      contact.sync();
      slowControl.title=slowControl.disabled?'':(useSlow?(isEn()?'Return to 0.75×':'恢复 0.75×'):(isEn()?'From 0.75× to 0.4×':'从 0.75× 放慢到 0.4×'));
    }
    on(slowControl,'click',()=>{slow=!slow;pace()});
    on(reduced,'change',pace);
    pace();
    // 日照和制册的可拖滑轨保留原手势。常规动作只把字面和图标交给同一个 contact。
    function control(b){
      if(b.hasAttribute('data-physical')||b.hasAttribute('data-feel'))return;
      if(b.closest('[data-runner]')){kit.touch(b);return}
      b.dataset.feel='custom';
      for(const node of [...b.childNodes]){
        if(node.nodeType!==Node.TEXT_NODE||!node.textContent.trim())continue;
        const label=document.createElement('span');
        node.replaceWith(label);label.append(node);
      }
    }
    for(const b of all('button'))control(b);

    // 浏览布展时不提前请求制册的五张全幅照片。
    function folio(){
      const desk=PrintDesk({desk:$('.at-desk'),dialog,kit,control,on,svg,arrow,signal,initial:state.desk,previewFirst:options.embedded});
      // 原片退场的最后几帧仍在收束。这时桌面按钮已清晰，交还真实命中区，
      // 保持制册原始轨迹，不模拟点击、不缓存用户输入。
      const surface=$('.at-desk'),shade=$('.at-dark'),tools=$('.at-tools');
      let lastLight=0;
      const handoff=new MutationObserver(()=>{
        const light=Number(shade.style.opacity);
        const closing=surface.hasAttribute('data-view')&&light<.08&&light<lastLight;
        if(closing!==surface.hasAttribute('data-handoff')){
          surface.toggleAttribute('data-handoff',closing);
          tools.inert=!closing&&surface.hasAttribute('data-view');
        }
        lastLight=light;
      });
      handoff.observe(shade,{attributes:true,attributeFilter:['style']});
      signal.addEventListener('abort',()=>handoff.disconnect());
      return {show(lead){desk.show(true);return !!lead&&desk.usePrint(lead)},hide:()=>desk.show(false),snapshot:()=>({desk:desk.snapshot()})};
    }
    const factories=StudioScenes({kit,control,on,signal,dialog,openWork,svg,arrow,two,state});
    function onLead(name){
      const btn=$('.ix-onward');
      btn.toggleAttribute('data-cover',!!name);
      if(name){
        btn.querySelector('span').textContent=isEn()?'Make a cover':'用首幅做封面';
        btn.setAttribute('aria-label',isEn()?'Make a cover with '+name:'用首幅做封面 · '+name);
        $('.ix-note').textContent=(isEn()?'60 cm per frame　/　':'每幅宽 60 cm　/　')+name;
      }else{
        btn.removeAttribute('aria-label');
        btn.querySelector('span').textContent=(I18n?I18n.t('craft.nextPrefix'):'下一件 · ')+displayNames[4];
        $('.ix-note').textContent=isEn()?'Each frame is 60 cm wide':'每幅宽 60 cm';
      }
    }
    factories.push(folio,root=>YuguangGallery(root,{kit,contact,on,signal,dialog,svg,initial:state.gallery,en:isEn(),onLead}));
    const instances=[];
    on(window,'keydown',e=>{
      if(e.key==='Escape'&&!e.target.closest?.('.ix-language')&&instances[active]?.esc?.())e.preventDefault();
    },{capture:true});
    const exhibit=$('#ix-exhibit');
    const notes=options.embedded?null:MotionSheet.bind(dialog,root,signal,kit,()=>instances[active]?.pause?.(),i=>{
      select(i);tabs[i].focus({preventScroll:true});
    });
    let settle=null;
    function select(i,write=true,lead=null){
      if(i===active)return;
      const old=active;
      const initialHeight=exhibit.getBoundingClientRect().height;
      settle?.cancel();
      active=i;
      const item=items[i];
      $('.ix-note').textContent=displayNotes[i];
      tabs.forEach((tab,k)=>tab.setAttribute('aria-label',displayNames[k]+(isEn()?', ':'，')+two(sequence.indexOf(k)+1)));
      const from=panels[old],into=panels[i];
      instances[old]?.hide?.();
      if(!instances[i])instances[i]=factories[i](into);
      if(from?.contains(document.activeElement))tabs[i].focus({preventScroll:true});
      // 出场层短暂留在原位，避免先清空版面。重新选中时直接接回当前透明度。
      // 打断切页时，两层都从当前画面继续，不把旧位移先清零。
      function live(el){
        const style=getComputedStyle(el);
        return {opacity:Number(style.opacity),translate:style.translate==='none'?'0px 0px':style.translate};
      }
      const oldPose=old>=0?live(into):null;
      const resume=old>=0&&!into.hidden&&into.getAnimations().length>0;
      if(old>=0){
        const outPose=live(from);
        from.getAnimations().forEach(a=>a.cancel());
        from.inert=true;from.classList.add('ix-out');
        const fading=kit.play(from,[outPose,{opacity:0,translate:outPose.translate}],lead?162:179,0,'cubic-bezier(.36,.16,.44,.9)');
        const hide=()=>{if(from.classList.contains('ix-out')){from.hidden=true;from.classList.remove('ix-out')}};
        if(fading)fading.addEventListener('finish',hide,{once:true});else hide();
      }
      into.getAnimations().forEach(a=>a.cancel());into.classList.remove('ix-out');into.inert=false;into.hidden=false;
      tabs.forEach((b,n)=>{
        const on = n===i;
        b.setAttribute('aria-selected',String(on));
        b.tabIndex=on?0:-1;
      });
      mark.to(sequence.indexOf(i),old<0);
      $('.ix-onward span').textContent=step(i)===sequence[0]?(I18n?I18n.t('craft.backToFirst'):'回到布展'):((I18n?I18n.t('craft.nextPrefix'):'下一件 · ')+displayNames[step(i)]);
      $('.ix-onward').removeAttribute('data-cover');
      $('.ix-onward').removeAttribute('aria-label');
      const carried=instances[i].show(lead);
      Daylight.paint(dialog,[.22,2.42,1.6,3,1.52,1.34][i]);
      if(carried){
        // 只让桌面淡入。相片本身在制册的同一个节点上从展墙直达书面。
        for(const face of all('.at-desk :is(.at-tools,.at-book,.at-layer,.at-print:not(.on-book) img,.at-print:not(.on-book) .at-paper)')){
          kit.play(face,[{opacity:0},{opacity:1}],274,36,'cubic-bezier(.36,.04,.24,1)');
        }
      }else if(old>=0){
        const dir=Math.sign(sequence.indexOf(i)-sequence.indexOf(old));
        const dist=Math.min(16,exhibit.clientWidth*.022);
        kit.play(into,[resume?oldPose:{opacity:0,translate:dir*dist+'px 0'},
          {opacity:1,translate:'0px 0'}],resume?212:306,0,'cubic-bezier(.26,.13,.19,1)');
      }
      const height=exhibit.offsetHeight;
      if(old>=0&&Math.abs(height-initialHeight)>1){
        settle=kit.play(exhibit,[{height:initialHeight+'px'},{height:height+'px'}],325,0,'cubic-bezier(.26,.06,.13,1)');
      }
      if(write)options.change(item.id);
    }
    tabs.forEach((b,i)=>{
      on(b,'click',()=>select(i));
      on(b,'keydown',e=>{
        const target={ArrowLeft:step(i,-1),ArrowRight:step(i),Home:sequence[0],End:sequence.at(-1)}[e.key];
        if(target!==undefined){e.preventDefault();tabs[target].focus({preventScroll:true});select(target)}
      });
    });
    on($('.ix-onward'),'click',()=>{
      const i=step(active);
      select(i,true,instances[active]?.firstPrint?.());tabs[i].focus({preventScroll:true});
      dialog.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
    });
    select(first,false);
    const visibility=new IntersectionObserver(([e])=>{if(!e.isIntersecting&&active===3)instances[3]?.pause?.()},{root:dialog});
    visibility.observe(exhibit);
    const clean=()=>{
      const {gallery,desk,slow}=clean.snapshot();
      session={gallery,desk,slow};
      visibility.disconnect();life.abort();kit.destroy();
    };
    // 作品页在跨组切换时暂停回放，保留已经确认的取景与时间。
    clean.pause=()=>instances[active]?.pause?.();
    clean.select=key=>{
      if(key==='craft-method'){notes?.visitSkill();return}
      select(indexOrFirst(key),false);
      dialog.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
    };
    if(options.anchor==='craft-method')requestAnimationFrame(()=>{if(!signal.aborted)notes?.visitSkill()});
    clean.snapshot=()=>Object.assign({},state,...instances.map(s=>s?.snapshot?.()),{
      key:items[active].id,slow
    });
    return clean;
  }
  return {mount};
})();
