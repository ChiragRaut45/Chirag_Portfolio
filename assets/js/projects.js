/**
 * Project catalogue: data retrieval, card rendering and category filtering.
 * Edit ../data/projects.json to add projects or update project details.
 */
export async function loadProjects() {
  const response = await fetch(new URL("../data/projects.json", import.meta.url));
  if (!response.ok) throw new Error("Project data could not be loaded: " + response.status);
  const projects = await response.json();
  if (!Array.isArray(projects)) throw new Error("Invalid project catalogue");
  return projects;
}

export function renderProjects(projects) {
  document.getElementById("cards").innerHTML=projects.map((p,i)=>`
    <article class="card rv${p.wide?" wide":""}" data-cat="${p.cat}" style="transition-delay:${(i%2)*80}ms">
      <div class="card-head">
        <span class="card-badge">${p.badge}</span>
        <h3>${p.title}</h3>
        <p class="k">${p.sub}</p>
      </div>
      ${p.metrics?.length?`<div class="project-metrics" aria-label="Project metrics">${p.metrics.map(m=>`<div class="project-metric"><b>${m.value}</b><span>${m.label}</span></div>`).join("")}</div>`:""}
      <ul>${p.bullets.map(x=>`<li>${x}</li>`).join("")}</ul>
      <div class="tags">${p.tags.map(x=>`<i>${x}</i>`).join("")}</div>
      <div class="card-actions">
        <button class="card-btn" type="button" data-open="${i}">Architecture &amp; Details <span>→</span></button>
        <span class="card-links">
          ${p.live?`<a class="card-live" href="${p.live}" target="_blank" rel="noopener"><i></i>Live Demo <span>↗</span></a>`:""}
          ${p.apk?`<a class="card-live" href="${p.apk}">⬇ Download APK</a>`:""}
          <a class="card-link" href="https://github.com/ChiragRaut45/${p.repo}" target="_blank" rel="noopener">GitHub <span>↗</span></a>
        </span>
      </div>
    </article>
  `).join("");
}

export function initProjectFilters() {
  const fb=document.querySelectorAll(".filters button");
  fb.forEach(b=>b.onclick=()=>{
    fb.forEach(x=>x.classList.toggle("on",x===b));
    document.querySelectorAll("#cards .card").forEach((c,idx)=>{
      const hide=b.dataset.f!=="all"&&c.dataset.cat!==b.dataset.f;
      c.classList.toggle("hide",hide);
      c.classList.remove("pop");
      if(!hide){
        void c.offsetWidth;
        c.style.animationDelay=`${(idx%3)*60}ms`;
        c.classList.add("pop");
      }
    });
  });
}
