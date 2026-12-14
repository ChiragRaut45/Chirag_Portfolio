/** Typing, name animation, marquee, reveals, particles and pointer effects. */
export function initIntro() {
  const roles=["deepfake detectors.","RAG assistants.","E2EE Flutter apps.","Spring Boot backends."];
  let r=0,c=0,del=false;const T=document.getElementById("typed");
  (function type(){
    const w=roles[r];
    T.textContent=w.slice(0,c);
    if(!del&&c<w.length)c++;
    else if(del&&c>0)c--;
    else{del=!del;if(!del)r=(r+1)%roles.length;return setTimeout(type,del?1350:280)}
    setTimeout(type,del?36:72);
  })();

  const sk=["Python","PyTorch","Java","Flutter","Spring Boot","Firebase","Gemini API","Supabase","pgvector","Docker","Microsoft Azure","Llama 3","ChromaDB","OpenCV","Librosa","XGBoost","Dart","Flask","React","MongoDB","FastAPI"];
  document.getElementById("mq").innerHTML=[...sk,...sk].map(s=>`<span>${s}</span>`).join("");
  const sp=(w,c="",d=0)=>[...w].map((l,i)=>`<span class="ch ${c}" style="animation-delay:${d+i*.04}s">${l}</span>`).join("");
  document.querySelector("h1").innerHTML='<span class="name-word">'+sp("Chirag","",.22)+'</span> <span class="name-word surname">'+sp("Raut","",.48)+'</span>';

  const ld=document.querySelector(".loader");
  addEventListener("load",()=>setTimeout(()=>ld.classList.add("done"),220));
  setTimeout(()=>ld.classList.add("done"),1400);
}

