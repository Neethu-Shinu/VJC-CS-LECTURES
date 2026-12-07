const C=CONFIG,F=C.faculty,$=s=>document.querySelector(s);
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[x,v]of Object.entries(a))x.startsWith("on")?e[x]=v:e.setAttribute(x,v);k.flat().forEach(c=>e.append(c?.nodeType?c:document.createTextNode(c??"")));return e};
const get=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u+" → "+r.status);return r.json()});
const getT=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u+" → "+r.status);return r.text()});
const page=document.body.dataset.page, main=$("main");
const pages=[["index.html","Home"],["subjects.html","Subjects"],["archive.html","Academic Archive"],["profile.html","Faculty Profile"],["profile.html#contact","Contact"]];
document.title=C.siteTitle+" | "+(document.body.dataset.title||"");
function chrome(){
  const t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light");document.documentElement.dataset.theme=t;
  const logo=h("img",{src:C.college.logo,alt:C.college.short+" logo",onerror:function(){this.remove()}});
  const nav=h("nav",{id:"nav"},pages.map(([u,l])=>h("a",{href:u,class:u.split("#")[0]==location.pathname.split("/").pop()&&!u.includes("#")?"on":""},l)),
    h("button",{class:"btn o","aria-label":"Toggle dark mode",onclick:()=>{const n=document.documentElement.dataset.theme=="dark"?"light":"dark";document.documentElement.dataset.theme=n;localStorage.setItem("theme",n)}},"◐"));
  $("header").append(h("div",{class:"bar"},h("a",{class:"brand",href:"index.html"},logo,C.siteTitle),h("button",{id:"menu",class:"btn o","aria-label":"Menu",onclick:()=>nav.classList.toggle("open")},"☰"),nav));
  $("footer").append(h("p",{},"© "+new Date().getFullYear()+" "+F.name+" · "+C.college.name+" · ",h("a",{href:C.college.website,target:"_blank",rel:"noopener"},"vjcet.org")),h("p",{},h("a",{href:"mailto:"+F.email},F.email)));
}
const icon=e=>({pdf:"📕",doc:"📘",docx:"📘",ppt:"📙",pptx:"📙",md:"📝",txt:"📄",zip:"🗜️",csv:"📊",xls:"📊",xlsx:"📊",jpg:"🖼️",jpeg:"🖼️",png:"🖼️",webp:"🖼️"}[e]||"💻");
const ext=f=>f.split(".").pop().toLowerCase(), CODE=["py","c","cpp","java","js","sql"], IMG=["jpg","jpeg","png","webp"];
const uniq=a=>[...new Set(a)];
async function loadIndex(){return (await get("materials/academic-index.json")).subjects}
async function count(s){try{const m=await get(s.path+"materials.json");return m.materials.length}catch{return 0}}
function card(s){const c=h("div",{class:"card"},h("h3",{},s.name),s.code?h("p",{},"Code: "+s.code):"",
  h("p",{},[s.academicYear,s.branch,s.semester].map(x=>h("span",{class:"tag"},x))),h("p",{},(s.modules||"")+" modules · ",h("span",{},"… resources")),
  h("a",{class:"btn",href:"subject.html?id="+encodeURIComponent(s.id)},"View Subject"));
  count(s).then(n=>c.querySelector("p:nth-of-type(3) span").textContent=n+" resources");return c}
