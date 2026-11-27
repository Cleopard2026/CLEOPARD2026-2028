/* ====== DONNÉES MODIFIABLES (valeurs de démonstration) ====== */
const CHIFFRES=[["Composants utilisés",0],["Fonctionnalités développées",2],["Tests réalisés",8],["Étapes du projet",1]];
const NEWS=[
 {id:1,date:"2026-11-10",cat:"Conception",titre:"Avancement de la conception mécanique",desc:"Le châssis passe en phase de validation.",texte:"La structure mécanique a été revue. Les dimensions et les points de fixation sont en cours de validation. (Texte de démonstration, à remplacer.)"},
 {id:2,date:"2026-11-03",cat:"Programmation",titre:"Nouvelle fonctionnalité : déplacement autonome",desc:"Premier programme de navigation.",texte:"Un premier algorithme de déplacement a été développé. (Texte de démonstration.)"},
 {id:3,date:"2026-10-27",cat:"Tests",titre:"Série de tests des capteurs",desc:"Vérification des mesures de distance.",texte:"Les capteurs ont été testés dans plusieurs conditions. Les résultats sont à compléter."},
 {id:4,date:"2026-10-20",cat:"Améliorations",titre:"Corrections de l'alimentation",desc:"Stabilisation de la tension.",texte:"Des corrections ont été apportées au circuit d'alimentation. (Démonstration.)"},
 {id:5,date:"2026-10-12",cat:"Conception",titre:"Choix de l'architecture électronique",desc:"Schéma général validé.",texte:"L'architecture électronique a été définie. (Démonstration.)"},
 {id:6,date:"2026-10-05",cat:"Tests",titre:"Tests des actionneurs",desc:"Essais des moteurs.",texte:"Les moteurs ont été testés à vide puis en charge. (Démonstration.)"},
 {id:7,date:"2026-09-28",cat:"Résultats",titre:"Présentation des premiers résultats",desc:"Point d'étape du projet.",texte:"Présentation intermédiaire du projet. (Démonstration.)"},
 {id:8,date:"2026-09-15",cat:"Programmation",titre:"Mise en place de l'environnement de développement",desc:"Outils et bibliothèques installés.",texte:"L'environnement logiciel est prêt. (Démonstration.)"}
];
const DOCS=[
 {cat:"Cahier des charges",titre:"Cahier des charges du projet",desc:"Besoins, contraintes et objectifs.",fmt:"PDF",f:"docs/cahier-des-charges.pdf"},
 {cat:"Schémas électroniques",titre:"Schéma électronique général",desc:"Câblage des composants.",fmt:"PDF",f:"docs/schema-electronique.pdf"},
 {cat:"Documentation technique",titre:"Documentation technique du robot",desc:"Description détaillée des sous-systèmes.",fmt:"PDF",f:"docs/documentation-technique.pdf"},
 {cat:"Programmes",titre:"Programme principal",desc:"Code de commande du robot.",fmt:"INO",f:"docs/programme-principal.ino"},
 {cat:"Notices des composants",titre:"Notice du microcontrôleur",desc:"Fiche constructeur.",fmt:"PDF",f:"docs/notice-microcontroleur.pdf"},
 {cat:"Comptes rendus de tests",titre:"Compte rendu des tests capteurs",desc:"Protocole et mesures.",fmt:"PDF",f:"docs/cr-tests-capteurs.pdf"},
 {cat:"Rapports de projet",titre:"Rapport d'avancement",desc:"Bilan intermédiaire.",fmt:"PDF",f:"docs/rapport-avancement.pdf"}
];
const TECH=[
 ["programmation","Programmation","Piloter le comportement du robot.","Le code lit les capteurs, applique une logique et commande les moteurs en boucle.","Programme de commande des déplacements.","Souplesse, mises à jour faciles.","Dépend de la qualité des tests."],
 ["electronique","Électronique","Relier et alimenter les composants.","Cartes, régulateurs et pilotes de puissance assurent le lien entre calcul et mouvement.","Câblage des moteurs, capteurs et alimentation.","Fiabilité, modularité.","Risque de court-circuit, câblage à soigner."],
 ["microcontroleurs","Microcontrôleurs","Unité de calcul embarquée.","Le microcontrôleur exécute le programme et gère les entrées/sorties.","Cerveau du robot (modèle à renseigner).","Faible coût et consommation.","Puissance de calcul limitée."],
 ["communication","Communication","Échanger des données.","Liaisons série, Bluetooth ou Wi-Fi selon le besoin.","Télécommande et retour d'informations.","Contrôle à distance.","Portée limitée, interférences."],
 ["capteurs","Capteurs","Percevoir l'environnement.","Un capteur convertit une grandeur physique en signal électrique.","Détection d'obstacles, mesures.","Autonomie accrue.","Bruit de mesure, étalonnage."],
 ["ia","Intelligence artificielle","Prendre des décisions adaptées.","Des algorithmes analysent les données pour choisir une action.","Piste d'amélioration (à préciser).","Adaptabilité.","Demande des ressources et des données."]
];
const ROBOT=[
 ["presentation","Présentation du robot","Vue d'ensemble : robot mobile pédagogique, conçu pour étudier la mécanique, l'électronique et la programmation."],
 ["structure","Structure mécanique","Châssis, roues et fixations assurant la rigidité et la mobilité."],
 ["electronique","Architecture électronique","Le microcontrôleur centralise les capteurs et pilote les actionneurs via des interfaces de puissance."],
 ["alimentation","Alimentation","Une source d'énergie et un régulateur fournissent les tensions nécessaires à chaque sous-système."],
 ["capteurs","Capteurs","Ils mesurent l'environnement (distance, ligne, etc.) et renvoient les données au microcontrôleur."],
 ["actionneurs","Actionneurs","Moteurs et dispositifs qui transforment les ordres en mouvements."],
 ["fonctionnement","Fonctionnement général","Cycle : acquisition des mesures, traitement, commande, vérification."]
];
const PROJET=[["presentation","Présentation générale"],["objectifs","Objectifs"],["cahier","Cahier des charges"],["problematique","Problématique"],["etapes","Étapes de développement"],["organisation","Organisation du travail"],["resultats","Résultats attendus"]];
const MENU=[
 ["ACCUEIL","index.html"],
 ["LE PROJET","projet.html",PROJET.map(r=>[r[1],"?p="+r[0]])],
 ["LE ROBOT","robot.html",ROBOT.map(r=>[r[1],"?p="+r[0]])],
 ["TECHNOLOGIES","technologies.html",TECH.map(t=>[t[1],"?p="+t[0]])],
 ["NOS RÉALISATIONS","realisations.html"],
 ["ACTUALITÉS","actualites.html"],
 ["DOCUMENTATION","documentation.html"],
 ["CONTACT","contact.html"]
];
const $=s=>document.querySelector(s);
const fdate=d=>new Date(d).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"});
const page=(location.pathname.split("/").pop()||"index.html");

