/** Project architecture dialog and keyboard dismissal. */
export function initProjectModal(projects) {
  const modal=document.getElementById("projectModal"),mClose=document.getElementById("mClose");
  function openProjectModal(idx){
    const p=projects[idx];if(!p)return;
    document.getElementById("mBadge").textContent=p.badge;
    document.getElementById("mTitle").textContent=p.title;
    document.getElementById("mSub").textContent=p.sub;
    document.getElementById("mOverview").textContent=p.arch.overview;
    document.getElementById("mFlow").innerHTML=p.arch.flow.map((n,idx)=>`
      <div class="arch-node"><b>${n.step}</b><span>${n.detail}</span></div>
      ${idx<p.arch.flow.length-1?'<div class="arch-arrow" aria-hidden="true">→</div>':''}
    `).join("");
    document.getElementById("mHighlights").innerHTML=p.arch.highlights.map(h=>`<li>${h}</li>`).join("");
    document.getElementById("mModTitle").textContent=p.arch.modTitle;
    document.getElementById("mModules").innerHTML=p.arch.modules.map(m=>`
      <div class="mod-item"><code>${m.code}</code><span>${m.desc}</span></div>
    `).join("");
    document.getElementById("mTags").innerHTML=p.tags.map(t=>`<i>${t}</i>`).join("");
    document.getElementById("mRepo").href=`https://github.com/ChiragRaut45/${p.repo}`;
    const ml=document.getElementById("mLive");ml.hidden=!p.live;if(p.live)ml.href=p.live;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden";
    mClose.focus();
  }
  function closeProjectModal(){
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden","true");
    document.body.style.overflow="";
  }
  document.getElementById("cards").addEventListener("click",e=>{
    const btn=e.target.closest("[data-open]");
    if(btn)openProjectModal(+btn.dataset.open);
  });
  mClose.onclick=closeProjectModal;
  modal.onclick=e=>{if(e.target===modal)closeProjectModal()};
  addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open"))closeProjectModal()});

  return { modal, openProjectModal, closeProjectModal };
}
