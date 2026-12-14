/** Theme persistence and the light/dark toggle. */
export function initTheme() {
  const R=document.documentElement,tg=document.querySelector(".tog");
  const cur=()=>R.dataset.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
  const icon=()=>tg.textContent=cur()==="dark"?"☀":"☾";
  try{const s=localStorage.getItem("gazette-theme");if(s)R.dataset.theme=s}catch(e){}
  icon();
  tg.onclick=()=>{
    R.dataset.theme=cur()==="dark"?"light":"dark";
    icon();
    try{localStorage.setItem("gazette-theme",R.dataset.theme)}catch(e){}
  };

  return { getTheme: cur, toggleTheme: () => tg.click() };
}