export function initAnimations(getTheme) {
  document.querySelectorAll(".card").forEach(el=>{
    el.onmousemove=e=>{
      const b=el.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
      el.style.setProperty("--x",x+"px");
      el.style.setProperty("--y",y+"px");
      el.style.transform=`perspective(950px) rotateX(${(y/b.height-.5)*-4.5}deg) rotateY(${(x/b.width-.5)*4.5}deg) translateY(-4px)`;
    };
    el.onmouseleave=()=>el.style.transform="";
  });

  const pw=document.getElementById("photoWrap");
  if(pw&&matchMedia("(hover:hover)").matches){
    pw.onmousemove=e=>{
      const b=pw.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
      pw.style.transform=`perspective(900px) rotateX(${(y/b.height-.5)*-8}deg) rotateY(${(x/b.width-.5)*8}deg)`;
    };
    pw.onmouseleave=()=>pw.style.transform="";
  }

  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-n]").forEach(n=>{
      const to=+n.dataset.n,d=+(n.dataset.d||0),t0=performance.now();
      (function f(t){
        const p=Math.min((t-t0)/1500,1),v=to*(1-Math.pow(1-p,3));
        n.textContent=v.toLocaleString("en-IN",{minimumFractionDigits:d,maximumFractionDigits:d});
        if(p<1)requestAnimationFrame(f);
      })(t0);
    });
    io.unobserve(e.target);
  }),{threshold:.12});
  document.querySelectorAll(".rv").forEach(el=>io.observe(el));
  const g=document.querySelector(".glow");
  let mx=-999,my=-999;
  addEventListener("pointermove",e=>{
    mx=e.clientX;my=e.clientY;
    g.style.left=mx+"px";g.style.top=my+"px";
  },{passive:true});

  document.querySelectorAll(".btn").forEach(b=>{
    b.onmousemove=e=>{
      const r=b.getBoundingClientRect();
      b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.28}px)`;
    };
    b.onmouseleave=()=>b.style.transform="";
  });
  /* Subtle interactive constellation particles */
  (function(){
    if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const cv=document.getElementById("fx"),ctx=cv.getContext("2d");
    let W,H,pts=[];
    const resize=()=>{
      W=cv.width=innerWidth;
      H=cv.height=innerHeight;
      const count=Math.min(44,Math.max(18,Math.floor(W*H/36000)));
      pts=Array.from({length:count},()=>({
        x:Math.random()*W,y:Math.random()*H,
        vx:(Math.random()-.5)*0.32,vy:(Math.random()-.5)*0.32,
        r:Math.random()*1.6+0.8
      }));
    };
    resize();
    addEventListener("resize",resize,{passive:true});
    (function draw(){
      ctx.clearRect(0,0,W,H);
      const dark=getTheme()==="dark";
      const col=dark?"56,189,248":"8,145,178";
      const col2=dark?"167,139,250":"124,58,237";
      for(let i=0;i<pts.length;i++){
        const p=pts[i];
        p.x+=p.vx;p.y+=p.vy;
        if(p.x<0||p.x>W)p.vx*=-1;
        if(p.y<0||p.y>H)p.vy*=-1;
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle=`rgba(${i%2?col:col2},${dark?0.42:0.28})`;
        ctx.fill();
        for(let j=i+1;j<pts.length;j++){
          const q=pts[j],dx=p.x-q.x,dy=p.y-q.y,d2=dx*dx+dy*dy;
          if(d2<14000){
            ctx.beginPath();
            ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
            ctx.strokeStyle=`rgba(${col},${(1-d2/14000)*(dark?0.12:0.08)})`;
            ctx.lineWidth=1;
            ctx.stroke();
          }
        }
        const mdx=p.x-mx,mdy=p.y-my,md2=mdx*mdx+mdy*mdy;
        if(md2<22000){
          ctx.beginPath();
          ctx.moveTo(p.x,p.y);ctx.lineTo(mx,my);
          ctx.strokeStyle=`rgba(${col2},${(1-md2/22000)*(dark?0.24:0.15)})`;
          ctx.lineWidth=1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    })();
  })();

  /* ===== Upgrade pack ===== */
  const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Custom cursor */
  if(!calm&&matchMedia("(hover:hover) and (pointer:fine)").matches){
    const dot=document.createElement("div"),ring=document.createElement("div");
    dot.className="cur-dot";ring.className="cur-ring";
    document.body.append(dot,ring);
    let tx=innerWidth/2,ty=innerHeight/2,rx=tx,ry=ty;
    addEventListener("pointermove",e=>{
      tx=e.clientX;ty=e.clientY;
      dot.style.transform=`translate(${tx}px,${ty}px) translate(-50%,-50%)`;
    },{passive:true});
    (function loop(){
      rx+=(tx-rx)*.18;ry+=(ty-ry)*.18;
      ring.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover",e=>ring.classList.toggle("hov",!!e.target.closest("a,button")));
  }

  /* Jelly bounce on each letter of your name when hovered */
  if(!calm){
    document.querySelectorAll("h1 .ch").forEach(ch=>ch.addEventListener("mouseenter",()=>{
      ch.animate([
        {transform:"none"},
        {transform:"translateY(-18px) rotate(-8deg) scale(1.15)"},
        {transform:"translateY(4px) scaleY(.9)"},
        {transform:"none"}
      ],{duration:650,easing:"cubic-bezier(.2,.8,.2,1)"});
    }));
  }

  /* Hacker-style text scramble on section labels (01 / Selected Work…) */
  if(!calm){
    const GL="!<>-_\\/[]{}=+*^?#01";
    const scramble=el=>{
      const fin=el.textContent;let f=0;
      (function s(){
        el.textContent=[...fin].map((c,i)=>i<f/2||c===" "?c:GL[Math.random()*GL.length|0]).join("");
        if(f++<fin.length*2)requestAnimationFrame(s);else el.textContent=fin;
      })();
    };
    const so=new IntersectionObserver(es=>es.forEach(e=>{
      if(e.isIntersecting){scramble(e.target);so.unobserve(e.target)}
    }),{threshold:.6});
    document.querySelectorAll(".kicker").forEach(k=>so.observe(k));
  }
}