function list(subs,box){box.replaceChildren(...(subs.length?subs.map(card):[h("div",{class:"empty"},"No subjects found.")]))}
function filterUI(subs){
  const sel=(id,l)=>h("select",{id,"aria-label":l});const y=sel("fy","Academic year"),b=sel("fb","Branch"),s=sel("fs","Semester"),q=h("input",{type:"search",placeholder:"Search subjects…","aria-label":"Search"}),box=h("div",{class:"grid"});
  const fill=(el,l,v)=>{const c=el.value;el.replaceChildren(h("option",{value:""},"All "+l),...uniq(v).sort().map(x=>h("option",{value:x},x)));el.value=v.includes(c)?c:""};
  const run=()=>{fill(b,"branches",subs.filter(x=>!y.value||x.academicYear==y.value).map(x=>x.branch));
    fill(s,"semesters",subs.filter(x=>(!y.value||x.academicYear==y.value)&&(!b.value||x.branch==b.value)).map(x=>x.semester));
    list(subs.filter(x=>(!y.value||x.academicYear==y.value)&&(!b.value||x.branch==b.value)&&(!s.value||x.semester==s.value)&&(x.name+(x.code||"")).toLowerCase().includes(q.value.toLowerCase())),box)};
  fill(y,"years",subs.map(x=>x.academicYear));[y,b,s].forEach(e=>e.onchange=run);q.oninput=run;run();
  return[h("div",{class:"filters"},y,b,s,q),box]}
async function home(){
  const subs=await loadIndex(),cur=subs.filter(s=>s.academicYear==C.currentAcademicYear);
  main.append(h("section",{class:"hero"},h("div",{},h("p",{class:"w"},C.welcome),h("h1",{},F.name),h("p",{},F.designation+" · Department of "+F.department),h("p",{},C.college.name+" ("+C.college.short+")"),
    F.biography?h("p",{},F.biography):"",F.expertise.length?h("p",{},F.expertise.map(e=>h("span",{class:"tag"},e))):"",
    h("p",{},h("a",{class:"btn",href:"subjects.html"},"Browse Subjects")," ",h("a",{class:"btn o",href:"archive.html"},"Archive")," ",h("a",{class:"btn o",href:"profile.html"},"Profile")," ",h("a",{class:"btn o",href:C.college.website,target:"_blank",rel:"noopener"},"College Website"))),photo()),
    h("h2",{},"Currently handled subjects · "+C.currentAcademicYear),h("div",{class:"grid"}));
  list(cur,main.lastChild)}
function photo(){return h("img",{class:"photo",src:F.photo,alt:F.name,onerror:function(){this.replaceWith(h("div",{class:"photo","aria-label":"Photo placeholder"},F.name.split(" ").map(w=>w[0]).join("")))}})}
async function catalog(arch){
  let subs=await loadIndex();subs=subs.filter(s=>arch?s.academicYear<C.currentAcademicYear:true);
  main.append(h("h1",{},arch?"Academic Archive":"Subjects"),h("p",{},arch?"Previous academic years.":"All subjects by year, branch and semester."),...(subs.length?filterUI(subs):[h("div",{class:"empty"},"Nothing archived yet. Subjects from years before "+C.currentAcademicYear+" will appear here.")]))}
