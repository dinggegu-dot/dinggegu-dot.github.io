// 五卷皮套。开合前后共用底袋、缝线和扣座，只有上盖绕背面折线转动。
window.filmPouch=function(){
 const gradient=(id,colors,axis='x2="0" y2="1"')=>`<linearGradient id="${id}" ${axis}>
   ${colors.map(([t,c])=>`<stop offset="${t}%" stop-color="${c}"/>`).join('')}</linearGradient>`;
 const thread=(path,color='#bc9169',size=1.5)=>`
   <path d="${path}" stroke="#1b0d09" stroke-width="${size+1.1}" opacity=".78"/>
   <path d="${path}" stroke="${color}" stroke-width="${size}" stroke-dasharray="5.4 4" stroke-linecap="round" opacity=".88"/>`;
 const snap=`<circle r="16.5" cy="2" fill="#110c08" opacity=".7"/><circle r="15.5" fill="url(#metal)"/>
   <circle r="13.9" fill="#705033"/><circle r="13.1" fill="url(#dome)"/>
   <path d="M-10 -6Q-6 -13 3 -11" stroke="#fff3c9" stroke-width="1.3" opacity=".83"/>
   <path d="M-9 8Q0 15 9 8" stroke="#ffe0a8" stroke-width=".9" opacity=".8"/>`;
 const flap='M8 58 Q9 11 44 11 Q281 14 554 11 Q590 9 592 58 L594 119 Q594 144 570 150 Q448 180 331 192 Q301 196 270 192 Q138 178 29 150 Q6 145 6 119Z';
 const strap='M268 103 A32 32 0 0 1 332 103 L332 217 Q332 253 300 253 Q268 253 268 217Z';
 const front='M17 129 Q17 124 26 124 Q300 132 574 124 Q583 124 583 129 L580 203 Q579 255 535 255 Q300 260 65 255 Q21 255 20 203Z';
 const back='M20 200 Q11 128 15 56 Q17 30 47 28 Q307 4 553 28 Q583 31 585 56 Q589 126 580 200Z';
 return `<div class="pouch" aria-hidden="true">
   <span class="case-area"></span>
   <svg class="lining" viewBox="0 0 600 264">
    <defs>
    ${gradient('calf',[[0,'#160f0c'],[2,'#40241c'],[6,'#663d2a'],[14,'#48281c'],[34,'#432319'],[69,'#341911'],[88,'#402017'],[96,'#301911'],[100,'#160b09']],'')}
    ${gradient('nap',[[0,'#27150e'],[6,'#75462f'],[17,'#68412b'],[39,'#432618'],[67,'#1a0f09']])}
    ${gradient('fold',[[0,'#090505bd'],[3,'#daac8866'],[6,'#4c271a44'],[13,'#ffffff10'],[24,'#ffdfc330'],[40,'#dba38408'],[77,'#1d0c070a'],[96,'#0c060480'],[100,'#070302b5']])}
    ${gradient('edge',[[0,'#362219'],[2,'#98603e'],[5,'#381809'],[12,'#683d2d'],[30,'#422518'],[75,'#2c150e'],[100,'#140c0a']])}
    ${gradient('round',[[0,'#11090899'],[7,'#ffebd65e'],[18,'#ffd2b626'],[52,'#9e48240b'],[74,'#2b100833'],[91,'#11070477'],[96,'#ffe1bb19'],[100,'#140603']])}
    ${gradient('metal',[[0,'#503116'],[14,'#efd599'],[20,'#fff7c7'],[30,'#a37c46'],[61,'#493419'],[80,'#e6c58c'],[92,'#fff4ba'],[100,'#92683a']],'x2=".42" y2="1"')}
    <radialGradient id="dome" cx=".34" cy=".2" r=".82"><stop stop-color="#fff5cc"/><stop offset=".23" stop-color="#dbba7b"/><stop offset=".55" stop-color="#ae793e"/><stop offset=".84" stop-color="#694322"/><stop offset="1" stop-color="#d8a969"/></radialGradient>
    <filter id="hideGrain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".51 .68" numOctaves="3" seed="53" result="pores"/>
      <feDiffuseLighting in="pores" surfaceScale="3.7" diffuseConstant="1.3" lighting-color="#fff2d9"><feDistantLight azimuth="235" elevation="40"/></feDiffuseLighting>
      <feComposite in2="SourceGraphic" operator="in"/>
    </filter>
    </defs>
    <g fill="none">
     <path d="${back}" fill="url(#nap)" stroke="#210e08" stroke-width="5"/>
     <path d="${back}" fill="#fff" filter="url(#hideGrain)" opacity=".13"/>
     ${thread('M23 157L25 61Q25 39 51 37Q300 13 549 37Q575 39 575 61L577 157')}
     ${Array.from({length:5},(_,i)=>`<g transform="translate(${84+i*108} 123)"><ellipse rx="54" ry="18" fill="#120a08" stroke="#956447" stroke-width="3"/><ellipse rx="51" ry="16" stroke="#382016" stroke-width="3"/></g>`).join('')}
    </g>
   </svg>
   <svg class="pocket" viewBox="0 0 600 264" fill="none">
    <path d="${front}" fill="url(#calf)" stroke="#170b08" stroke-width="6"/>
    <path d="${front}" fill="url(#round)" stroke="#8b6144" stroke-width="1.5"/>
    <path d="${front}" fill="white" filter="url(#hideGrain)" opacity=".068"/>
    ${thread('M29 137Q300 144 571 137L568 205Q567 244 530 244Q300 249 70 244Q33 244 32 205Z')}
    <g transform="translate(300 203) scale(.88)">${snap}<circle r="9.6" fill="#21170e"/><circle r="6.6" fill="url(#dome)"/></g>
   </svg>
   <svg class="flap" viewBox="0 0 600 264" fill="none">
    <path d="${flap}" transform="translate(0 7)" fill="#100906" opacity=".85"/>
    <path d="${flap}" fill="url(#calf)" stroke="#24130e" stroke-width="3"/>
    <path d="${flap}" fill="url(#fold)" stroke="#a46e4d" stroke-width="1.2"/>
    <path d="${flap}" fill="white" filter="url(#hideGrain)" opacity=".075"/>
    ${thread('M22 34Q16 45 17 85L17 120 Q17 135 35 140Q142 167 274 181 Q300 184 326 181 Q453 167 565 140 Q583 135 583 120L583 85Q584 45 578 34')}
    <path d="${strap}" transform="translate(2 4)" fill="#180c09" stroke="#190d0a" stroke-width="5" opacity=".65"/>
    <path d="${strap}" fill="url(#edge)" stroke="#170b06" stroke-width="3"/>
    <path d="${strap}" fill="#fff" filter="url(#hideGrain)" opacity=".068"/>
    ${thread('M276 104A24 24 0 0 1 324 104L324 217Q324 244 300 244Q276 244 276 217Z','#b58b66',1.3)}
    <g transform="translate(300 107) scale(.76)">${snap}</g><g transform="translate(300 207)">${snap}</g>
   </svg>
 </div>`;
};
