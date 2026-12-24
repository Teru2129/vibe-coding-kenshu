(function(){
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c=document.createElement('canvas');c.setAttribute('aria-hidden','true');
  c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40';
  document.body.appendChild(c);var x=c.getContext('2d'),W,H,dpr=Math.min(window.devicePixelRatio||1,2),F=[];
  function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);}
  size();addEventListener('resize',size);
  var N=Math.round(Math.min(70,W*H/18000));
  function mk(y){return{x:Math.random()*W,y:y==null?Math.random()*H:y,r:1.2+Math.random()*2.6,v:0.25+Math.random()*0.45,a:Math.random()*6.28,s:0.004+Math.random()*0.008,o:0.45+Math.random()*0.45};}
  for(var i=0;i<N;i++)F.push(mk());
  function step(){x.clearRect(0,0,W,H);
    for(var i=0;i<F.length;i++){var f=F[i];f.y+=f.v;f.a+=f.s;f.x+=Math.sin(f.a)*0.35;
      if(f.y>H+6){F[i]=mk(-6);continue;}
      x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fillStyle='rgba(201,196,240,'+f.o+')';x.fill();
      x.beginPath();x.arc(f.x,f.y,f.r*0.55,0,6.283);x.fillStyle='rgba(255,255,255,'+f.o+')';x.fill();}
    requestAnimationFrame(step);}
  requestAnimationFrame(step);
})();