async function subject(){
  const id=new URLSearchParams(location.search).get("id"),s=(await loadIndex()).find(x=>x.id==id);
  if(!s)return main.append(h("div",{class:"err"},"Subject not found. ",h("a",{href:"subjects.html"},"Back to subjects")));
  const[info,mat]=await Promise.all([get(s.path+"subject.json"),get(s.path+"materials.json")]);
  document.title=info.name+" | "+C.siteTitle;const all=mat.materials,q=h("input",{type:"search",placeholder:"Search materials…","aria-label":"Search materials"}),box=h("div",{});
  const dlg=h("dialog",{},h("div",{id:"pv"}),h("p",{},h("button",{class:"btn",onclick:()=>dlg.close()},"Close")));
  const row=m=>{const e=ext(m.file),u=s.path+m.file;return h("div",{class:"m"},h("div",{},icon(e)+" ",h("strong",{},m.title)," ",h("span",{class:"tag"},"."+e),h("span",{class:"tag"},m.category),m.description?h("br"):"",m.description?h("small",{},m.description):""),
    h("div",{},["pdf","md","txt",...CODE,...IMG].includes(e)?h("button",{class:"btn o",onclick:()=>preview(u,e,dlg)},"Preview"):""," ",h("a",{class:"btn",href:u,download:""},"Download")))};
  const draw=()=>{const t=q.value.toLowerCase(),f=all.filter(m=>(m.title+m.category+(m.description||"")).toLowerCase().includes(t));
    const parts=(info.modules||[]).map(md=>{const ms=f.filter(m=>m.module==md.id);return ms.length||!t?h("details",{open:!!t||md==info.modules[0]},h("summary",{},md.title+" ("+ms.length+")"),...(ms.length?ms.map(row):[h("p",{class:"empty"},"No materials yet.")])):""});
    const g=f.filter(m=>!m.module);if(g.length)parts.push(h("details",{open:true},h("summary",{},"General resources ("+g.length+")"),...g.map(row)));
    box.replaceChildren(...(f.length||!t?parts:[h("div",{class:"empty"},"No matching materials.")]))};
  q.oninput=draw;
  main.append(h("p",{class:"crumbs"},h("a",{href:"index.html"},"Home")," › ",h("a",{href:"subjects.html"},"Subjects")," › "+s.academicYear+" › "+s.branch+" › "+s.semester+" › "+info.name),
    h("h1",{},info.name),h("p",{},[s.academicYear,s.branch,s.semester,(info.modules||[]).length+" modules"].map(x=>h("span",{class:"tag"},x))),
    info.code?h("p",{},"Subject code: "+info.code):"",info.scheme?h("p",{},"Scheme: "+info.scheme):"",info.description?h("p",{},info.description):"",
    h("p",{},h("button",{class:"btn o",onclick:()=>navigator.clipboard?.writeText(location.href)},"Copy share link")," Bookmark with Ctrl/Cmd+D."),q,box,dlg);draw()}
async function preview(u,e,dlg){const pv=$("#pv");pv.replaceChildren(h("p",{},"Loading…"));dlg.showModal();
  try{pv.replaceChildren(e=="pdf"?h("iframe",{src:u,title:"PDF preview"}):IMG.includes(e)?h("img",{src:u,alt:"Preview"}):h("pre",{},await getT(u)))}catch(x){pv.replaceChildren(h("div",{class:"err"},x.message))}}
function profile(){
  const sec=(t,c)=>c?h("section",{class:"card",style:"margin:1rem 0"},h("h2",{},t),c):"";
  main.append(h("section",{class:"hero"},h("div",{},h("h1",{},F.name),h("p",{},F.designation+" · "+F.department+" Department"),h("p",{},F.qualification+" · "+F.experience+" of teaching experience"),h("p",{},C.college.name)),photo()),
    sec("Biography",F.biography&&h("p",{},F.biography)),sec("Areas of Expertise",F.expertise.length&&h("p",{},F.expertise.map(e=>h("span",{class:"tag"},e)))),
    sec("Research Interests",F.research.length&&h("ul",{},F.research.map(e=>h("li",{},e)))),sec("Publications",F.publications.length&&h("ul",{},F.publications.map(e=>h("li",{},e)))),
    sec("Achievements",F.achievements.length&&h("ul",{},F.achievements.map(e=>h("li",{},e)))),sec("Professional Links",F.links.length&&h("p",{},F.links.map(l=>h("a",{class:"btn o",href:l.url,target:"_blank",rel:"noopener"},l.label)))),
    h("section",{class:"card",id:"contact"},h("h2",{},"Contact"),h("p",{},h("a",{href:"mailto:"+F.email},F.email))))}
chrome();main.append(h("p",{id:"ld",class:"empty"},"Loading…"));
({home,subjects:()=>catalog(0),archive:()=>catalog(1),subject,profile})[page]().then(()=>$("#ld")?.remove()).catch(e=>{$("#ld")?.remove();main.append(h("div",{class:"err"},"Could not load data: "+e.message+". Serve the site over HTTP (see README)."))});