/* ====== HEADER / FOOTER ====== */
function header(){
 const li=MENU.map(m=>{
  const act=(m[1]===page||(page==="actualite.html"&&m[1]==="actualites.html"))?"active":"";
  const sub=m[2]?`<ul class="dropdown">${m[2].map(s=>`<li><a href="${m[1]+s[1]}">${s[0]}</a></li>`).join("")}</ul>`:"";
  return `<li><a class="${act}" href="${m[1]}">${m[0]}</a>${sub}</li>`}).join("");
 $("#site-header").outerHTML=`<header class="site-header"><div class="container header-in">
 <a class="logo" href="index.html"><strong>PROJET CLEOPARD</strong><span>Innovation, technologie et robotique</span></a>
 <button class="burger" aria-label="Menu">☰</button><nav class="nav"><ul>${li}</ul></nav></div></header>`;
 $(".burger").onclick=()=>$(".nav").classList.toggle("open");
 document.querySelectorAll(".nav>ul>li").forEach(l=>{
  const a=l.querySelector("a");
  if(l.querySelector(".dropdown"))a.addEventListener("click",e=>{
   if(innerWidth<=1000&&!l.classList.contains("open")){e.preventDefault();l.classList.add("open")}})});
}
function footer(){
 $("#site-footer").outerHTML=`<footer class="footer"><div class="container"><div class="fgrid">
 <div><h3>PROJECT CLEOPARD</h3><p>Projet pédagogique de conception, de montage et de programmation d'un robot intelligent.</p></div>
 <div><h3>Navigation</h3><ul><li><a href="projet.html">Le projet</a></li><li><a href="robot.html">Le robot</a></li><li><a href="technologies.html">Technologies</a></li><li><a href="realisations.html">Réalisations</a></li></ul></div>
 <div><h3>Liens utiles</h3><ul><li><a href="actualites.html">Actualités</a></li><li><a href="documentation.html">Documentation</a></li><li><a href="contact.html">Contact</a></li><li><a href="mentions-legales.html">Mentions légales</a></li></ul></div>
 <div><h3>Coordonnées</h3><p>Groupe : <em>Katharina Grare,Nolan Delaloy,Valentin Lorot Petit,Ilian Buchaniec</em><br>E-mail : <em>kgrare@lyceejacquesprevert.fr</em><br>Date projet : <em>2026-2028</em></p></div></div>
 <div class="copy">© ${new Date().getFullYear()} PROJECT CLEOPARD – Tous droits réservés</div></div></footer><button id="top" title="Haut de page">↑</button>`;
 const t=$("#top");t.onclick=()=>scrollTo({top:0,behavior:"smooth"});
 addEventListener("scroll",()=>t.style.display=scrollY>300?"block":"none");
}

