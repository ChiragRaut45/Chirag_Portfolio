/** Scroll progress, timeline fill, active navigation, and back-to-top. */
export function initNavigation() {
  const navLinks=[...document.querySelectorAll("nav .links a[href^='#']")];
  const secs=navLinks.map(a=>document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const tl=document.getElementById("timeline"),tlFill=document.getElementById("tlFill"),tp=document.querySelector(".top");
  addEventListener("scroll",()=>{
    const h=document.documentElement;
    document.getElementById("bar").style.width=h.scrollTop/(h.scrollHeight-h.clientHeight)*100+"%";
    tp.classList.toggle("show",scrollY>650);
    if(tl&&tlFill){
      const r=tl.getBoundingClientRect(),vh=innerHeight;
      const pct=Math.max(0,Math.min(1,(vh*0.65-r.top)/r.height));
      tlFill.style.height=(pct*100).toFixed(1)+"%";
    }
    let curSec=secs[0];
    for(const s of secs){if(s.getBoundingClientRect().top<=innerHeight*0.38)curSec=s}
    navLinks.forEach(a=>a.classList.toggle("active",curSec&&a.getAttribute("href")==="#"+curSec.id));
  },{passive:true});
  tp.onclick=()=>scrollTo({top:0,behavior:"smooth"});
}
