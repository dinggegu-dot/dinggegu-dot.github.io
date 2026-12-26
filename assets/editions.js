window.MotionSheet=(()=>{
  const isEn=()=>window.PortfolioI18n?.isEn?.()===true;
  const down='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5l14 14M6 19h13V6"/></svg>';
  const arrow='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 12h18m-7-7 7 7-7 7"/></svg>';
  const sheets='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="8" width="12" height="13" rx="1"/><path d="M15 5V3H3v13h2"/></svg>';
  function link(){
    const label=window.PortfolioI18n?.t?.('craft.skillCta')||'设计手记与 Skill';
    return `<button class="ix-skill-link" data-feel="item" data-intent="expand" aria-controls="ix-language"><span data-press-face>${label}</span><i data-cue>${down}</i></button>`;
  }
  function sheet(){
    const en=isEn();
    const example=(i,label,body)=>`<button class="ix-compare" data-compare="${i}" data-feel="item" data-intent="open">
      <span data-press-face>${label}</span><span>${body}</span><i data-cue>${arrow}</i></button>`;
    return `<section class="ix-language" id="ix-language" data-edition="motion" aria-labelledby="ix-skill-name">
      <div class="ix-press" aria-hidden="true"><div><small>DINGGE GU</small>
        <span>${en?'In Motion':'余光手记'}</span>
        <img loading="lazy" src="${YUGUANG_DATA.thumbSrc(3192)}" width="600" height="400" alt="">
        <small>UI / UX　01</small>
      </div></div>
      <div class="ix-edition">
        <div class="ix-byline"><small>${en?'DINGGE GU　/　DESIGN NOTES':'顾丁阁　/　交互设计手记'}</small>
          <h2 id="ix-skill-name" tabindex="-1">${en?'One print, three gestures':'同一张相片，三种去向'}</h2></div>
        <p>${en?'I start with what should change and what should stay still. Try the same ridge at sunset in each study.':
          '在这三处试试《雪脊最后一束光》。看相片去了哪里，也看看它原来的位置。'}</p>
        <div class="ix-comparisons">
          ${example(5,en?'Hang':'布展',en?'The negative stays. Its print takes space on the wall.':'底片还在，墙上多了一幅，展宽跟着变。')}
          ${example(4,en?'Bind':'制册',en?'The new cover trades places with the old one.':'新封面落到书上，原来的那张回到手边。')}
          ${example(0,en?'Collect':'收藏',en?'The print leaves the sheet and slips into the folder.':'相片滑进纸袋，底片页上空出一个位置。')}
        </div>
        <p>${en?'The controls respond on contact. Motion plays at 0.75× so you can follow the print and change your mind along the way. My UI design skill brings these decisions into the first draft.':
          '手一按，相片就动。路程越长，我给眼睛留的时间也越多。这里的动作默认以 0.75× 播放，途中随时可以改主意。我把这些取舍写进了下面的设计 Skill，供 AI 做第一稿时使用。'}</p>
        <div class="ix-use">
          <button class="ix-copy" data-feel="item">${sheets}<span data-press-face>${en?'Copy skill':'复制设计 Skill'}</span></button>
          <button class="ix-read" data-feel="item" aria-expanded="false" aria-controls="ix-source"><span data-press-face>${en?'Read skill':'阅读全文'}</span></button>
          <a id="ix-package" data-feel="line" href="skill/ui-ux-standard.zip?v=wall-1" download="ui-ux-standard.zip" aria-label="${en?'Download UI design skill and components, ZIP':'下载 UI 设计 Skill 与组件，ZIP'}">${en?'Download ZIP ↓':'下载完整包 ↓'}</a>
        </div>
        <div class="ix-message" role="status"></div>
      </div>
      <div class="ix-source-frame" hidden><textarea hidden readonly spellcheck="false" id="ix-source" aria-label="${en?'UI design skill in Chinese':'UI 设计 Skill 完整 Markdown'}"></textarea></div>
      <div class="ix-end">
        <a class="ix-legacy" data-feel="line" href="skill/dingge-motion.zip?v=100x-01" download="dingge-motion.zip">${en?'Original motion skill ↓':'旧版动效包 ↓'}</a>
        <button class="ix-return" data-feel="item">${arrow} <span data-press-face>${en?'Back to studies':'回到作品'}</span></button>
      </div>
    </section>`;
  }
  function bind(dialog,root,signal,kit,pause,visit){
    const en=isEn();
    const $=s=>root.querySelector(s);
    const on=(e,type,fn)=>e.addEventListener(type,fn,{signal});
    const linkEl=$('.ix-skill-link'),section=$('.ix-language'),copy=$('.ix-copy'),read=$('.ix-read'),source=$('#ix-source'),status=$('.ix-message');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const behavior=()=>reduced.matches?'instant':'smooth';
    let origin=null,writing=false;
    function visitSkill(){
      origin=dialog.scrollTop;
      pause?.();
      const bar=dialog.querySelector('.bar').offsetHeight;
      const top=section.getBoundingClientRect().top;
      dialog.scrollTo({top:origin+top-bar-14,behavior:behavior()});
      $('#ix-skill-name').focus({preventScroll:true});
    }
    function back(){
      linkEl.focus({preventScroll:true});
      dialog.scrollTo({top:origin??0,behavior:behavior()});origin=null;
    }
    on(linkEl,'click',visitSkill);on($('.ix-return'),'click',back);
    for(const link of root.querySelectorAll('[data-compare]')){
      on(link,'click',()=>{
        origin=null;
        visit(Number(link.dataset.compare));
        dialog.scrollTo({top:0,behavior:behavior()});
      });
    }
    const panel=$('.ix-source-frame');
    let fold;
    const expanded=()=>read.getAttribute('aria-expanded')==='true';
    function reveal(open,snap=false){
      const height=panel.getBoundingClientRect().height;
      const opacity=panel.hidden?0:Number(getComputedStyle(panel).opacity);
      fold?.cancel();
      panel.hidden=source.hidden=false;
      panel.inert=!open;
      read.setAttribute('aria-expanded',open);
      read.querySelector('span').textContent=open?(en?'Collapse':'收起全文'):(en?'Read skill':'阅读全文');
      if(open&&!height)source.scrollTop=0;
      const end=()=>{
        panel.hidden=source.hidden=!open;
        if(open&&!snap&&panel.getBoundingClientRect().bottom>dialog.clientHeight)
          panel.scrollIntoView({block:'nearest',behavior:behavior()});
      };
      if(snap){end();return}
      const to=open?panel.getBoundingClientRect().height:0;
      fold=kit.play(panel,[{height:height+'px',opacity},{height:to+'px',opacity:open?1:0}],
        open?242:184,0,'cubic-bezier(.28,.17,.22,1)',end);
    }
    on(read,'click',()=>reveal(!expanded()));
    on(section,'keydown',e=>{
      if(e.key!=='Escape')return;
      e.preventDefault();e.stopPropagation();
      if(expanded()){reveal(false);read.focus()}else back();
    });
    async function load(){
      try{
        const res=await fetch('skill/ui-ux-standard/SKILL.md?v=wall-1',{signal});
        const body=(await res.text()).replace(/\r\n/g,'\n');
        if(signal.aborted)return false;
        if(!res.ok||!body.startsWith('---\nname: ui-ux-standard\n')||!body.includes('\n## '))throw Error();
        source.value=body;read.disabled=false;
        return true;
      }catch{
        if(!signal.aborted)status.textContent=en?'Could not load full text — click Copy to retry.':'全文暂时没有载入，请点复制重试。';
        return false;
      }
    }
    read.disabled=true;
    let loading=load();
    on(copy,'click',async()=>{
      if(writing)return;
      writing=true;
      status.textContent='';section.classList.remove('copied');
      const label=copy.querySelector('span');label.textContent=en?'Copying…':'复制中…';copy.setAttribute('aria-busy','true');
      try{
        if(!source.value&&!(await loading)&&!(await (loading=load())))return;
        if(signal.aborted)return;
        await navigator.clipboard.writeText(source.value);
        if(signal.aborted)return;
        section.classList.add('copied');
        status.textContent=en?'Skill text copied. The ZIP includes components.':'已复制设计说明。组件和示例在完整包里。';
      }catch{
        if(signal.aborted)return;
        status.textContent=en?'Clipboard unavailable — full text selected below; press ⌘C / Ctrl+C.':'未能写入剪贴板。全文已选中，请按 ⌘C 或 Ctrl+C，手机上长按复制。';
        reveal(true,true);source.focus({preventScroll:true});source.select();
        source.scrollIntoView({block:'nearest'});
      }finally{
        writing=false;copy.removeAttribute('aria-busy');
        label.textContent=section.classList.contains('copied')?(en?'Copied':'已复制'):(en?'Copy skill':'复制设计 Skill');
      }
    });
    return {visitSkill};
  }
  return {link,sheet,bind};
})();