/* ====== ACCUEIL ====== */
function newsCard(n){return `<article class="card"><div class="meta">${fdate(n.date)}<span class="tag">${n.cat}</span></div><h3>${n.titre}</h3><p>${n.desc}</p><a class="more" href="actualite.html?id=${n.id}">Consulter →</a></article>`}
function stats(){const e=$("#stats");if(!e)return;
 e.innerHTML=CHIFFRES.map(c=>`<div class="stat"><b data-n="${c[1]}">0</b>${c[0]}</div>`).join("");
}
function home(){const e=$("#newsHome");if(e)e.innerHTML=NEWS.slice(0,3).map(newsCard).join("")}

/* ====== ACTUALITÉS ====== */
function news(){const e=$("#newsList");if(!e)return;
 const cats=["Toutes",...new Set(NEWS.map(n=>n.cat))];let cat="Toutes",p=1;const SIZE=3;
 function draw(){
  const L=NEWS.filter(n=>cat==="Toutes"||n.cat===cat),pages=Math.ceil(L.length/SIZE);
  $("#filters").innerHTML=cats.map(c=>`<button class="${c===cat?"on":""}">${c}</button>`).join("");
  $("#filters").querySelectorAll("button").forEach(b=>b.onclick=()=>{cat=b.textContent;p=1;draw()});
  e.innerHTML=L.slice((p-1)*SIZE,p*SIZE).map(newsCard).join("");
  $("#pager").innerHTML=Array.from({length:pages},(_, i)=>`<button class="${i+1===p?"on":""}">${i+1}</button>`).join("");
  $("#pager").querySelectorAll("button").forEach((b,i)=>b.onclick=()=>{p=i+1;draw()})}
 draw()}
function newsDetail(){const e=$("#newsDetail");if(!e)return;
 const n=NEWS.find(x=>x.id==new URLSearchParams(location.search).get("id"))||NEWS[0];
 document.title=n.titre;
 e.innerHTML=`<div class="meta">${fdate(n.date)}<span class="tag">${n.cat}</span></div><h1>${n.titre}</h1><p><strong>${n.desc}</strong></p><p>${n.texte}</p><a class="btn" href="actualites.html">← Retour aux actualités</a>`}

/* ====== DOCUMENTATION ====== */
function docs(){const e=$("#docs");if(!e)return;
 const cats=["Toutes",...new Set(DOCS.map(d=>d.cat))];let cat="Toutes";
 function draw(){
  const q=$("#q").value.toLowerCase();
  $("#dfilters").innerHTML=cats.map(c=>`<button class="${c===cat?"on":""}">${c}</button>`).join("");
  $("#dfilters").querySelectorAll("button").forEach(b=>b.onclick=()=>{cat=b.textContent;draw()});
  const L=DOCS.filter(d=>(cat==="Toutes"||d.cat===cat)&&(d.titre+d.desc+d.cat).toLowerCase().includes(q));
  e.innerHTML=L.length?L.map(d=>`<div class="doc"><div><h3>${d.titre}</h3><p>${d.desc}</p><span class="tag" style="margin:6px 0 0">${d.cat}</span><span class="tag">${d.fmt}</span></div><div><a class="btn" href="${d.f}" target="_blank">Consulter</a><a class="btn light" style="color:var(--blue);border-color:var(--blue)" href="${d.f}" download>Télécharger</a></div></div>`).join(""):"<p>Aucun document trouvé.</p>"}
 $("#q").oninput=draw;draw()}

