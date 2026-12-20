/* 135 暗盒。用圆柱投影把平面印刷稿包到卷身，五金件分别计算反光。
   单位按 400 的取景框，胶片在 (278,218) 出槽，高 280。 */
window.makeCan=function(r){
 const S=3,W=400,H=400,N=W*S;
 const make=(w,h)=>{let c=document.createElement('canvas');c.width=w*S;c.height=h*S;let g=c.getContext('2d',{willReadFrequently:true});g.scale(S,S);return g};
 const c=make(W,H),l=make(362,300);
 const [ink,mid,accent]=[
   ['#074637','#09805b','#c8cb50'],['#912b19','#e05b20','#ffbc34'],['#193b57','#096e9e','#50bbce'],
   ['#522636','#973558','#ef9683'],['#212629','#4d5756','#c1c6b6']
 ][r.style];
 const ivory='#f3ebd8',black='#161918',red='#d7471f',num=String(r.num).padStart(2,'0'),count=String(r.frames.length).padStart(2,'0');
 const rect=(g,x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
 const label=(s,x,y,size,color=ivory,weight=700,font='"Helvetica Neue",Arial',sp=0,limit=330)=>{
   l.fillStyle=color;l.font=weight+' '+size+'px '+font;l.letterSpacing=sp+'px';l.fillText(s,x,y,limit)
 };

 // 参考 135 PROVIA 100F 的绿、蓝紫、黑三段及侧白签，收藏编号与富士规格分栏。
 const green='#168b49',blue='#283b97',paper='#f9f8ef',dark='#17191f';
 rect(l,0,0,362,300,paper);
 rect(l,93,0,209,300,green);
 rect(l,93,51,209,111,blue);
 rect(l,93,162,209,66,dark);
 rect(l,93,227,209,73,green);
 label('FUJICHROME',101,41,24,paper,850,'Arial',.1,181);
 label('PROVIA',99,96,46,paper,450,'Helvetica Neue,Arial',-1.55,175);
 label('100',99,140,46,paper,500,'Helvetica Neue,Arial',-2);
 label('F',174,140,46,paper,'italic 500','Helvetica Neue,Arial');
 label('DAYLIGHT',100,156,10.6,paper,600,'Arial',.6);
 label('COLOR REVERSAL FILM',101,176,11.8,paper,500,'Arial',.38,171);
 label('PROCESS CR-56 / E-6',101,191,11.4,paper,500,'Arial',.3,171);
 label('Dingge Gu',103,216,25,paper,'italic 500','Georgia',.4,170);
 label('FUJIFILM',106,263,27,paper,900,'Arial Black,Arial',1,153);
 rect(l,167,244,5,7,'#e84636');
 label('PHOTO ARCHIVE     /    ROLL   '+num,106,284,9.1,paper,600,'Arial',.28,163);
 label(num,26,73,54,dark,850,'Helvetica Neue,Arial',-1.7,63);
 label('ROLL',35,87,11,dark,750,'Arial',1.2);
 label('RDP III',34,109,13,dark,750);
 label('135',34,125,15,dark,700);
 rect(l,33,137,51,1,dark);
 label(count,32,162,24,dark,750);
 label('FRAMES',32,175,9,dark,750);
 l.save();l.translate(76,271);l.rotate(-Math.PI/2);
 label('DINGGE  GU',0,0,13,black,700,'Arial',1,88);
 l.restore();
 rect(l,29,189,9,84,mid);
 rect(l,281,0,2,300,paper);
  // 侧标、印刷套准线和片边识别码
 rect(l,283,0,52,300,ivory);
 rect(l,290,13,39,112,black);
 for(let i=0;i<2;i++)for(let j=0;j<6;j++)if([0,2,3,6,7,10].includes(i*6+j))rect(l,292+i*19,15+j*18,16,16,'#b5b09e');
 let seed=18011;
 const rng=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let y=136;y<273;){const h=.6+Math.floor(rng()*4)*.74;rect(l,290,y,37,h,black);y+=h+.8+rng()*1.9}

 // 黑漆冲压卷边与塑料轴芯分别使用不同宽度的反射带。
 const gradient=(x,y,u,v,stops)=>{
   const g=c.createLinearGradient(x,y,u,v);
   stops.forEach(([t,k])=>g.addColorStop(t,typeof k==='number'?'rgb('+k+','+k+','+(k*.97)+')':k));return g
 };
 const grad=(x,w,stops)=>gradient(x,0,x+w,0,stops);
 const ellipse=(x,y,rx,ry,fill,stroke,lw=1)=>{
   c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();
   if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}
 };
 const metal=[[0,9],[.016,35],[.033,100],[.043,45],[.074,16],[.15,30],[.165,54],[.184,115],[.22,74],[.24,35],[.32,16],[.51,12],[.64,22],[.67,42],[.71,19],[.74,11],[.89,9],[.942,25],[.955,56],[.96,19],[1,4]];
 const X=152,R=113;
 const edge=(y,h,base,radius=R,depth=16)=>{
   c.beginPath();c.ellipse(X,y,radius,depth,0,0,Math.PI);
   c.lineTo(X-radius,y+h);c.ellipse(X,y+h,radius,depth,0,Math.PI,0,true);c.closePath();
   c.fillStyle=base;c.fill()
 };
 function rim(y){
   const m=grad(39,226,metal);
   edge(y-1,13,'#0b0a09');edge(y,9,m);edge(y+.2,1.2,'#e5e0d275');edge(y+1.7,1.3,'#cccccc38');
   edge(y+7,1.3,'#121212bb');edge(y+8,1.7,m);edge(y+9,1,'#c0b99b32');edge(y+11,1,'#040404')
 }
 // 侧边窄门与吸光毡
 rect(c,236,72,44,291,grad(247,33,[[0,10],[.32,34],[.36,13],[.42,8],[.51,43],[.73,21],[.77,67],[.81,13],[.88,12],[1,4]]));
 for(let i=0;i<5200;i++){
   const x=276+rng()*4,y=76+rng()*284;
   rect(c,x,y,rng()*3,.26,'rgba(26,21,16,'+rng()+')')
 }
 rect(c,45,63,214,305,'#0c0c0c');
 // 局部圆柱法线决定纹理坐标与漫反射、光箱反光，边缘按圆弧自然压缩。
 const gauss=(x,w)=>Math.exp(-x*x/(w*w));
 const rad=108,top=70,height=292;
 c.setTransform(1,0,0,1,0,0);
 for(let i=-rad*S;i<rad*S;i++){
   const t=(i+.5)/(rad*S),sn=Math.asin(t),nz=Math.sqrt(1-t*t);
   const y=top+nz*15.4,tx=175+sn*rad;
   c.drawImage(l.canvas,tx*S,0,1/nz,l.canvas.height,X*S+i,Math.round(y*S),1,height*S);
 }
 c.scale(S,S);
 const raw=c.getImageData(0,0,N,N),data=raw.data;
 // 投影到三种材质的粗糙度不同。噪声在物体表面固定，运动时不会闪烁。
 for(let x=0;x<N;x++){
   const t=(x/S-X)/rad,n=Math.sqrt(Math.max(0,1-t*t)),q=Math.asin(Math.min(1,Math.max(-1,t)));
   const diffuse=.39+.64*Math.max(0,n*.95-.37*t)-.34*gauss(q+1.51,.26)+.10*gauss(q-1.23,.13);
   const broad=gauss(q+.54,.29)*22+gauss(q-.57,.20)*6+gauss(q-1.12,.072)*13;
   const stripe=gauss(q+.69,.074)*14+gauss(q+.4,.03)*7+gauss(q+.64,.012)*5;
   const fiber=(rng()-.5)*3;
   for(let y=0;y<N;y++){
     const k=(y*N+x)*4;
     if(!data[k+3])continue;
     const a=x/S,b=y/S,v=b-top-n*15.4;
     const fleck=(rng()+rng()+rng()-1.5);
     if(Math.abs(t)<1&&v>=0&&v<height){
       const d=Math.min(v,height-v);
       const ao=(1-.50*gauss(v,7)-.18*gauss(v,22)-.36*gauss(height-v,5));
       const light=diffuse*ao*(.976+.045*Math.cos((v-90)/86));
       const side=(b-193)*.00009;
       const gloss=(broad+stripe*(.81+.19*Math.cos(v*.032)))*(1-side)*ao;
       const dust=(rng()>.998?35:0)+fleck*10+fiber;
       for(let j=0;j<3;j++){
         const z=data[k+j];
         data[k+j]=z*light+gloss*(1-z*.002)+dust+((d<1&&rng()<.32)?27:0);
       }
     }else{
       for(let j=0;j<3;j++)data[k+j]+=fleck*6
     }
   }
 }
 c.putImageData(raw,0,0);
 rim(357);rim(60);
 const ring=grad(39,226,[[0,23],[.15,65],[.35,118],[.44,33],[.54,17],[.61,54],[.72,97],[.77,30],[.91,18],[1,45]]);
 ellipse(152,60,113,16,ring,'#070707',1);
 ellipse(152,60,110,15.3,'#050507',ring,1);
 ellipse(152,60,105,14.4,ring);
 ellipse(152,60,101,13.6,grad(50,202,[[0,29],[.28,59],[.46,20],[.63,10],[.9,30],[1,29]]),'#101010');
 ellipse(152,60,77,10.3,'#141414','#797869',.55);
 ellipse(152,59,73,9.6,ring);ellipse(152,59,70,9.4,'#101010');
 ellipse(152,57,48,7.3,ring);ellipse(152,57,46,6.7,'#060606');
 const plastic=grad(114,76,[[0,8],[.04,28],[.07,21],[.1,30],[.21,70],[.25,65],[.33,36],[.48,21],[.65,12],[.90,8],[.98,19],[1,9]]);
 edge(13,43,plastic,38,6.8);edge(52,4,'#0003',38,6.8);
 ellipse(152,13,38,6.8,'#41423f','#111110',1.1);
 ellipse(152,13,36,6.1,'#20211e','#898880',.65);
 ellipse(152,13,31.5,5.1,grad(120,64,[[0,17],[.4,3],[.72,6],[.93,22],[1,13]]),'#030505',.7);
 c.fillStyle='#363631';c.beginPath();c.moveTo(135,8.6);c.lineTo(160,16.9);c.lineTo(169,16.5);c.lineTo(142,8.3);c.fill();
 c.strokeStyle='#69675d';c.lineWidth=.5;c.stroke();
 // 少量磨损集中在边缘和高光带上
 for(let i=0;i<230;i++){
   const x=41+rng()*222,y=(rng()>.5?61:357)+Math.sqrt(1-((x-X)/R)**2)*16+rng()*9;
   rect(c,x,y,rng()*1.9,.35+rng()*.6,'rgba(218,214,200,'+(rng()**3*.69)+')')
 }
 c.setTransform(1,0,0,1,0,0);
 const all=c.getImageData(0,0,N,N);
 for(let k=0;k<all.data.length;k+=4){
   if(!all.data[k+3])continue;
   const noise=(rng()+rng()-1)*6;
   for(let j=0;j<3;j++)all.data[k+j]+=noise;
 }
 c.putImageData(all,0,0);return c.canvas
};
