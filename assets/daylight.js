/* 一天的自然光。唯一输入是浏览位置。室内纸面、暗部和片边用同一束光的不同曝光。 */
window.Daylight = (() => {
  // 依次为晨雾、日光、斜阳、蓝调、回到清晨。各列对应暗部、漫射光、反光与高光。
  const hours = [
    [19,31,38, 95,147,161, 204,156,127, 229,234,233, 116],
    [24,34,29, 126,152,131, 201,171,99, 235,235,215, 138],
    [39,26,29, 185,122,103, 230,154,108, 246,219,199, 121],
    [21,24,39, 97,116,169, 178,130,163, 214,219,239, 95]
  ];
  const blend = (a,b,t) => a.map((v,i)=>v+(b[i]-v)*t);
  const color = a => 'rgb('+a.map(Math.round).join(' ')+')';
  function light(phase) {
    const x=((phase%4)+4)%4,i=Math.floor(x),t=x-i;
    return blend(hours[i],hours[(i+1)%4],t*t*(3-2*t));
  }
  function paint(el,phase) {
    const curve=light(phase);
    const shade=curve.slice(0,3),sky=curve.slice(3,6),sun=curve.slice(6,9),white=curve.slice(9,12);
    const paper=[248,246,239],ink=blend([25,36,39],shade,.42);
    const tokens={
      passing:blend(paper,light(phase+1).slice(3,6),.32),
      air:blend(paper,sky,.24), center:blend(paper,white,.36), edge:blend(paper,sky,.13),
      reflection:blend(paper,sun,.29), card:blend(paper,white,.17),mat:blend(paper,sky,.1),
      ink, muted:blend(ink,white,.24), accent:blend([129,43,31],sun,.09),
      'cover-glint':blend([255,249,236],sun,.21),
      night:shade, mist:blend(shade,sky,.51), halo:blend(shade,sun,.52)
    };
    for(const [k,v] of Object.entries(tokens))el.style.setProperty('--scene-'+k,color(v));
    el.style.setProperty('--scene-rule','rgba('+ink.map(Math.round).join(',')+',.16)');
    el.style.setProperty('--scene-rule-strong','rgba('+ink.map(Math.round).join(',')+',.31)');
  }
  return {light,paint};
})();