/* ====== TECHNOLOGIES / ROBOT ====== */
function tech(){const e=$("#tech");if(!e)return;
 e.innerHTML=TECH.map(t=>`<section class="block" id="${t[0]}"><h2 class="section-title">${t[1]}</h2>
 <div class="grid two"><div class="card"><h3>Rôle dans le projet</h3><p>${t[2]}</p></div><div class="card"><h3>Fonctionnement</h3><p>${t[3]}</p></div>
 <div class="card"><h3>Utilisation sur le robot</h3><p>${t[4]}</p></div><div class="card"><h3>Avantages / Limites</h3><p><strong>+</strong> ${t[5]}<br><strong>−</strong> ${t[6]}</p></div></div></section>`).join("")}
function robot(){const e=$("#robotSections");if(!e)return;
 e.innerHTML=ROBOT.map(r=>`<section class="block" id="${r[0]}"><h2 class="section-title">${r[1]}</h2><p>${r[2]}</p>
 <div class="table-wrap"><table><tr><th>Composant</th><th>Caractéristiques</th><th>Fonction</th><th>Connexion</th></tr>
 <tr><td contenteditable>Référence à renseigner</td><td contenteditable>À renseigner</td><td contenteditable>À renseigner</td><td contenteditable>À renseigner</td></tr>
 <tr><td contenteditable>Référence à renseigner</td><td contenteditable>À renseigner</td><td contenteditable>À renseigner</td><td contenteditable>À renseigner</td></tr></table></div></section>`).join("")}

/* ====== SOUS-PAGES (?p=nom) : n'affiche que la section demandée ====== */
function sousPages(){
 const p=new URLSearchParams(location.search).get("p");if(!p)return;
 const all=document.querySelectorAll("main section.block");
 const cible=document.querySelector('main section.block[id="'+p+'"]');
 if(!all.length||!cible)return;
 all.forEach(s=>{if(s!==cible)s.style.display="none"});
 const t=cible.querySelector("h2");
 const bc=document.querySelector(".breadcrumb .container");
 if(t&&bc)bc.innerHTML+=` <span>›</span> ${t.textContent}`;
 if(t)document.title=t.textContent+" – ROBOT PROJECT";
 const c=document.querySelector("main .section .container");
 if(c)c.insertAdjacentHTML("afterbegin",`<p><a class="btn" href="${page}">← Voir toute la page</a></p>`);
}

