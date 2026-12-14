/** Keyboard launcher (Ctrl/Cmd+K or /) with project and navigation commands. */
export function initCommandPalette(projects, { modal, openProjectModal, closeProjectModal }, { getTheme, toggleTheme }) {
  /* Interactive Ctrl+K Command Palette */

  const cp=document.getElementById("cmdPalette"),
        ci=document.getElementById("cmdInput"),
        cl=document.getElementById("cmdList"),
        toast=document.getElementById("cmdToast"),
        kbd=document.getElementById("cmdKbd"),
        openBtn=document.getElementById("cmdOpenBtn");
  if(navigator.platform&&/Mac|iPhone|iPad/i.test(navigator.platform))kbd.textContent="⌘K";

  let toastTimer;
  function showToast(msg){
    toast.textContent=msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);
  }

  const jump=sel=>()=>{
    const el=document.querySelector(sel);
    if(el)el.scrollIntoView({behavior:"smooth"});
  };

  const CMDS=[
    ...projects.map((p,i)=>({
      group:"Projects & Architecture",
      ico:"⚡",
      title:`${p.title} — Architecture & Details`,
      hint:p.badge,
      kw:`${p.title} ${p.sub} ${p.tags.join(" ")} architecture modal`,
      run:()=>openProjectModal(i)
    })),
    {group:"Navigate",ico:"🚀",title:"Jump to Projects",hint:"#work",kw:"projects work authenticai shodhsetu maskify",run:jump("#work")},
    {group:"Navigate",ico:"🧠",title:"Jump to Skills",hint:"#skills",kw:"skills tech stack python pytorch java flutter",run:jump("#skills")},
    {group:"Navigate",ico:"🧭",title:"Jump to Journey",hint:"#journey",kw:"journey experience education spit internship",run:jump("#journey")},
    {group:"Navigate",ico:"✉️",title:"Jump to Contact",hint:"#contact",kw:"contact email hire",run:jump("#contact")},
    {group:"Navigate",ico:"⬆️",title:"Scroll to Top",hint:"Home",kw:"top home hero",run:()=>scrollTo({top:0,behavior:"smooth"})},
    {group:"Actions & Links",ico:"📋",title:"Copy Email Address",hint:"chiragraut12345678@gmail.com",kw:"copy email mail contact",run:async()=>{
      const em="chiragraut12345678@gmail.com";
      try{await navigator.clipboard.writeText(em);showToast(`Copied ${em} ✓`)}
      catch(e){showToast(em)}
    }},
    {group:"Actions & Links",ico:"🌓",title:"Toggle Dark / Light Theme",hint:"Appearance",kw:"theme dark light mode switch",run:()=>{
      toggleTheme();
      showToast(`Switched to ${getTheme()} mode ✓`);
    }},
    {group:"Actions & Links",ico:"📄",title:"View Resume",hint:"Google Drive ↗",kw:"resume cv pdf",run:()=>window.open("https://drive.google.com/file/d/1TAS81-X6aHiV2xNFnpiXefYFrxStehUG/view?usp=drive_link","_blank","noopener")},
    {group:"Actions & Links",ico:"🐙",title:"Open GitHub Profile",hint:"@ChiragRaut45 ↗",kw:"github repos code",run:()=>window.open("https://github.com/ChiragRaut45","_blank","noopener")},
    {group:"Actions & Links",ico:"💼",title:"Open LinkedIn Profile",hint:"LinkedIn ↗",kw:"linkedin profile connect",run:()=>window.open("https://www.linkedin.com/in/chirag-raut-b09264290/","_blank","noopener")},
    {group:"Actions & Links",ico:"🧩",title:"Open LeetCode Profile",hint:"@ChiragRaut77 ↗",kw:"leetcode dsa coding",run:()=>window.open("https://leetcode.com/u/ChiragRaut77/","_blank","noopener")}
  ];

  let filtered=[...CMDS],activeIdx=0;

  function render(){
    const q=ci.value.trim().toLowerCase();
    filtered=q?CMDS.filter(c=>(`${c.title} ${c.hint} ${c.kw}`).toLowerCase().includes(q)):[...CMDS];
    if(activeIdx>=filtered.length)activeIdx=0;
    if(!filtered.length){
      cl.innerHTML='<div class="cmd-empty">No matching commands found. Try “Maskify”, “RAG”, “Theme”, or “Resume”.</div>';
      return;
    }
    let lastG="",idx=0,out="";
    for(const c of filtered){
      if(c.group!==lastG){lastG=c.group;out+=`<div class="cmd-group">${c.group}</div>`}
      out+=`<button class="cmd-item${idx===activeIdx?" active":""}" type="button" data-ci="${idx}"><span class="cmd-left"><span class="cmd-ico">${c.ico}</span><span class="cmd-title">${c.title}</span></span><span class="cmd-hint">${c.hint}</span></button>`;
      idx++;
    }
    cl.innerHTML=out;
    const actEl=cl.querySelector(".cmd-item.active");
    if(actEl)actEl.scrollIntoView({block:"nearest"});
  }

  function openPalette(){
    if(modal.classList.contains("open"))closeProjectModal();
    ci.value="";
    activeIdx=0;
    render();
    cp.classList.add("open");
    cp.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden";
    setTimeout(()=>ci.focus(),20);
  }
  function closePalette(){
    cp.classList.remove("open");
    cp.setAttribute("aria-hidden","true");
    if(!modal.classList.contains("open"))document.body.style.overflow="";
  }
  function runItem(i){
    const item=filtered[i];
    if(!item)return;
    closePalette();
    item.run();
  }

  openBtn.onclick=openPalette;
  document.getElementById("cmdEsc").onclick=closePalette;
  cp.onclick=e=>{if(e.target===cp)closePalette()};
  ci.oninput=()=>{activeIdx=0;render()};
  cl.addEventListener("mousemove",e=>{
    const b=e.target.closest("[data-ci]");
    if(!b)return;
    const i=+b.dataset.ci;
    if(i!==activeIdx){
      activeIdx=i;
      cl.querySelectorAll(".cmd-item").forEach((el,k)=>el.classList.toggle("active",k===activeIdx));
    }
  });
  cl.addEventListener("click",e=>{
    const b=e.target.closest("[data-ci]");
    if(b)runItem(+b.dataset.ci);
  });

  addEventListener("keydown",e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){
      e.preventDefault();
      cp.classList.contains("open")?closePalette():openPalette();
      return;
    }
    if(e.key==="/"&&!cp.classList.contains("open")&&!modal.classList.contains("open")&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){
      e.preventDefault();
      openPalette();
      return;
    }
    if(!cp.classList.contains("open"))return;
    if(e.key==="Escape"){e.preventDefault();closePalette()}
    else if(e.key==="ArrowDown"){e.preventDefault();if(filtered.length){activeIdx=(activeIdx+1)%filtered.length;render()}}
    else if(e.key==="ArrowUp"){e.preventDefault();if(filtered.length){activeIdx=(activeIdx-1+filtered.length)%filtered.length;render()}}
    else if(e.key==="Enter"){e.preventDefault();runItem(activeIdx)}
  });
}
