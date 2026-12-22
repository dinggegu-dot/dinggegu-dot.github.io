window.MotionSheet=(()=>{
  const isEn=()=>window.PortfolioI18n?.isEn?.()===true;
  const down='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 5l14 14M6 19h13V6"/></svg>';
  const arrow='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 12h18m-7-7 7 7-7 7"/></svg>';
  const sheets='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="8" width="12" height="13" rx="1"/><path d="M15 5V3H3v13h2"/></svg>';
  const study=`<svg class="ix-trace" width="180" height="104" viewBox="0 0 180 104" fill="none" aria-hidden="true">
    <path stroke="currentColor" opacity=".38" stroke-dasharray="2 4" d="M6 88H174M6 16H174"/>
    <path stroke="currentColor" stroke-width="1.8" d="M6 88C62 88 50 16 174 16"/>
    <g fill="var(--red)">${[0,.12,.24,.36,.48,.6,.72,.84,1].map(t=>{
      const s=1-t,x=6*s*s*s+186*s*s*t+150*s*t*t+174*t*t*t,y=88*s*s*s+264*s*s*t+48*s*t*t+16*t*t*t;
      return '<circle cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" r="'+(t===1?5:3)+'"/>';
    }).join('')}</g></svg>`;
  function link(){
    const label = window.PortfolioI18n?.t?.('craft.skillCta') || '获取动效 Skill';
    return `<button class="ix-skill-link" aria-controls="ix-language">${label} ${down}</button>`;
  }
  function sheet(){
    const en=isEn();
    return `<section class="ix-language" id="ix-language" data-edition="motion" aria-labelledby="ix-skill-name">
      <div class="ix-press" aria-hidden="true"><div><small>DINGGE GU</small><span>${en?'Fluid Motion':'连续动效'}</span>${study}<small>MOTION　01</small></div></div>
      <div class="ix-edition"><div class="ix-byline"><small>${en?'DINGGE GU / MOTION SKILL':'顾丁阁　/　动效 Skill'}</small>
        <h2 id="ix-skill-name" tabindex="-1">${en?'Continuous Motion Skill':'连续动效'}</h2></div>
        <p>${en
          ?'This portable Skill teaches coding agents to model UI motion after physical inertia and damping — responding immediately on pointer contact and settling naturally without synthetic snap.'
          :'这份 Skill 指导 AI 借鉴真实物体的运动规律来设计交互。惯性让物体保持原有的速度和方向，阻力让它逐渐慢下来。AI 据此调整运动曲线，控制每个动作如何加速、何时减速，让界面在操作发生时立即回应，接近目标时自然停稳。'}</p>
        <p>${en
          ?'Fluidity also depends on interruptible state continuity: when a new action interrupts an in-flight transition, the element inherits its live position and velocity rather than flashing or resetting.'
          :'流畅感也来自状态之间的连续性。即使上一段动画还在进行，界面也能立即响应下一次操作，沿用此刻的位置和速度，平滑转向新的目标。AI 会逐帧检查动作之间的衔接，帮你找出并修复按钮反馈迟缓、页面转场跳动和状态切换时的闪烁。'}</p>
        <div class="ix-use">
          <button class="ix-copy">${sheets}<span>${en?'Copy Motion Skill':'复制动效 Skill'}</span></button>
          <button class="ix-read" aria-expanded="false" aria-controls="ix-source ix-package">${en?'Read Full Text':'阅读全文'}</button>
        </div>
        <div class="ix-message" role="status"></div>
      </div>
      <textarea hidden readonly spellcheck="false" id="ix-source" aria-label="${en?'Full Motion Skill Markdown':'动效 Skill 完整 Markdown'}"></textarea>
      <div class="ix-end">
        <a hidden id="ix-package" href="skill/dingge-motion.zip?v=100x-01" download="dingge-motion.zip" aria-label="${en?'Download Motion Skill ZIP':'下载动效 Skill 完整包，ZIP'}">${en?'Download Skill ZIP ↓':'下载动效包 ↓'}</a>
        <button class="ix-return">${arrow} ${en?'Back to Studies':'回到作品'}</button>
      </div>
    </section>`;
  }
  function bind(dialog,root,signal,pause){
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
      const fits=copy.getBoundingClientRect().bottom-top<=dialog.clientHeight-bar-22;
      dialog.scrollTo({top:origin+top-bar-14,behavior:behavior()});
      (fits?copy:$('#ix-skill-name')).focus({preventScroll:true});
    }
    function back(){
      linkEl.focus({preventScroll:true});
      dialog.scrollTo({top:origin??0,behavior:behavior()});origin=null;
    }
    on(linkEl,'click',visitSkill);on($('.ix-return'),'click',back);
    function reveal(open){
      source.hidden=!open;$('#ix-package').hidden=!open;read.setAttribute('aria-expanded',open);
      read.textContent=open?(en?'Collapse Text':'收起全文'):(en?'Read Full Text':'阅读全文');
      if(open)source.scrollTop=0;
    }
    on(read,'click',()=>{reveal(source.hidden);if(!source.hidden)source.scrollIntoView({block:'nearest',behavior:behavior()})});
    on(section,'keydown',e=>{
      if(e.key!=='Escape')return;
      e.preventDefault();e.stopPropagation();
      if(!source.hidden){reveal(false);read.focus()}else back();
    });
    async function load(){
      try{
        const res=await fetch('skill/dingge-motion/SKILL.md?v=100x-01',{signal});
        const body=(await res.text()).replace(/\r\n/g,'\n');
        if(signal.aborted)return false;
        if(!res.ok||!body.startsWith('---\nname: dingge-motion\n')||!body.includes('\n## '))throw Error();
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
        status.textContent=en?'Copied Motion Skill — paste straight into your AI prompt.':'已复制动效 Skill，可粘贴到 AI 对话中。';
      }catch{
        if(signal.aborted)return;
        status.textContent=en?'Clipboard unavailable — full text selected below; press ⌘C / Ctrl+C.':'未能写入剪贴板。全文已选中，请按 ⌘C 或 Ctrl+C，手机上长按复制。';
        reveal(true);source.focus({preventScroll:true});source.select();
        source.scrollIntoView({block:'nearest'});
      }finally{
        writing=false;copy.removeAttribute('aria-busy');
        label.textContent=section.classList.contains('copied')?(en?'Copied':'已复制'):(en?'Copy Motion Skill':'复制动效 Skill');
      }
    });
  }
  return {link,sheet,bind};
})();