/* ====== COLORATION CODE ====== */
function highlight(){document.querySelectorAll("pre code").forEach(c=>{
 let t=c.textContent.replace(/&/g,"&amp;").replace(/</g,"&lt;");
 t=t.replace(/(\/\/.*)|\b(void|int|if|else|while|for|return|const|float)\b|\b(\d+)\b|("[^"]*")/g,(m,a,b,n,s)=>a?`<span class="c">${a}</span>`:b?`<span class="k">${b}</span>`:n?`<span class="n">${n}</span>`:`<span class="s">${s}</span>`);
 c.innerHTML=t})}

/* ====== MESSAGES (base de données) ======
   Pour recevoir les messages sur la page admin, renseigner ces 2 lignes (voir supabase-setup.sql).
   Tant qu'elles sont vides, le site fonctionne en "mode local" (mailto + stockage dans ce navigateur). */
const SUPABASE_URL="";
const SUPABASE_KEY="";
const HASH_LOCAL="a7a0735d0c6993489ed3c7dc353dc82608976c9d5485356992391ff7a26a344f";
const dbActive=()=>!!(SUPABASE_URL&&SUPABASE_KEY);
const LS_MSG="cleo_messages";
const lsGet=()=>{try{return JSON.parse(localStorage.getItem(LS_MSG)||"[]")}catch(e){return[]}};
const lsSet=a=>{try{localStorage.setItem(LS_MSG,JSON.stringify(a))}catch(e){}};
async function sha(t){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
async function rest(chemin,corps,prefer){
 const h={"apikey":SUPABASE_KEY,"Content-Type":"application/json"};
 if(SUPABASE_KEY.startsWith("eyJ"))h.Authorization="Bearer "+SUPABASE_KEY;
 if(prefer)h.Prefer=prefer;
 const r=await fetch(SUPABASE_URL.replace(/\/$/,"")+"/rest/v1/"+chemin,{method:"POST",headers:h,body:JSON.stringify(corps)});
 const t=await r.text();
 if(!r.ok)throw new Error(t||("HTTP "+r.status));
 return t?JSON.parse(t):null}
const DB={
 async envoyer(m){
  if(dbActive()){await rest("messages",m,"return=minimal");return}
  const a=lsGet();a.unshift({...m,id:Date.now(),created_at:new Date().toISOString(),lu:false});lsSet(a)},
 async liste(code){
  if(dbActive())return await rest("rpc/admin_lister",{code});
  return lsGet()},
 async lu(code,id,v){
  if(dbActive()){await rest("rpc/admin_maj",{code,mid:id,nouveau_lu:v});return}
  lsSet(lsGet().map(m=>m.id===id?{...m,lu:v}:m))},
 async supprimer(code,id){
  if(dbActive()){await rest("rpc/admin_suppr",{code,mid:id});return}
  lsSet(lsGet().filter(m=>m.id!==id))},
 async verifier(code){
  if(dbActive()){
   try{await rest("rpc/admin_lister",{code});return true}
   catch(e){if(/code invalide/i.test(e.message))return false;throw e}}
  return (await sha("cleopard-"+code))===HASH_LOCAL}
};
async function envoyerMail(m){
 try{
  const r=await fetch("https://formsubmit.co/ajax/"+MAIL_DEST,{method:"POST",
   headers:{"Content-Type":"application/json","Accept":"application/json"},
   body:JSON.stringify({nom:m.nom,prenom:m.prenom,email:m.email,sujet:m.sujet,message:m.message,
    _subject:"[CLEOPARD] "+m.sujet,_template:"table",_captcha:"false"})});
  const j=await r.json();
  return r.ok&&String(j.success)==="true"}
 catch(e){return false}}
function allerA(url){
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){location.href=url;return}
 document.documentElement.classList.add("leaving");setTimeout(()=>{location.href=url},720)}

/* ====== CONTACT ====== */
const MAIL_DEST="kgrare@lyceejacquesprevert.fr";
function contact(){const f=$("#contactForm");if(!f)return;
 f.onsubmit=async e=>{e.preventDefault();let ok=true;
  f.querySelectorAll(".err").forEach(x=>x.textContent="");
  const err=(n,m)=>{f.querySelector(`[data-e=${n}]`).textContent=m;ok=false};
  ["nom","prenom","sujet","message"].forEach(n=>{if(!f[n].value.trim())err(n,"Champ obligatoire.")});
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value))err("email","Adresse e-mail invalide.");
  if(!f.consent.checked)err("consent","Votre consentement est requis.");
  if(!ok)return;
  const btn=f.querySelector("button[type=submit]"),conf=$("#confirm"),label=btn.textContent;
  const m={nom:f.nom.value.trim(),prenom:f.prenom.value.trim(),email:f.email.value.trim(),sujet:f.sujet.value.trim(),message:f.message.value.trim()};
  btn.disabled=true;btn.textContent="Envoi en cours...";conf.style.display="none";
  try{
   const mailOk=await envoyerMail(m);
   let baseOk=false;
   try{await DB.envoyer(m);baseOk=true}catch(e){}
   const envoye=mailOk||(dbActive()&&baseOk);
   if(!envoye&&dbActive())throw new Error("echec");
   conf.style.cssText="";
   conf.textContent=envoye?"Merci ! Votre message a bien été envoyé.":"Merci ! Votre application de messagerie s'ouvre avec votre message : cliquez sur « Envoyer » dans celle-ci pour l'adresser à notre équipe.";
   conf.style.display="block";
   if(!envoye){
    const corps="Nom : "+m.nom+"\r\nPrénom : "+m.prenom+"\r\nE-mail : "+m.email+"\r\n\r\n"+m.message;
    window.location.href="mailto:"+MAIL_DEST+"?subject="+encodeURIComponent("[CLEOPARD] "+m.sujet)+"&body="+encodeURIComponent(corps)}
   f.reset()}
  catch(e){conf.textContent="Désolé, l'envoi a échoué. Veuillez réessayer plus tard.";conf.style.cssText="display:block;background:#fdecea;border-left-color:#c62828"}
  finally{btn.disabled=false;btn.textContent=label}}}

