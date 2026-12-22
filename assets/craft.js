/* 交互设计。五个成品共用主站的输入反馈、日照和产品资料。 */
window.YuguangCraft = (() => {
  const atlasName=YUGUANG_DATA.works[2].shortTitle;
  const items = [
    {id:'craft-button',name:'收藏',note:'雪线与湖岸　/　点选底片，收进选集'},
    {id:'craft-drag',name:'日照',note:'拍摄计划　/　天色和行程均为示意'},
    {id:'craft-space',name:'档案',note:'四件 AI 产品　/　点开或向上抽取'},
    {id:'craft-play',name:'回放',note:atlasName+' 图册　/　视频保持原速'}
  ];
  items.push({id:'craft',name:'制册'});
  const sequence=[4,0,1,2,3];
  const aliases={'craft-darkroom':1,'craft-physics':1,'craft-editing':0,'craft-notes':2,'craft-applied':2,'note-separation':2,'note-reliability':3};
  const indexOf=key=>aliases[key]??(items.findIndex(d=>d.id===key)+5)%5;
  const svg=(path,size=22)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const arrow=svg('<path d="M3 12h18m-7-7 7 7-7 7"/>');
  const two=n=>String(n).padStart(2,'0');
  function mount(dialog,root,press,openWork,options={}) {
    const life=new AbortController(),{signal}=life;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const on=(node,event,fn,opts)=>node.addEventListener(event,fn,{...opts,signal});
    const $=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s));
    const state=options.state||{};
    const first=indexOf(options.anchor||state.key);
    const I18n = window.PortfolioI18n;
    const isEn = () => I18n?.isEn?.() === true;
    const displayNames = isEn() ? ['Collect', 'Daylight', 'Files', 'Review', 'Folio'] : items.map(d => d.name);
    const displayNotes = isEn()
      ? ['Snowline & Shore / Select prints into folder', 'Photo Plan / Daylight & timing simulation', '4 AI Works / Pull out or click folder', atlasName + ' Film / Frame-accurate playback', 'Mountains & Lake / Open folio for plates']
      : [items[0].note, items[1].note, items[2].note, items[3].note, '山湖之间　/　点书看原片'];
    root.innerHTML=`<article class="ix motion-ui">
      <header class="ix-head"><div class="ix-title"><h1 id="heading">${I18n ? I18n.t('craft.title') : '交互设计'} <small>${I18n ? I18n.t('craft.sub') : '五件作品'}</small></h1>
        ${MotionSheet.link()}</div>
        <div class="ix-tabs" role="tablist" aria-label="${isEn() ? 'Five interactive craft studies' : '五件独立交互作品'}">${sequence.map((i,n)=>`<button role="tab" id="ix-tab-${i}" data-demo="${i}" aria-controls="ix-panel-${i}" aria-selected="false" tabindex="-1"><small>${two(n+1)}</small>${displayNames[i]}</button>`).join('')}<i aria-hidden="true"></i></div>
      </header>
      <p class="ix-intro">${I18n ? I18n.t('craft.intro') : ''}</p>
      <div id="ix-exhibit">
      <div class="at-page" id="ix-panel-4" role="tabpanel" aria-labelledby="ix-tab-4" hidden>
        <div class="at-desk"></div>

      </div>
      ${items.slice(0,4).map((d,idx)=>`<section class="studio-scene" id="ix-panel-${idx}" role="tabpanel" aria-labelledby="ix-tab-${idx}" aria-label="${displayNames[idx]}" hidden></section>`).join('')}
      </div><footer class="ix-footer">
        <div class="ix-steps">
        <button class="ix-slow" role="switch" aria-checked="false"><i></i><span>${I18n ? I18n.t('craft.slow') : '放慢动效'}</span></button>
        <span class="ix-note"></span>
        <button class="ix-onward"><span></span>${arrow}</button>
        </div>
        ${MotionSheet.sheet()}
      </footer>
    </article>`;
    const page=$('.ix'),kit=MotionKit.mount(page);
    const tabs=all('[data-demo]').sort((a,b)=>a.dataset.demo-b.dataset.demo),panels=all('.studio-scene');
    let active=-1,slow=!!state.slow;
    const slowControl=$('.ix-slow');
    const narrow=matchMedia('(max-width:800px)');
    function placeSwitch(){
      if(narrow.matches)$('.ix-title').after(slowControl);
      else $('.ix-steps').prepend(slowControl);
    }
    placeSwitch();
    on(narrow,'change',placeSwitch);
    function pace(){
      const useSlow=slow&&!reduced.matches;
      const rate=useSlow?2.5:1;
      page.style.setProperty('--ix-rate',rate);
      slowControl.setAttribute('aria-checked',useSlow);
      slowControl.disabled=reduced.matches;
      slowControl.querySelector('span').textContent=reduced.matches?(I18n?I18n.t('craft.reduced'):'已减少动效'):useSlow?(I18n?I18n.t('craft.slowOn'):'慢放 0.4×'):(I18n?I18n.t('craft.slow'):'放慢动效');
      kit.setPace(rate);
      press.setPace(rate/.75);
    }
    on(slowControl,'click',()=>{slow=!slow;pace()});
    on(reduced,'change',pace);
    pace();
    for(const b of all('button'))(b.closest('.time-choice')?kit:press).touch(b);

    const studio=$('.at-page');
    const desk=PrintDesk({desk:$('.at-desk'),dialog,kit,press,on,svg,arrow,signal,initial:state.desk});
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
    const factories=StudioScenes({kit,press,on,signal,dialog,openWork,svg,arrow,two,state});
    const instances=[];
    on(window,'keydown',e=>{
      if(e.key==='Escape'&&!e.target.closest?.('.ix-language')&&instances[active]?.esc?.())e.preventDefault();
    },{capture:true});
    const exhibit=$('#ix-exhibit');
    MotionSheet.bind(dialog,root,signal,()=>instances[active]?.pause?.());
    let settle=null;
    function select(i,write=true){
      if(i===active)return;
      const old=active;
      const initialHeight=exhibit.getBoundingClientRect().height;
      settle?.cancel();
      active=i;
      const item=items[i];
      $('.ix-note').textContent=displayNotes[i];
      tabs.forEach((tab,k)=>tab.setAttribute('aria-label',displayNames[k]+'，'+two(sequence.indexOf(k)+1)));
      const from=old===4?studio:panels[old],into=i===4?studio:panels[i];
      if(old===4)desk.show(false);
      else instances[old]?.hide?.();
      if(i!==4&&!instances[i])instances[i]=factories[i](into);
      // 出场层短暂留在原位，避免先清空版面。重新选中时直接接回当前透明度。
      const oldOpacity=old>=0?+getComputedStyle(into).opacity:1;
      const resume=old>=0&&!into.hidden&&into.getAnimations().length>0;
      if(old>=0){
        const outOpacity=+getComputedStyle(from).opacity;
        from.getAnimations().forEach(a=>a.cancel());
        from.inert=true;from.classList.add('ix-out');
        const fading=kit.play(from,[{opacity:outOpacity},{opacity:0}],255);
        const hide=()=>{if(from.classList.contains('ix-out')){from.hidden=true;from.classList.remove('ix-out')}};
        if(fading)fading.addEventListener('finish',hide,{once:true});else hide();
      }
      into.getAnimations().forEach(a=>a.cancel());into.classList.remove('ix-out');into.inert=false;into.hidden=false;
      if(i===4)desk.show(true);else instances[i].show();
      tabs.forEach((b,n)=>{
        const on = n===i;
        b.setAttribute('aria-selected',String(on));
        b.tabIndex=on?0:-1;
      });
      $('.ix-tabs i').style.transform='translateX('+sequence.indexOf(i)*100+'%)';
      $('.ix-onward span').textContent=i===3?(I18n?I18n.t('craft.backToFirst'):'回到制册'):((I18n?I18n.t('craft.nextPrefix'):'下一件 · ')+displayNames[(i+1)%5]);
      Daylight.paint(dialog,[.22,2.42,1.6,3,1.52][i]);
      if(old>=0)kit.play(into,[{opacity:resume?oldOpacity:0},{opacity:1}],450,0,'cubic-bezier(.3,.1,.18,1)');
      const height=exhibit.offsetHeight;
      if(old>=0&&Math.abs(height-initialHeight)>1){
        settle=kit.play(exhibit,[{height:initialHeight+'px'},{height:height+'px'}],490,0,'cubic-bezier(.26,.06,.13,1)');
      }
      if(write)options.change(item.id);
    }
    tabs.forEach((b,i)=>{
      on(b,'click',()=>select(i));
      on(b,'keydown',e=>{
        const target={ArrowLeft:(i+4)%5,ArrowRight:(i+1)%5,Home:4,End:3}[e.key];
        if(target!==undefined){e.preventDefault();tabs[target].focus({preventScroll:true});select(target)}
      });
    });
    on($('.ix-onward'),'click',()=>{
      const i=(active+1)%5;
      select(i);tabs[i].focus({preventScroll:true});
      dialog.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
    });
    select(first,false);
    const visibility=new IntersectionObserver(([e])=>{if(!e.isIntersecting&&active===3)instances[3]?.pause?.()},{root:dialog});
    visibility.observe(exhibit);
    const clean=()=>{visibility.disconnect();life.abort();kit.destroy()};
    clean.select=key=>select(indexOf(key),false);
    clean.snapshot=()=>Object.assign({},state,...instances.map(s=>s?.snapshot?.()),{
      key:items[active].id,slow,desk:desk.snapshot()
    });
    return clean;
  }
  return {mount};
})();
