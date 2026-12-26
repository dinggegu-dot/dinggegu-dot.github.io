/* 同一条 35mm 胶片从暗盒口一直画到灯箱。照片每次只做一次等比绘制。 */
window.makeStrip=function(canvas,photos,redraw,light){
 const ctx=canvas.getContext('2d',{alpha:true});
 const n=photos.length,frames=photos.map(()=>({})),wrap=i=>(i%n+n)%n;
 let width,height,pitch,cy,unit,view=null,last=null;
 const pad=a=>String(a).padStart(2,'0');
 function request(k,key){
   const i=wrap(k),f=frames[i];if(f[key])return;
   const img=f[key]=new Image();img.decoding='async';
   img.onload=async()=>{
     try{await img.decode()}catch{}
     if(f[key]===img){img.ready=true;redraw()}
   };
   img.onerror=()=>{img.failed=true;redraw()};
   img.src=photos[i][key];
 }
 function warm(pos){
   const k=Math.round(pos);
   for(let j=-3;j<=3;j++){
     request(k+j,'thumb');
     if(Math.abs(j)<=1)request(k+j,'src');
   }
   for(let i=0;i<n;i++){
     const d=Math.abs(wrap(k)-i);
     if(Math.min(d,n-d)>2)frames[i].src=null;
   }
 }
 function size(){
   width=canvas.clientWidth;height=canvas.clientHeight;
   if(!width||!height)return;
   unit=Math.min(2,devicePixelRatio,3200/width);
   canvas.width=Math.round(width*unit);canvas.height=Math.round(height*unit);
   ctx.setTransform(unit,0,0,unit,0,0);
   pitch=Math.min(height*.854,width*(height>width?.825:.523));
   cy=height*.49;
 }
 // 预制片边和片孔，横向八孔对应一格。照片不经过离屏纹理缩放。
 const edge=document.createElement('canvas');edge.width=1600;edge.height=1270;
 const g=edge.getContext('2d');
 const dye=g.createLinearGradient(0,0,0,1270);
 for(const [t,c] of [[0,'#684630'],[.007,'#301f17'],[.08,'#211914'],[.21,'#181513'],[.82,'#191613'],[.98,'#241b16'],[1,'#543423']])dye.addColorStop(t,c);
 g.fillStyle=dye;g.fillRect(0,0,1600,1270);
 for(let j=0;j<8;j++)for(const y of [68,1202]){
   g.beginPath();g.roundRect(j*200+44,y-32,112,64,13);
   g.globalCompositeOperation='destination-out';g.fill();
   g.globalCompositeOperation='source-over';g.lineWidth=2;g.strokeStyle='#94684899';g.stroke();
 }
 const marks=photos.map((p,i)=>{
   const a=document.createElement('canvas');a.width=1600;a.height=90;
   const c=a.getContext('2d');c.font='500 23px Menlo,monospace';c.fillStyle='#d89a5c';
   c.fillText('▸  '+pad(i+1)+' A',42,30);c.fillText('FUJICHROME   PROVIA  100F',573,30);
   c.fillText(p.edge||'DSCF '+p.id,1380,30);c.fillText(pad(i+1)+'  ◂',42,76);
   c.fillText('DINGGE   GU',704,76);c.fillText(pad(i+1)+' A   ▸',1430,76);
   for(let j=0;j<34;j++)c.fillRect(1100+j*6,55,(j*i+j*j+2)%4+2,20);
   for(let j=0;j<16;j++)c.fillRect(188+j*16,56,3,j%4?10:17);
   return a;
 });
 // 片头缺口只在未曝光的边缘。第一格两侧始终是同一套矩形坐标。
 const leader=new Path2D('M-6000 0H-12Q0 0 0 11V119Q0 131 -10 132L-46 134Q-72 134 -72 163V270Q-72 280 -84 280H-6000Z');
 const clamp=x=>Math.min(1,Math.max(0,x));
 function lens(focus) {
   const f=focus*focus*(3-2*focus),flat=view?.pitch||pitch;
   return {width:flat+(Math.min(height*.79*1.26/.804,width*.94/.958)-flat)*f,
     x:view?.x??width/2,y:(view?.y??cy)*(1-f)+height/2*f};
 }
 function draw(pos,focus){
   last=[pos,focus];
   if(!width||!height)return;
   const v=view,f=focus*focus*(3-2*focus);
   const {width:w,x,y}=lens(focus),h=w/1.26;
   const top=y-h/2,base=Math.round(pos),offset=x+(base-pos)*w;
   // 给背景传递实际片边与齿孔位置，光层不读取照片，也不控制过片。
   light?.(pos,{width,height,x,y,pitch:w,focus:f,left:v?.mouth,right:v?.tip,open:v?.open});
   ctx.clearRect(0,0,width,height);
   ctx.save();
   if(v&&f<1){
     ctx.beginPath();ctx.rect(v.mouth,0,Math.max(0,width-v.mouth),height);ctx.clip();
     ctx.translate(v.tip,top);ctx.scale(v.z,h/280);ctx.clip(leader);
     ctx.setTransform(unit,0,0,unit,0,0);
   }
   const start=Math.floor(pos-x/w+.5),end=Math.ceil(pos+(width-x)/w-.5);
   for(let k=start;k<=end;k++){
     const i=wrap(k),p=frames[i],im=p.src?.ready?p.src:p.thumb?.ready?p.thumb:null;
     const cx=offset+(k-base)*w,l=cx-w/2;
     // 共用绝对像素边界，画格之间不会出现透光的线。
     const left=Math.round(l*unit)/unit,right=Math.round((l+w)*unit)/unit;
     if(f<1){
       ctx.globalAlpha=1-f;
       ctx.drawImage(edge,left,top,right-left,h);
       ctx.drawImage(marks[i],0,0,1600,45,l,top+.079*h,w,.022*h);
       ctx.drawImage(marks[i],0,45,1600,45,l,top+.899*h,w,.022*h);
     }
     if(im){
       const fit=Math.min(w*.958/im.naturalWidth,h*.804/im.naturalHeight);
       const iw=im.naturalWidth*fit,ih=im.naturalHeight*fit;
       ctx.globalAlpha=(k===base?1:1-f)*(v&&k>base?v.open:1);
       ctx.drawImage(im,cx-iw/2,y-ih/2,iw,ih);
     }
   }
   if(v&&v.open<1){
     // 片头的琥珀色局限在第一张照片右边的空白片基。
     const a=offset+w*.5,b=Math.max(a+1,v.tip);
     const tint=ctx.createLinearGradient(a,0,b,0);
     tint.addColorStop(0,'#3c2117');tint.addColorStop(.78,'#975030');tint.addColorStop(1,'#5e321f');
     ctx.globalCompositeOperation='source-atop';ctx.globalAlpha=.84*(1-v.open);
     ctx.fillStyle=tint;ctx.fillRect(a,top,b-a,h);
   }
   ctx.restore();
 }
 return {size,warm,draw,
   scene(v,track){view=v;if(last&&!track?.(v))draw(...last)},
   // 点击、拖动与实际放映共用可见片宽，推近途中也能抓住同一个画面点。
   position(anchor,x,zoom=last?.[1]||0){const v=lens(zoom);return anchor-(x-v.x)/v.width},
   hit(x,y){const v=lens(last[1]);return {s:last[0]+(x-v.x)/v.width,inside:Math.abs(y-v.y)<v.width/2.52}},
   failed:i=>frames[wrap(i)].src?.failed&&frames[wrap(i)].thumb?.failed,
   ready:i=>frames[wrap(i)].src?.ready||frames[wrap(i)].thumb?.ready,
   retry(i){frames[wrap(i)]={};warm(i);redraw()},
   get pitch(){return pitch},get centerY(){return cy},get visiblePitch(){return lens(last?.[1]||0).width}
 };
};