/* ====== ANIMATIONS ====== */
function animations(){
 const reduit=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const root=document.documentElement;

 /* 1. Transition de page : la vague se referme puis on change de page */
 addEventListener("pageshow",e=>{if(e.persisted)root.classList.remove("leaving")});
 document.addEventListener("click",e=>{
  const a=e.target.closest&&e.target.closest("a[href]");
  if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  if((a.target&&a.target!=="_self")||a.hasAttribute("download")||reduit)return;
  const u=new URL(a.href,location.href);
  if(!/^https?:$/.test(u.protocol)||u.origin!==location.origin)return;
  if(u.pathname===location.pathname&&u.search===location.search)return;
  e.preventDefault();
  root.classList.add("leaving");
  setTimeout(()=>{location.href=u.href},720)});

 /* 2. Barre de progression + en-tête qui se réduit */
 const bar=document.createElement("div");bar.id="progress";document.body.appendChild(bar);
 const hd=$(".site-header");
 const onScroll=()=>{const m=root.scrollHeight-innerHeight;
  bar.style.transform="scaleX("+(m>0?scrollY/m:0)+")";
  if(hd)hd.classList.toggle("scrolled",scrollY>40)};
 addEventListener("scroll",onScroll,{passive:true});onScroll();

 /* 3. Apparition des éléments au défilement */
 const SEL=".section-title,.card,.stat,.doc,.step,.note,.table-wrap,.fgrid>div,.block>p,.block>ul,.block pre,.search,.filters,.field,.msg,.pin-box";
 root.classList.add("boot");setTimeout(()=>root.classList.remove("boot"),2200);
 const io=new IntersectionObserver(es=>es.forEach(en=>{
  if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}}),
  {threshold:.12,rootMargin:"0px 0px -5% 0px"});
 const vus=new WeakSet();
 const ajoute=el=>{
  if(vus.has(el)||el.closest(".hero"))return;vus.add(el);
  const freres=[...el.parentElement.children].filter(x=>x.matches(SEL));
  el.style.setProperty("--d",Math.min(freres.indexOf(el),6)*.09+"s");
  el.classList.add("reveal");io.observe(el)};
 const scanne=n=>{if(n.nodeType!==1)return;if(n.matches(SEL))ajoute(n);n.querySelectorAll(SEL).forEach(ajoute)};
 scanne(document.body);
 new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(scanne))).observe(document.body,{childList:true,subtree:true});

 /* 4. Chiffres clés : compteur animé */
 const cnt=new IntersectionObserver(es=>es.forEach(en=>{
  if(!en.isIntersecting)return;cnt.unobserve(en.target);
  const b=en.target,n=+b.dataset.n;
  if(reduit||!n){b.textContent=n;return}
  const t0=performance.now(),dur=1500;
  const pas=t=>{const p=Math.min((t-t0)/dur,1);b.textContent=Math.round(n*(1-Math.pow(1-p,3)));
   if(p<1)requestAnimationFrame(pas);else b.classList.add("done")};
  requestAnimationFrame(pas)}),{threshold:.6});
 document.querySelectorAll(".stat b[data-n]").forEach(b=>cnt.observe(b));

 /* 5. Cartes : relief 3D et lumière qui suit la souris */
 if(!reduit&&matchMedia("(hover:hover)").matches){
  document.addEventListener("mousemove",e=>{
   const c=e.target.closest&&e.target.closest(".card,.stat");if(!c)return;
   const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   c.style.setProperty("--mx",(x*100)+"%");c.style.setProperty("--my",(y*100)+"%");
   c.style.setProperty("--rx",((.5-y)*7).toFixed(2)+"deg");c.style.setProperty("--ry",((x-.5)*9).toFixed(2)+"deg")},{passive:true});
  document.addEventListener("mouseout",e=>{
   const c=e.target.closest&&e.target.closest(".card,.stat");
   if(c&&!c.contains(e.relatedTarget)){c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")}})}

 /* 6. Hero : réseau de points animé (réagit à la souris) */
 const hero=$(".hero");
 if(hero&&!reduit){
  const cv=document.createElement("canvas");cv.className="hero-net";hero.prepend(cv);
  const ctx=cv.getContext("2d"),souris={x:-999,y:-999};let W=0,H=0,P=[],vis=true;
  const taille=()=>{W=cv.width=hero.offsetWidth;H=cv.height=hero.offsetHeight;
   P=Array.from({length:Math.min(Math.round(W*H/16000),90)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45}))};
  taille();addEventListener("resize",taille);
  hero.addEventListener("mousemove",e=>{const r=hero.getBoundingClientRect();souris.x=e.clientX-r.left;souris.y=e.clientY-r.top});
  hero.addEventListener("mouseleave",()=>{souris.x=-999});
  new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(hero);
  const trait=(x1,y1,x2,y2,c)=>{ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
  const boucle=()=>{requestAnimationFrame(boucle);if(!vis||document.hidden)return;
   ctx.clearRect(0,0,W,H);
   for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    ctx.beginPath();ctx.arc(p.x,p.y,1.8,0,6.283);ctx.fillStyle="rgba(255,255,255,.75)";ctx.fill()}
   for(let i=0;i<P.length;i++){
    for(let j=i+1;j<P.length;j++){const dx=P[i].x-P[j].x,dy=P[i].y-P[j].y,d=dx*dx+dy*dy;
     if(d<14400)trait(P[i].x,P[i].y,P[j].x,P[j].y,"rgba(180,215,255,"+(.38*(1-d/14400))+")")}
    const dx=P[i].x-souris.x,dy=P[i].y-souris.y,d=dx*dx+dy*dy;
    if(d<25000)trait(P[i].x,P[i].y,souris.x,souris.y,"rgba(255,255,255,"+(.7*(1-d/25000))+")")}};
  boucle()}
}


/* ====== BOUTON SECRET (appui long 5 s en haut à droite) ====== */
function secret(){
 if(/(acces|admin)\.html$/.test(location.pathname))return;
 const b=document.createElement("button");b.id="secret";b.type="button";b.tabIndex=-1;b.setAttribute("aria-hidden","true");
 document.body.appendChild(b);let t=null;
 const stop=()=>{clearTimeout(t);t=null};
 b.addEventListener("pointerdown",e=>{e.preventDefault();stop();t=setTimeout(()=>{t=null;allerA("acces.html")},5000)});
 ["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,stop));
 b.addEventListener("contextmenu",e=>e.preventDefault())}

/* ====== PAGE CODE D'ACCÈS ====== */
function acces(){const pad=$("#pad");if(!pad)return;
 if(sessionStorage.getItem("cleo_code")){allerA("admin.html");return}
 const dots=[...document.querySelectorAll("#dots i")],box=$("#dots"),err=$("#pinErr");
 let code="",essais=0,bloque=0,occupe=false;
 const maj=()=>dots.forEach((d,i)=>d.classList.toggle("on",i<code.length));
 const ajoute=c=>{if(occupe||Date.now()<bloque||code.length>=4)return;code+=c;maj();if(code.length===4)valide()};
 const efface=()=>{if(!occupe){code=code.slice(0,-1);maj()}};
 async function valide(){
  occupe=true;err.textContent="";const c=code;
  try{
   if(await DB.verifier(c)){sessionStorage.setItem("cleo_code",c);box.classList.add("good");allerA("admin.html");return}
   essais++;
   box.classList.add("bad");setTimeout(()=>box.classList.remove("bad"),500);
   if(essais>=5){bloque=Date.now()+30000;essais=0;err.textContent="Trop d'essais. Patientez 30 secondes."}
   else err.textContent="Code incorrect."}
  catch(e){err.textContent="Connexion impossible. Réessayez."}
  code="";maj();occupe=false}
 "123456789".split("").concat(["C","0","⌫"]).forEach(k=>{
  const b=document.createElement("button");b.type="button";b.textContent=k;
  if(k==="C"){b.className="alt";b.onclick=()=>{code="";maj();err.textContent=""}}
  else if(k==="⌫"){b.className="alt";b.onclick=efface}
  else b.onclick=()=>ajoute(k);
  pad.appendChild(b)});
 document.addEventListener("keydown",e=>{if(/^\d$/.test(e.key))ajoute(e.key);else if(e.key==="Backspace")efface()})}

/* ====== PAGE ADMIN : messages reçus ====== */
function admin(){const L=$("#msgList");if(!L)return;
 const code=sessionStorage.getItem("cleo_code");
 if(!code){location.replace("acces.html");return}
 let data=[],q="";
 const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const date=d=>new Date(d).toLocaleString("fr-FR",{dateStyle:"medium",timeStyle:"short"});
 if(!dbActive()){const i=$("#modeInfo");i.style.display="block";
  i.innerHTML="<strong>Information.</strong> Les messages des visiteurs arrivent dans la boîte <strong>"+esc(MAIL_DEST)+"</strong> : réponds-y depuis ta messagerie. Cette page liste les messages envoyés depuis <u>cet appareil</u> (utile pour tester)."}
 const sortie=()=>{sessionStorage.removeItem("cleo_code");allerA("index.html")};
 async function charge(silencieux){
  try{data=await DB.liste(code);dessine()}
  catch(e){
   if(/code invalide/i.test(e.message)){sessionStorage.removeItem("cleo_code");location.replace("acces.html");return}
   if(!silencieux)L.innerHTML='<div class="note">Impossible de charger les messages. Vérifie la connexion.</div>'}}
 function dessine(){
  const liste=data.filter(m=>!q||[m.nom,m.prenom,m.email,m.sujet,m.message].join(" ").toLowerCase().includes(q));
  $("#msgCount").innerHTML="<strong>"+data.length+"</strong> message"+(data.length>1?"s":"")+" à traiter";
  if(!liste.length){L.innerHTML='<div class="note">'+(data.length?"Aucun message ne correspond.":"Aucun message à traiter.")+"</div>";return}
  L.innerHTML=liste.map(m=>{
   const cite=String(m.message||"").split("\n").map(l=>"> "+l).join("\n");
   const rep="mailto:"+encodeURIComponent(m.email).replace("%40","@")+"?subject="+encodeURIComponent("Re: "+m.sujet)+"&body="+encodeURIComponent("Bonjour "+m.prenom+",\n\n\n\n---\nLe "+date(m.created_at)+", "+m.prenom+" "+m.nom+" a écrit :\n"+cite);
   return '<article class="msg" data-id="'+esc(m.id)+'">'
    +'<div class="msg-top"><div><strong>'+esc(m.prenom)+" "+esc(m.nom)+'</strong><br><a href="mailto:'+esc(m.email)+'">'+esc(m.email)+"</a></div><time>"+esc(date(m.created_at))+"</time></div>"
    +"<h3>"+esc(m.sujet)+'</h3><p class="msg-body">'+esc(m.message)+"</p>"
    +'<div class="msg-actions"><a class="btn" href="'+esc(rep)+'">Répondre</a>'
    +'<label class="done-box"><input type="checkbox" data-act="done"> Répondu <small>(supprime le message)</small></label></div></article>'}).join("")}
 L.addEventListener("change",async e=>{
  const c=e.target.closest("input[data-act=done]");if(!c||!c.checked)return;
  const art=c.closest(".msg"),id=art.dataset.id,m=data.find(x=>String(x.id)===id);if(!m)return;
  art.classList.add("out");
  try{await DB.supprimer(code,m.id);setTimeout(()=>charge(true),450)}
  catch(err){art.classList.remove("out");c.checked=false;alert("Suppression impossible : "+err.message)}});
 $("#msgSearch").oninput=e=>{q=e.target.value.trim().toLowerCase();dessine()};
 $("#btnRefresh").onclick=()=>charge();
 $("#btnOut").onclick=sortie;
 charge();setInterval(()=>{if(!document.hidden)charge(true)},30000)}

document.addEventListener("DOMContentLoaded",()=>{header();footer();stats();home();news();newsDetail();docs();tech();robot();highlight();contact();sousPages();animations();secret();acces();admin()});