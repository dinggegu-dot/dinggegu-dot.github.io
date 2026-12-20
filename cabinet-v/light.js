/* 相纸与暗房只共享色样。取色结束时丢弃全部像素和位置，背景没有原图纹理。 */
window.photoLight=(()=>{
 const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 const color=a=>'rgb('+a.map(Math.round).join(' ')+')';
 const luma=([r,g,b])=>.24*r+.63*g+.13*b;
 // 四组色样后保留全片平均明度，未取到样时从暗处起光。
 const stock=[35,37,38, 117,127,131, 194,177,148, 239,238,230, 42];
 const cache=new WeakMap();
 function sample(img){
   const canvas=document.createElement('canvas');canvas.width=canvas.height=48;
   const c=canvas.getContext('2d',{willReadFrequently:true});
   c.imageSmoothingQuality='high';c.drawImage(img,0,0,48,48);
   const px=c.getImageData(0,0,48,48).data;
   const bins=Array.from({length:24},()=>[0,0,0,0]);
   const sparks=bins.map(()=>[0,0,0,0]);
   const low=[0,0,0,0],high=[0,0,0,0],mean=[0,0,0,0];
   function unit(bin){return bin.slice(0,3).map(x=>x/(bin[3]||1))}
   function add(b,r,g,bl,w){b[0]+=r*w;b[1]+=g*w;b[2]+=bl*w;b[3]+=w}
   for(let i=0;i<px.length;i+=4){
     const r=px[i],g=px[i+1],b=px[i+2],lum=(.24*r+.63*g+.13*b)/255;
     const delta=Math.max(r,g,b)-Math.min(r,g,b);
     add(mean,r,g,b,1);
     add(low,r,g,b,(1-lum)**3);add(high,r,g,b,lum**4);
     if(delta<9||lum<.035||lum>.975)continue;
     const h=(Math.atan2(1.732*(g-b),2*r-g-b)*12/Math.PI+24)%24;
     const w=delta**1.6*Math.sqrt(lum*(1-lum));
     const j=Math.floor(h);
     // 一小簇显眼的红漆、金莲或晚霞可以留下暖光，孤立噪点不足以点亮底片。
     if(delta>56)add(sparks[Math.round(h)%24],r,g,b,Math.pow((delta-56)/70,2));
     add(bins[j],r,g,b,w*(1-h+j));add(bins[(j+1)%24],r,g,b,w*(h-j));
   }
   const avg=unit(mean),white=unit(high),shadow=unit(low);
   const clusters=bins.map((bin,i)=>bin.map((v,k)=>v+.64*(bins[(i+23)%24][k]+bins[(i+1)%24][k])));
   const strongest=a=>a.indexOf(Math.max(...a));
   const a=strongest(clusters.map(b=>b[3]));
   const b=strongest(clusters.map((bin,i)=>{
     const distance=Math.min(Math.abs(a-i),24-Math.abs(a-i));
     return bin[3]**.56*clamp((distance-2)/5);
   }));
   const first=clusters[a],second=clusters[b];
   const chroma=clamp(first[3]/90000);
   const key=mix(avg,unit(first),chroma*.91);
   const dist=Math.min(Math.abs(a-b),24-Math.abs(a-b));
   let glint=mix(white,unit(second),clamp(second[3]/16500)*clamp((dist-2)/2));
   const hits=sparks.map((bin,i)=>{
     const diff=Math.min(Math.abs(i-a),24-Math.abs(i-a));
     return bin[3]*clamp((diff-1)/3);
   });
   const accent=strongest(hits);
   glint=mix(glint,unit(sparks[accent]),clamp((hits[accent]-2)/9)*.84);
   // 让夜景、雪地和黑白片各自保留亮度。小面积的暖色只照亮片边一侧。
   const tone=(v,lum,sat)=>v.map(x=>clamp(lum+sat*(x-luma(v)),5,248));
   const exposure=clamp(luma(avg)/190);
   const ink=tone(mix(shadow,key,.34),14+exposure*14,.46);
   const body=tone(key,95+exposure*42,1.37);
   const vivid=Math.max(...glint)-Math.min(...glint);
   const spot=tone(glint,119+exposure*44,1.53-.44*clamp((vivid-84)/86));
   const clear=tone(mix(white,avg,.25),215+exposure*18,.52);
   return [...ink,...body,...spot,...clear,.2126*avg[0]+.7152*avg[1]+.0722*avg[2]];
 }
 function palette(frame){
   // 主站按卷内位置配光。独立展览保留原有的照片取样方式。
   const host=window.frameElement?.filmHost;
   if(host)return Promise.resolve(host.light(frame?.phase ?? .35));
   if(!frame)return Promise.resolve(stock);
   if(!cache.has(frame)){
     const request=new Promise(resolve=>{
       const img=new Image();
       img.onload=()=>{try{resolve(sample(img))}catch{resolve(stock)}};
       img.onerror=()=>{
         if(img.src===frame.thumb&&frame.src!==frame.thumb){img.src=frame.src;return}
         cache.delete(frame);resolve(null);
       };
       img.src=frame.thumb;
     });
     cache.set(frame,request);
   }
   return cache.get(frame);
 }
 // 纸面保留阅读所需的反差，主色和高光分别进入纸张和边角。
 const jobs=new WeakMap();
 function paper(el,frame){
   const token={};jobs.set(el,token);
   palette(frame).then(p=>{
     if(jobs.get(el)!==token||!el.isConnected)return;
     p=p||stock;
     const paper=[248,246,238];
     el.style.setProperty('--wash',color(mix(paper,p.slice(3,6),.33)));
     el.style.setProperty('--glint',color(mix(paper,p.slice(6,9),.42)));
     el.style.setProperty('--ivory',color(mix(paper,p.slice(9,12),.49)));
   });
 }
 // 固定在感光面上的细粒。仅生成一次，不随移动重抽噪声。
 let silver;
 function grain(){
   if(silver)return silver;
   const tile=document.createElement('canvas');tile.width=tile.height=384;
   const ctx=tile.getContext('2d'),im=ctx.createImageData(384,384);
   let seed=2749;
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   for(let i=0;i<im.data.length;i+=4){
     const grey=128+86*(rand()+rand()+rand()-1.5);
     im.data[i]=im.data[i+1]=im.data[i+2]=grey;im.data[i+3]=255;
   }
   ctx.putImageData(im,0,0);
   return silver='url("'+tile.toDataURL('image/png')+'")';
 }
 function projector(host,frames,start,stripWillDraw=()=>false){
   const canvas=document.createElement('canvas');canvas.className='emulsion';canvas.setAttribute('aria-hidden','true');
   host.prepend(canvas);
   host.style.setProperty('--silver',grain());
   const c=canvas.getContext('2d',{alpha:false}),wrap=k=>(k%frames.length+frames.length)%frames.length;
   const loaded=new Map(),pending=new Set(),arrivals=new Map(),motion=matchMedia('(prefers-reduced-motion: reduce)');
   const smooth=u=>(u=clamp(u),u*u*(3-2*u));
   const spread=v=>1/(1+v*v);
   const rgb=new Float32Array(3);
   // 预计算固定的纤维明暗与边缘衰减。入射位置由画格提供，和照片的构图无关。
   let w,h,pixels,out,fibre,falloff,columns;
   let history,spreading=false,spreadTime=0;
   function size(width,height){
     const step=Math.max(3,Math.sqrt(width*height/50000));
     w=canvas.width=Math.ceil(width/step);h=canvas.height=Math.ceil(height/step);
     pixels=c.createImageData(w,h);out=pixels.data;
     history=new Float32Array(out.length);spreading=false;
     fibre=new Float32Array(w*h);falloff=new Float32Array(w*h);columns=new Float32Array(w*10);
     for(let j=0,i=0;j<h;j++)for(let k=0;k<w;k++,i++){
       const x=(k+.5)/w,y=(j+.5)/h;
       const a=Math.sin(18*x+11*y)+.55*Math.sin(37*x-21*y+1.3)+.36*Math.sin(71*x+44*y);
       fibre[i]=1+.044*a+.021*Math.sin(125*y+43*x+2*a);
       falloff[i]=(.99-.49*(2*x-1)**4)*(.99-.80*(2*y-1)**4);
       out[i*4+3]=255;
     }
   }
   let geo,position=start,current=stock.slice(),target=stock,velocity=new Float32Array(stock.length);
   let live=true,initial=true,request=0,stamp=0,lastDraw=-Infinity;
   // 拉片开始时记下上一帧的色差。换向沿用尚未散尽的颜色，亮度始终取本帧。
   function beginSpread(){
     for(let i=0;i<out.length;i+=4){
       history[i]=history[i+2]=out[i]-out[i+1];
       history[i+1]=history[i+3]=out[i+2]-out[i+1];
     }
     spreading=true;spreadTime=performance.now();
   }
   function spreadColor(now,top,bottom,height,reach){
     const dt=clamp(now-spreadTime,0,56);spreadTime=now;
     let moving=false;
     for(let j=0;j<h;j++){
       const sy=(j+.5)/h,d=Math.max(top-sy,sy-bottom,0)*height/reach;
       if(d<=.035)continue;
       // 两次连续扩散的解析解。近处先响应，远处缓慢染色，速度不依赖刷新率。
       const t=dt/(6+72*(1-Math.exp(-1.85*(d-.035)))),decay=Math.exp(-t);
       for(let i=j*w*4,end=i+w*4;i<end;i+=4){
         const u=out[i]-out[i+1],v=out[i+2]-out[i+1];
         const a=(history[i]-u)*decay,b=(history[i+1]-v)*decay;
         const du=(history[i+2]-u)*decay+t*a,dv=(history[i+3]-v)*decay+t*b;
         history[i]=u+a;history[i+1]=v+b;
         history[i+2]=u+du;history[i+3]=v+dv;
         if(Math.abs(du)+Math.abs(dv)+Math.abs(a)+Math.abs(b)<.25)continue;
         moving=true;
         // 补偿两个色差通道对明度的贡献，不让冷暖交叠造成额外的亮暗起伏。
         const dg=-.2126*du-.0722*dv;
         out[i]+=du+dg;out[i+1]+=dg;out[i+2]+=dv+dg;
       }
     }
     spreading=moving;
   }
   // 放映室的遮光仍由 --reveal 控制。只有越过毡口的画格透光，片头的空白不算照片。
   // 直接用同一帧的几何位置和开片进度，半途收回时也会沿原路退光。
   function threadLight(top,bottom,reach){
     const {width,height,x,pitch,left,right,open}=geo;
     const edge=Math.max(left,Math.min(right,x+.479*pitch));
     const exposed=clamp((edge-left)/(.958*pitch));
     const radius=pitch*(.20+.32*smooth(exposed)+.44*open);
     for(let k=0;k<w;k++){
       const sx=(k+.5)*width/w;
       const outside=Math.max(left-sx,sx-edge,0);
       // 复用本帧合成后已空闲的列缓存。
       columns[k]=spread(outside/radius);
     }
     for(let j=0,i=0;j<h;j++){
       const sy=(j+.5)/h;
       const distance=Math.max(top-sy,sy-bottom,0)*height/reach;
       const far=1-spread(distance*1.55);
       // 毡口先有一线微光，远处稍后接上；到允许手拉时精确回到原光层。
       const glow=smooth((exposed+.37-.265*far)/1.37);
       const fill=open-.55*far*open*(1-open);
       for(let k=0;k<w;k++,i++){
         const amount=fill+(1-fill)*glow*columns[k];
         const dark=(9+7*falloff[i])*fibre[i];
         const m=4*i;
         out[m]=dark+(out[m]-dark)*amount;
         out[m+1]=dark+(out[m+1]-dark)*amount;
         out[m+2]=dark+(out[m+2]-dark)*amount;
       }
     }
   }
   function paint(){
     if(!geo)return;
     const {width,height,x,y,pitch,focus:f,left,right}=geo;
     const half=pitch/2.52*(1-.196*f);
     const a=(y-half)/height,b=(y+half)/height;
     const reach=Math.min(half*.7,height*.19);
     const p=current;
     // 暗片及时收光，亮片随原来的阻尼渐亮。曝光只由画格决定，不改变原照片。
     const ceiling=Math.min(88,.82*Math.min(p[12],target[12]));
     // 晚到的相邻色样从当下的散射光里显出，不能在片边突然跳色。
     const local=new Map(loaded),now=performance.now();
     for(const [i,time] of arrivals){
       const t=clamp((now-time)/172);
       if(t===1||motion.matches)arrivals.delete(i);
       else local.set(i,mix(p,loaded.get(i),smooth(t)));
     }
     // 每一列用同一条胶片坐标，左右相邻画格从边缘渐次带入各自的色温。
     for(let k=0;k<w;k++){
       const sx=(k+.5)*width/w,dx=(sx-x)/pitch,at=position+dx,j=Math.floor(at),t=at-j;
       const prev=local.get(wrap(j))||p,next=local.get(wrap(j+1))||p;
       const blend=smooth((t-.13)/.74);
       const near=(1-f)*(.14+.42*smooth(Math.abs(dx)*1.9));
       const m=k*10;
       for(let ch=0;ch<6;ch++){
         const l=prev[3+ch],r=next[3+ch];
         columns[m+ch]=p[3+ch]+near*(l+(r-l)*blend-p[3+ch]);
       }
       const slot=(at+.5)*8;
       const through=spread((slot-Math.floor(slot)-.5)*4);
       const opening=(left==null?1:smooth(.55+(sx-left)/(.44*pitch))*smooth(.55+(right-sx)/(.40*pitch)));
       const q=dx+.031*Math.sin(6*Math.PI*t)+.017*Math.cos(4*Math.PI*t);
       columns[m+6]=opening*(.32+.65*spread((q+.185)*3.5)+.24*spread((q-.26)*7.8));
       columns[m+7]=opening*(.29+.77*spread((q-.17)*3.8)+.22*spread((q+.31)*9));
       columns[m+8]=opening*(1-f)*through;
       columns[m+9]=Math.max(0,(Math.abs(dx)-.479)*pitch)*f;
     }
     // 片边直射、片孔漏光和远处的漫反射采用不同的衰减距离。
     for(let j=0,i=0;j<h;j++){
       const sy=(j+.5)/h,top=sy<y/height;
       const dy=(top?a-sy:sy-b)*height;
       const d=Math.max(0,dy),inner=Math.max(0,-dy);
       const soft=spread((d+.32*inner)/(reach*1.03)),short=spread(d/(pitch*.061));
       const rim=spread(d/(pitch*.012));
       const transmission=1-.27*(1-f)*smooth(inner/(pitch*.036));
       const hole=spread(d/(pitch*.027))*(.35+.65*smooth(1-inner/(.13*pitch)));
       const bounce=spread((d+.45*inner)/(reach*1.95));
       // 离开片边才展开环境色。片孔、片边和内侧的光量维持不变。
       const distance=d/reach;
       const wash=(1-spread(Math.max(0,distance-.035)/.13))*spread(distance/2.15);
       const limit=ceiling*(1+.17*wash);
       const knee=limit*(1.5-.52*wash);
       // 内侧的冷暖光在画面高度内连续交叠，竖幅或单张的两边也没有接缝。
       const lower=smooth(.5+(sy*height-y)/(1.70*half));
       for(let k=0,m=0;k<w;k++,i++,m+=10){
         const grain=fibre[i],shade=falloff[i],lobe=columns[m+6]+(columns[m+7]-columns[m+6])*lower;
         const side=columns[m+9],sideLight=f*spread(side/(.50*reach))*spread(d/reach);
         const surround=1-f+f*spread(side/(.92*reach));
         const diffuse=shade*grain*(.47*soft+.29*bounce);
         const power=surround*(diffuse*(.33+.61*lobe)+shade*.090*short*lobe)+shade*.14*sideLight;
         const direct=(.029*rim*lobe*surround+.043*hole*columns[m+8])*shade*grain;
         const reflection=bounce*shade*(.044+.045*(1-lobe));
         for(let ch=0;ch<3;ch++){
           const blue=columns[m+ch],amber=columns[m+3+ch];
           const primary=blue+(amber-blue)*lower;
           rgb[ch]=p[ch]*(.72+.19*shade)+primary*power+(blue+amber-primary)*reflection
             +direct*(.62*primary+.38*p[ch+9]);
         }
         // 按合成明度柔和压缩高光，三通道等比衰减，保留冷暖与齿孔里的暗部。
         const lum=.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
         const gain=transmission*limit/Math.sqrt(knee*knee+lum*lum+1);
         // 在相同明度下拉开冷暖，避免靠提亮白光表现换片。
         const tint=.24*wash*gain;
         out[4*i]=rgb[0]*gain+(rgb[0]-lum)*tint;
         out[4*i+1]=rgb[1]*gain+(rgb[1]-lum)*tint;
         out[4*i+2]=rgb[2]*gain+(rgb[2]-lum)*tint;
       }
     }
     if(motion.matches)spreading=false;
     if(spreading)spreadColor(now,a,b,height,reach);
     if(geo.open<1&&!motion.matches)threadLight(a,b,reach);
     c.putImageData(pixels,0,0);
     host.parentNode.style.setProperty('--spark',color(mix([255,243,214],p.slice(6,9),.33)));
     host.parentNode.style.setProperty('--dusk',color(p.slice(0,3)));
   }
   function stop(){live=false;cancelAnimationFrame(request)}
   function warm(i){
     if(loaded.has(i)||pending.has(i))return;
     pending.add(i);
     palette(frames[i]).then(p=>{
       if(!live)return;
       if(!motion.matches&&Number(host.parentNode.style.getPropertyValue('--reveal'))>.03)arrivals.set(i,performance.now());
       loaded.set(i,p||stock);pending.delete(i);update();
     });
   }
   // 临界阻尼保留换向时的颜色变化速度。连续输入当帧处理，停手后只补光衰减。
   function step(now){
     const dt=clamp(now-stamp,0,56);stamp=now;
     const k=.024,decay=Math.exp(-k*dt);
     let done=true;
     for(let i=0;i<current.length;i++){
       const d=current[i]-target[i],b=velocity[i]+k*d;
       current[i]=target[i]+(d+b*dt)*decay;
       velocity[i]=(velocity[i]-k*b*dt)*decay;
       if(Math.abs(current[i]-target[i])>.16||Math.abs(velocity[i])>.004)done=false;
     }
     if(done){current=target.slice();velocity.fill(0)}
     paint();
     if((!done||arrivals.size||spreading)&&!request)request=requestAnimationFrame(tail);
   }
   function tail(now){
     request=0;
     if(!live)return;
     // 胶片本帧有绘制时由它带动光色，否则在下一次刷新继续晕染，停手不空一帧。
     if(now<=lastDraw||stripWillDraw()){request=requestAnimationFrame(tail);return}
     step(performance.now());
   }
   function update(){
     const k=Math.floor(position),t=position-k;
     const a=loaded.get(wrap(k)),b=loaded.get(wrap(k+1));
     if(!a&&!b||initial&&!loaded.has(wrap(Math.round(position)))){paint();return}
     // 在光强上混合，冷暖交界处避免失去亮度。
     const weight=.46*t+.54*smooth(t);
     target=a&&b?a.map((v,i)=>Math.sqrt((1-weight)*v*v+weight*b[i]*b[i])):a||b;
     const hidden=initial&&Number(host.parentNode.style.getPropertyValue('--reveal'))<.03;
     initial=false;
     if(hidden||motion.matches){
       current=target.slice();velocity.fill(0);paint();return;
     }
     step(performance.now());
   }
   function follow(pos,box){
     if(geo&&pos!==position&&!spreading&&!motion.matches)beginSpread();
     position=pos;
     const next=box||geo||{width:1440,height:860,x:720,y:421,pitch:735,focus:0};
     if(!geo||next.width!==geo.width||next.height!==geo.height)size(next.width,next.height);
     geo=next;lastDraw=performance.now();
     const n=Math.round(pos);
     warm(wrap(n));warm(wrap(n-1));warm(wrap(n+1));warm(wrap(n-2));warm(wrap(n+2));update();
   }
   // 没有外部片窗时（例如调色测试），用同一套标准画格。
   if(!host.querySelector('#strip'))follow(start);
   return {follow,stop,retry(i){arrivals.delete(i);loaded.delete(i);pending.delete(i);warm(i)}};
 }
 return {paper,projector};
})();
