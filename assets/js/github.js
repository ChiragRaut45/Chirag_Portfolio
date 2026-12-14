/** Public GitHub repository feed; featured repositories are excluded. */
export async function initGitHub(projects) {

  const USER="ChiragRaut45",MAX=3;
  const MORE=[
    // {name:"Repo Title",repo:"Exact-Repo-Name",desc:"One line about what it does.",lang:"Python"},
  ];
  const grid=document.getElementById("moreGrid");
  const hide=[...projects.map(p=>p.repo),"Chirag_Portfolio",USER].map(n=>n.toLowerCase());
  const COL={Python:"#3572A5",JavaScript:"#f1e05a",TypeScript:"#3178c6",HTML:"#e34c26",CSS:"#7c5cff","C++":"#f34b7d",C:"#8a8a8a",Java:"#b07219",Dart:"#00B4AB","Jupyter Notebook":"#DA5B0B",Kotlin:"#A97BFF",PHP:"#4F5D95"};
  let items=MORE.map(m=>({name:m.name||m.repo,desc:m.desc,lang:m.lang,url:"https://github.com/"+USER+"/"+m.repo}));
  if(!items.length){
    try{
      const res=await fetch("https://api.github.com/users/"+USER+"/repos?per_page=100&sort=pushed");
      if(res.ok){
        const raw=await res.json();
        const stat=document.querySelector('.stat b[data-n="12"]');if(stat)stat.dataset.n=raw.length;
        items=raw.filter(x=>!x.fork&&!hide.includes(x.name.toLowerCase())).slice(0,MAX)
          .map(x=>({name:x.name.replace(/[-_]+/g," "),desc:x.description,lang:x.language,url:x.html_url}));
      }
    }catch(e){}
  }
  grid.textContent="";
  function tilt(el){
    el.onmousemove=e=>{const b=el.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
      el.style.setProperty("--x",x+"px");el.style.setProperty("--y",y+"px");
      el.style.transform=`perspective(950px) rotateX(${(y/b.height-.5)*-4.5}deg) rotateY(${(x/b.width-.5)*4.5}deg) translateY(-4px)`};
    el.onmouseleave=()=>el.style.transform="";
  }
  function card(o){
    const c=document.createElement("article");c.className="card mini pop";
    c.style.setProperty("--dot",COL[o.lang]||"var(--c2)");
    const el=(tag,cls,text,parent)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;(parent||c).append(n);return n};
    const head=el("div","card-head");
    if(o.lang){const bd=el("span","card-badge",null,head);el("i",null,null,bd);bd.append(o.lang)}
    el("h3",null,o.name,head);
    el("p","k",o.desc||"A side project. Open the repository to see the code.",head);
    const act=el("div","card-actions");
    el("span","mini-meta","Open source",act);
    const l=el("span","card-link","GitHub ",act);el("span",null,"↗",l);
    const cv=el("a","card-cover");cv.href=o.url;cv.target="_blank";cv.rel="noopener";cv.setAttribute("aria-label","Open "+o.name+" on GitHub");
    tilt(c);grid.append(c);
  }
  if(items.length)items.slice(0,MAX).forEach(card);
  else{
    card({name:"Browse all repositories",desc:"Smaller projects, experiments and practice builds are on my GitHub profile.",url:"https://github.com/"+USER+"?tab=repositories"});
    grid.firstChild.style.gridColumn="1/-1";
  }
}
