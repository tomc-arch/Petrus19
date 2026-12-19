/* Petrus en 19 jours — app (vanilla JS, aucune dépendance) */
(function(){
"use strict";
const C = window.CONTENT;
const KEY = "petrus19.v1";
const VERSION = "1.0.0";
const EVE = addDays(C.meetingDate, -1);          // veille : 7 janvier
const INTERVALS = [0,1,2,3,5,8];                  // jours, par boîte (Leitner)
const REVIEW_CAP = 6;                             // révisions par session « 10 min »
const CONF = [{k:2,l:"Sûr"},{k:1,l:"Plutôt sûr"},{k:0,l:"Au hasard"}];
const PHASES = ["Diagnostic","Fondations","Petrus en profondeur","Luxe & business","Répétition"];

/* ---------- état ---------- */
function blank(){ return {cards:{}, done:{}, log:[], days:{}, notes:"", pitch:"", starred:[], sim:{}, golden:null, pretest:false, created:today()}; }
let S = (()=>{ try{ return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)||"{}")); }catch(e){ return blank(); } })();
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }

/* ---------- dates ---------- */
function ymd(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function today(){ const o = new URLSearchParams(location.search).get("date"); return o || ymd(new Date()); }
function addDays(s,n){ const [y,m,d]=s.split("-").map(Number); return ymd(new Date(y,m-1,d+n)); }
function diff(a,b){ const p=x=>x.split("-").map(Number); const [y1,m1,d1]=p(a),[y2,m2,d2]=p(b); return Math.round((Date.UTC(y2,m2-1,d2)-Date.UTC(y1,m1-1,d1))/864e5); }
function frDate(s){ const [y,m,d]=s.split("-").map(Number); return new Date(y,m-1,d).toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"}); }

/* ---------- index ---------- */
const CARDS = {}; const LESSON_OF = {};
C.lessons.forEach(L => L.cards.forEach(c => { CARDS[c.id]=c; LESSON_OF[c.id]=L; }));
const NODE = {}; C.nodes.forEach(n => NODE[n.id]=n);
const esc = s => String(s).replace(/[&<>"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
const $ = s => document.querySelector(s);
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function toast(t){ const el=document.createElement("div"); el.className="toast"; el.textContent=t; document.body.appendChild(el); setTimeout(()=>el.remove(),2200); }
function srcHtml(s){ return (s||"").split(",").map(k=>{ const x=C.sources[k.trim()]; if(!x) return ""; return x.u ? `<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>` : esc(x.t); }).filter(Boolean).join(" · "); }

/* ---------- répétition espacée, calée sur la veille ---------- */
function grade(id, ok, conf, pre){
  const t = today();
  S.log.push({d:t, id, ok:ok?1:0, c:conf, p:pre?1:0});
  touchDay();
  if(pre) { save(); return; }                       // le pré-test ne programme rien
  const st = S.cards[id] || {box:0, due:t, ok:0, ko:0};
  if(ok){ st.ok++; st.box = (conf===0) ? Math.max(1, st.box) : Math.min(5, st.box+1); }   // juste « au hasard » = pas de promotion
  else  { st.ko++; st.box = 1; }
  const left = diff(t, EVE);
  let iv = INTERVALS[st.box] || 1;
  if(left > 0){ iv = Math.min(iv, Math.max(1, Math.floor(left/2))); }   // l'écart se resserre à l'approche du rendez-vous
  else iv = 1;
  let due = addDays(t, Math.max(1, iv));
  if(left > 0 && diff(due, EVE) < 0) due = EVE;    // tout est revu au plus tard la veille
  st.due = due; S.cards[id] = st; save();
}
function dueCards(){
  const t = today();
  return Object.keys(S.cards).filter(id => CARDS[id] && S.cards[id].due <= t)
    .sort((a,b)=> S.cards[a].box - S.cards[b].box || (S.cards[a].due < S.cards[b].due ? -1 : 1));
}
function mastery(nodeId){
  const ids = Object.keys(CARDS).filter(id => CARDS[id].n === nodeId);
  if(!ids.length) return 0;
  return ids.reduce((s,id)=> s + Math.min(S.cards[id]?.box||0, 3)/3, 0) / ids.length;   // boîte 3 = maîtrisée
}
function touchDay(){ const t=today(); S.days[t] = S.days[t] || {sec:0, n:0}; S.days[t].n++; }
let lastTick = Date.now();
function tick(){ const now=Date.now(), dt=Math.min(60,(now-lastTick)/1000); lastTick=now; const t=today(); S.days[t]=S.days[t]||{sec:0,n:0}; S.days[t].sec+=dt; }

/* ---------- programme ---------- */
function lessonForToday(){ const t=today(); return C.lessons.find(L => L.day <= t && !S.done[L.id]); }
function nextLockedLesson(){ const t=today(); return C.lessons.find(L => L.day > t && !S.done[L.id]); }
function lateCount(){ const t=today(); return C.lessons.filter(L => L.day < t && !S.done[L.id]).length; }
function streak(){ let n=0, d=today(); if(!(S.days[d] && S.days[d].n)) d=addDays(d,-1); while(S.days[d] && S.days[d].n>0){ n++; d=addDays(d,-1); } return n; }

/* ---------- session ---------- */
let SESSION = null;
function buildSession(opts={}){
  const q = [];
  const L0 = opts.lesson || (opts.reviewsOnly ? null : lessonForToday());
  const nNew = L0 ? L0.cards.length : 0;
  const cap = diff(today(), EVE) <= 1 ? 20 : Math.max(REVIEW_CAP, 14 - nNew);   // ~14 cartes par session ; plus la veille
  const due = dueCards().slice(0, opts.extraPractice ? 10 : cap);
  due.forEach(id => q.push({type:"card", id, tag:"Révision"}));
  const L = opts.lesson || lessonForToday();
  if(L && !opts.reviewsOnly){
    if(L.id==="L00" && !S.pretest){                 // pré-test AVANT la leçon (effet de pré-test)
      const pool = shuffle(C.lessons.filter(x=>(x.phase===2||x.phase===3) && x.cards.length).map(x => shuffle(x.cards.filter(c=>c.t!=="r"))[0]).filter(Boolean)).slice(0,8);
      pool.forEach(c => q.push({type:"card", id:c.id, tag:"Pré-test", pre:true}));
    }
    q.push({type:"lesson", L});
    L.cards.forEach(c => q.push({type:"card", id:c.id, tag:"Nouveau"}));
    q.push({type:"link", L});
  }
  if(opts.extraPractice){
    const seen = Object.keys(S.cards).filter(id=>CARDS[id]).sort((a,b)=>S.cards[a].box-S.cards[b].box).slice(0,8);
    seen.forEach(id => { if(!q.find(x=>x.id===id)) q.push({type:"card", id, tag:"Entraînement"}); });
  }
  q.push({type:"end"});
  SESSION = {q, i:0, requeued:{}, stats:{ok:0, n:0}, L};
}
function startSession(opts){ buildSession(opts); location.hash = "#/session"; render(); }

/* ---------- rendu ---------- */
const view = $("#view");
function setCount(){
  const n = diff(today(), C.meetingDate);
  $("#count").innerHTML = n > 1 ? `Rendez-vous<br><b>J-${n}</b> · 8 janv.` : n === 1 ? "<b>Demain</b><br>le rendez-vous" : n === 0 ? "<b>Jour J</b>" : "Après le<br>rendez-vous";
}
function route(){ return (location.hash.replace("#/","") || "today").split("/"); }
function render(){
  tick(); save(); setCount();
  const [r, arg] = route();
  document.querySelectorAll(".tabs a").forEach(a => a.classList.toggle("on", a.dataset.r === (r==="session"||r==="lesson" ? (r==="lesson"?"lessons":"today") : r)));
  ({today:renderToday, session:renderSession, map:renderMap, lessons:renderLessons, lesson:()=>renderLesson(arg), prep:()=>renderPrep(arg), progress:renderProgress}[r] || renderToday)();
  window.scrollTo(0,0);
}

/* ===== AUJOURD'HUI ===== */
function renderToday(){
  const t = today(), n = diff(t, C.meetingDate), L = lessonForToday(), due = dueCards().length;
  const doneToday = C.lessons.some(x => S.done[x.id] === t);
  const dots = C.lessons.map(x => `<span class="dot ${S.done[x.id]?"done":""} ${x.day===t?"today":""} ${(!S.done[x.id]&&x.day<t)?"late":""}" title="${esc(x.title)}"></span>`).join("");
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  let h = "";
  if(!standalone) h += `<div class="tip">📱 <b>Installer l'app :</b> sur iPhone, Safari → Partager → « Sur l'écran d'accueil ». Sur Android, Chrome → menu ⋮ → « Installer l'application ».</div>`;
  if(n === 0){
    h += `<div class="card hero"><div class="kicker">Jour J · 8 janvier</div><h1>C'est aujourd'hui.</h1><p>Pas de nouveau contenu. Relis tes trois questions et ton récit, puis va écouter. Tu es prêt.</p><a class="btn" href="#/prep/day">Ma fiche du jour J</a></div>`;
  } else {
    const ph = t < C.startDate ? "Avant le départ" : PHASES[(L||C.lessons.find(x=>x.day===t)||{phase:4}).phase];
    h += `<div class="card hero"><div class="kicker">${n>0?`J-${n} · ${ph}`:"Après le rendez-vous"}</div>`;
    if(L){
      const late = lateCount();
      h += `<h2>${esc(L.title)}</h2><p class="small" style="opacity:.85">${due ? `${Math.min(due, diff(t,EVE)<=1 ? 20 : Math.max(REVIEW_CAP, 14-L.cards.length))} révision${due>1?"s":""} · ` : ""}1 mini-leçon · ${L.cards.length} carte${L.cards.length>1?"s":""} · ~${L.min} min${late>1?` · <b>${late} leçons en retard</b>`:""}</p>
        <button class="btn" id="go">Commencer la session</button>`;
    } else if(t < C.startDate){
      const first = C.lessons[0];
      h += `<h2>Le parcours commence le ${frDate(C.startDate)}</h2><p class="small" style="opacity:.85">Tu peux démarrer dès maintenant : 8 minutes, avec un pré-test.</p><button class="btn" id="early">Commencer : « ${esc(first.title)} »</button>`;
    } else if(due){
      h += `<h2>Révisions du jour</h2><p class="small" style="opacity:.85">${due} carte${due>1?"s":""} à revoir.</p><button class="btn" id="goRev">Réviser (~5 min)</button>`;
    } else {
      h += `<h2>${doneToday?"Session faite ✓":"Tout est à jour ✓"}</h2><p class="small" style="opacity:.85">Ta mémoire travaille aussi pendant les pauses. À demain.</p>`;
    }
    h += `<div class="dots">${dots}</div></div>`;
  }
  // temps supplémentaire
  const nxt = nextLockedLesson();
  h += `<div class="card"><h3>Envie d'aller plus loin ?</h3><p class="small muted">Facultatif : 10 minutes de plus quand tu as le temps.</p>
    ${Object.keys(S.cards).length ? `<button class="btn ghost" id="more">+5 min : entraînement sur tes cartes faibles</button>` : ""}
    ${nxt && !L && t >= C.startDate ? `<button class="btn ghost" id="ahead">Prendre de l'avance : « ${esc(nxt.title)} »</button>` : ""}
    <a class="btn ghost" href="#/map">Explorer la carte du système</a></div>`;
  if(t === EVE) h = `<div class="card" style="border-color:var(--gold)"><div class="kicker">La veille</div><h3>Les 20 essentiels</h3><p class="small">Ta révision finale : lis-les à voix haute.</p><a class="btn gold" href="#/prep/golden">Ouvrir les 20 essentiels</a></div>` + h;
  view.innerHTML = h;
  $("#go") && ($("#go").onclick = () => startSession());
  $("#goRev") && ($("#goRev").onclick = () => startSession({reviewsOnly:true}));
  $("#more") && ($("#more").onclick = () => startSession({reviewsOnly:true, extraPractice:true}));
  $("#ahead") && ($("#ahead").onclick = () => startSession({lesson:nxt}));
  $("#early") && ($("#early").onclick = () => startSession({lesson:C.lessons[0]}));
}

/* ===== SESSION ===== */
function renderSession(){
  if(!SESSION){ location.hash="#/today"; return; }
  const step = SESSION.q[SESSION.i], pct = Math.round(100*SESSION.i/(SESSION.q.length-1||1));
  let h = `<div class="progressbar"><i style="width:${pct}%"></i></div>`;
  if(step.type === "lesson") h += lessonHtml(step.L, true);
  else if(step.type === "card") h += cardHtml(step);
  else if(step.type === "link") h += linkHtml(step.L);
  else h += endHtml();
  view.innerHTML = h;
  if(step.type === "lesson") $("#next").onclick = next;
  if(step.type === "card") bindCard(step);
  if(step.type === "link") $("#next").onclick = () => { S.done[step.L.id] = today(); if(step.L.id==="L00") S.pretest = true; save(); next(); };
  if(step.type === "end") bindEnd();
}
function next(){ tick(); SESSION.i++; render(); }

function lessonHtml(L, inSession){
  const nodes = L.nodes.map(id => `<span class="chip">${esc(NODE[id].label.replace(/\n/g," "))}</span>`).join("");
  return `<div class="card"><div class="kicker">${frDate(L.day)} · ${PHASES[L.phase]} · ~${L.min} min</div><h1>${esc(L.title)}</h1><p class="hook">${esc(L.hook)}</p>
    ${nodes ? `<div class="small muted">Sur la carte : </div>${nodes}` : ""}</div>
    <div class="card">${L.blocks.map(b => `<div class="block"><span class="chip ${b.k}">${{fait:"Fait sourcé",analyse:"Analyse",conseil:"Conseil"}[b.k]}</span><h3>${esc(b.h)}</h3><div>${esc(b.p)}</div><div class="src">${srcHtml(b.s)}</div></div>`).join("")}</div>
    ${inSession ? `<button class="btn" id="next">${L.cards.length ? "J'ai lu → aux cartes" : "J'ai lu → continuer"}</button>` : ""}`;
}

function cardHtml(step){
  const c = CARDS[step.id], node = NODE[c.n];
  let h = `<div class="card"><span class="chip">${esc(step.tag)}</span>${node?`<span class="chip">${esc(node.label.replace(/\n/g," "))}</span>`:""}
    <div class="q">${esc(c.q)}</div>`;
  if(c.t === "r"){
    h += `<p class="small muted">Formule ta réponse dans ta tête ou à voix haute, puis indique ta confiance pour la découvrir.</p>`;
  } else {
    step.opts = step.opts || shuffle(c.o.map((t,i)=>({t, ok:i===0})));
    h += step.opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o.t)}</button>`).join("");
  }
  h += `<div class="conf" id="conf" ${c.t==="r"?"":"hidden"}><p>Avant de voir la réponse : tu es…</p><div class="row">${CONF.map(x=>`<button data-c="${x.k}">${x.l}</button>`).join("")}</div></div>
    <div id="res"></div></div>`;
  return h;
}
function bindCard(step){
  const c = CARDS[step.id]; let pick = null;
  view.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    view.querySelectorAll(".opt").forEach(x=>x.classList.remove("sel")); b.classList.add("sel"); pick = +b.dataset.i; $("#conf").hidden = false;
  });
  view.querySelectorAll("#conf button").forEach(b => b.onclick = () => {
    const conf = +b.dataset.c; $("#conf").hidden = true;
    if(c.t === "r"){
      $("#res").innerHTML = `<div class="explain"><b>Réponse :</b> ${esc(c.a)}<div class="src">${srcHtml(c.s)}</div></div>
        <p class="small muted" style="margin-top:12px">Tu l'avais ?</p><div class="row"><button class="btn ghost" id="no">Pas vraiment</button><button class="btn" id="yes">Oui</button></div>`;
      $("#yes").onclick = () => finish(step, true, conf);
      $("#no").onclick = () => finish(step, false, conf);
    } else {
      const ok = step.opts[pick].ok;
      view.querySelectorAll(".opt").forEach((x,i)=>{ x.disabled = true; if(step.opts[i].ok) x.classList.add("right"); else if(i===pick) x.classList.add("wrong"); });
      const calib = ok ? (conf===0 ? " Juste, mais au hasard : cette carte reviendra vite." : "") : (conf===2 ? " Tu étais sûr : c'est le signal le plus utile, cette carte reviendra demain." : "");
      $("#res").innerHTML = `<div class="explain"><span class="verdict ${ok?"ok":"ko"}">${ok?"Juste.":"Pas tout à fait."}</span>${calib} ${esc(c.x||"")}<div class="src">${srcHtml(c.s)}</div></div><button class="btn" id="nx" style="margin-top:12px">Suivant</button>`;
      grade(step.id, ok, conf, step.pre); stat(ok, step);
      $("#nx").onclick = next;
    }
  });
}
function finish(step, ok, conf){ grade(step.id, ok, conf, step.pre); stat(ok, step); next(); }
function stat(ok, step){
  SESSION.stats.n++; if(ok) SESSION.stats.ok++;
  if(!ok && !step.pre && !SESSION.requeued[step.id]){            // une erreur revient en fin de session
    SESSION.requeued[step.id] = 1;
    let endIdx = SESSION.q.findIndex((s,k) => k > SESSION.i && (s.type==="link" || s.type==="end"));
    if(endIdx < 0) endIdx = SESSION.q.length - 1;
    SESSION.q.splice(endIdx, 0, {type:"card", id:step.id, tag:"Deuxième essai"});
  }
}
function linkHtml(L){
  const ln = C.links.find(l => L.nodes.includes(l[0])) || C.links[0];
  const a = NODE[ln[0]].label.replace(/\n/g," "), b = NODE[ln[1]].label.replace(/\n/g," ");
  return `<div class="card"><div class="kicker">Relier au système</div><h2>Une phrase, à voix haute</h2>
    <p>Sur la carte, <b>${esc(a)}</b> ${ln[2]==="+"?"renforce":"affaiblit"} <b>${esc(b)}</b>.</p>
    <p class="hook">Explique pourquoi en une phrase, comme si tu le racontais à ton interlocuteur.</p>
    <p class="small muted">S'expliquer à soi-même est l'une des façons les plus efficaces d'ancrer ce qu'on apprend.</p>
    <details><summary class="small">Voir une lecture possible</summary><p class="small">${esc(NODE[ln[0]].biz)}</p></details></div>
    <button class="btn" id="next">C'est fait</button>`;
}
function endHtml(){
  const s = SESSION.stats, p = s.n ? Math.round(100*s.ok/s.n) : 0;
  const nxt = nextLockedLesson();
  return `<div class="card hero center"><div class="kicker">Session terminée</div><h1>${s.n ? p+" %" : "✓"}</h1><p>${s.n} carte${s.n>1?"s":""} · ${s.ok} juste${s.ok>1?"s":""}</p>
    <p class="small" style="opacity:.85">Les erreurs d'aujourd'hui sont les cartes que tu retiendras le mieux demain.</p></div>
    <button class="btn ghost" id="more">+5 min : encore quelques cartes</button>
    ${nxt && !lessonForToday() ? `<button class="btn ghost" id="ahead">Prendre de l'avance : « ${esc(nxt.title)} »</button>` : ""}
    <a class="btn ghost" href="#/map">Voir la carte s'éclairer</a>
    <a class="btn" href="#/today" id="home">Terminer</a>`;
}
function bindEnd(){
  $("#more").onclick = () => startSession({reviewsOnly:true, extraPractice:true});
  $("#ahead") && ($("#ahead").onclick = () => startSession({lesson:nextLockedLesson()}));
  $("#home").onclick = () => { SESSION = null; };
}

/* ===== CARTE SYSTÈME ===== */
let MAPSEL = {node:null, loop:null};
function renderMap(){
  const W = 360, H = 670, NW = 100, NH = 36;
  const lit = C.nodes.filter(n => mastery(n.id) >= 0.75).length;
  const total = C.nodes.reduce((s,n)=>s+mastery(n.id),0)/C.nodes.length;
  const loop = C.loops.find(l => l.id === MAPSEL.loop);
  const inLoopEdge = (a,b) => loop && loop.edges.some(e => e[0]===a && e[1]===b);
  const inLoopNode = id => loop && loop.edges.some(e => e[0]===id || e[1]===id);
  const selN = MAPSEL.node;
  const trim = (x1,y1,x2,y2) => { const dx=x2-x1, dy=y2-y1; const t = Math.min((NW/2+3)/Math.abs(dx||1e-6), (NH/2+3)/Math.abs(dy||1e-6)); return [x1+dx*t, y1+dy*t]; };
  let edges = "", signs = "";
  C.links.forEach(([a,b,sg]) => {
    const A = NODE[a], B = NODE[b];
    const [sx,sy] = trim(A.x,A.y,B.x,B.y), [ex,ey] = trim(B.x,B.y,A.x,A.y);
    const hl = inLoopEdge(a,b) || (selN && (a===selN || b===selN));
    const dim = (loop || selN) && !hl;
    edges += `<line class="edge ${hl?"hl":""} ${dim?"dim":""}" x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" marker-end="url(#${hl?"ah2":"ah"})"/>`;
    if(hl){ const mx=(sx+ex)/2, my=(sy+ey)/2; signs += `<circle class="signbg" cx="${mx}" cy="${my}" r="7"/><text class="sign" x="${mx}" y="${my+3.5}" text-anchor="middle">${sg==="+"?"+":"−"}</text>`; }
  });
  const gcol = {terre:"var(--terre)",marque:"var(--marque)",marche:"var(--marche)",gouv:"var(--gouv)",risque:"var(--risque)"};
  const nodes = C.nodes.map(n => {
    const m = mastery(n.id), isLit = m >= 0.75;
    const dim = (loop && !inLoopNode(n.id)) || (selN && selN!==n.id && !C.links.some(l => (l[0]===selN&&l[1]===n.id)||(l[1]===selN&&l[0]===n.id)));
    const lines = n.label.split("\n");
    const fill = isLit ? gcol[n.g] : `color-mix(in srgb, ${gcol[n.g]} ${Math.round(8+m*40)}%, var(--card))`;
    return `<g class="node ${isLit?"lit":""} ${selN===n.id?"sel":""} ${dim?"dim":""}" data-id="${n.id}">
      <rect x="${n.x-NW/2}" y="${n.y-NH/2}" width="${NW}" height="${NH}" rx="9" fill="${fill}" stroke="${gcol[n.g]}"/>
      ${lines.map((t,i)=>`<text x="${n.x}" y="${n.y + (i-(lines.length-1)/2)*11 + 3.5}">${esc(t)}</text>`).join("")}</g>`;
  }).join("");
  let h = `<div class="card" style="margin-bottom:10px"><div class="kicker">Le système Petrus</div>
    <div class="row" style="align-items:center"><div><b>${lit}/${C.nodes.length}</b> nœuds éclairés</div><div class="meter" style="flex:2"><i style="width:${Math.round(total*100)}%"></i></div></div>
    <p class="small muted" style="margin:6px 0 0">Un nœud s'éclaire quand tu maîtrises ses cartes. Touche un nœud pour la lecture business, ou une boucle pour voir la dynamique.</p></div>
    <div class="loops">${C.loops.map(l=>`<button data-l="${l.id}" class="${MAPSEL.loop===l.id?"on":""}">${l.type==="R"?"↻":"⇄"} ${l.id} · ${esc(l.name)}</button>`).join("")}</div>
    <div class="mapwrap"><svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-label="Carte causale du système Petrus">
      <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--muted)"/></marker>
      <marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="var(--wine)"/></marker></defs>
      ${edges}${nodes}${signs}</svg>
      <div class="legend"><span><i style="background:var(--terre)"></i>Terroir & vin</span><span><i style="background:var(--marque)"></i>Marque</span><span><i style="background:var(--marche)"></i>Marché</span><span><i style="background:var(--gouv)"></i>Gouvernance</span><span><i style="background:var(--risque)"></i>Risques</span><span>+ : même sens · − : sens opposé</span></div></div>`;
  if(loop){
    h += `<div class="card"><div class="kicker">${loop.type==="R"?"Boucle de renforcement":"Boucle d'équilibre (frein)"} · ${loop.id}</div><h2>${esc(loop.name)}</h2><p>${esc(loop.txt)}</p><p class="src">${srcHtml("ANA")}</p></div>`;
  }
  if(selN){
    const n = NODE[selN], m = mastery(selN), ids = Object.keys(CARDS).filter(id=>CARDS[id].n===selN);
    const mastered = ids.filter(id => (S.cards[id]?.box||0) >= 3).length;
    const ins = C.links.filter(l=>l[1]===selN).map(l=>`${NODE[l[0]].label.replace(/\n/g," ")} (${l[2]})`);
    const outs = C.links.filter(l=>l[0]===selN).map(l=>`${NODE[l[1]].label.replace(/\n/g," ")} (${l[2]})`);
    h += `<div class="card"><div class="kicker">Nœud · maîtrise ${Math.round(m*100)} %</div><h2>${esc(n.label.replace(/\n/g," "))}</h2>
      <div class="block"><span class="chip fait">Les faits</span><div>${esc(n.def)}</div></div>
      <div class="block"><span class="chip analyse">Lecture business</span><div>${esc(n.biz)}</div></div>
      <div class="block small"><b>Causes :</b> ${ins.length?esc(ins.join(" · ")):"—"}<br><b>Effets :</b> ${outs.length?esc(outs.join(" · ")):"—"}</div>
      <div class="block small muted">${mastered}/${ids.length} cartes maîtrisées sur ce nœud.</div></div>`;
  }
  view.innerHTML = h;
  view.querySelectorAll(".node").forEach(g => g.onclick = () => { MAPSEL.node = MAPSEL.node===g.dataset.id ? null : g.dataset.id; MAPSEL.loop = null; renderMap(); if(MAPSEL.node) setTimeout(()=>view.querySelector(".card:last-child").scrollIntoView({behavior:"smooth",block:"nearest"}),30); });
  view.querySelectorAll(".loops button").forEach(b => b.onclick = () => { MAPSEL.loop = MAPSEL.loop===b.dataset.l ? null : b.dataset.l; MAPSEL.node = null; renderMap(); });
}

/* ===== LEÇONS ===== */
function renderLessons(){
  const t = today(); let h = `<h1>Le parcours</h1><p class="muted small">Tu peux lire n'importe quelle leçon à tout moment. Les cartes de révision arrivent avec ta session du jour.</p><div class="card">`;
  let ph = -1;
  C.lessons.forEach(L => {
    if(L.phase !== ph){ ph = L.phase; h += `<div class="phase">${PHASES[ph]}</div>`; }
    const st = S.done[L.id] ? "✓" : L.day < t ? "•" : L.day === t ? "◉" : "";
    h += `<ul class="list"><li data-id="${L.id}"><span class="d">${frDate(L.day)}</span><span class="t">${esc(L.title)}</span><span class="s" style="color:${S.done[L.id]?"var(--ok)":L.day<=t?"var(--wine)":"var(--muted)"}">${st}</span></li></ul>`;
  });
  h += `</div><div class="seg"><button data-x="glossary">Glossaire</button><button data-x="tasting">Atelier dégustation</button><button data-x="sources">Sources</button></div><div id="extra"></div>`;
  view.innerHTML = h;
  view.querySelectorAll(".list li").forEach(li => li.onclick = () => location.hash = "#/lesson/"+li.dataset.id);
  view.querySelectorAll(".seg button").forEach(b => b.onclick = () => { view.querySelectorAll(".seg button").forEach(x=>x.classList.toggle("on",x===b)); $("#extra").innerHTML = extraHtml(b.dataset.x); });
}
function extraHtml(x){
  if(x==="glossary") return `<div class="card">${C.glossary.map(([k,v])=>`<div class="block"><b>${esc(k)}</b><div class="small">${esc(v)}</div></div>`).join("")}</div>`;
  if(x==="tasting") return `<div class="card"><p>${esc(C.tasting.intro)}</p><h3>Les trois bouteilles</h3><ul>${C.tasting.wines.map(w=>`<li>${esc(w)}</li>`).join("")}</ul><h3>La grille</h3><ol>${C.tasting.grid.map(g=>`<li>${esc(g)}</li>`).join("")}</ol></div>`;
  return `<div class="card"><p class="small">Chaque fait de l'app porte sa source. Les blocs « Analyse » sont des interprétations, pas des faits. Les informations datent des sources ci-dessous (consultées en décembre 2026) : vérifie avec tact ce qui a pu changer.</p>${Object.values(C.sources).map(s=>`<div class="block small">${s.u?`<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.t)}</a>`:esc(s.t)}</div>`).join("")}<p class="small muted">Version ${VERSION}</p></div>`;
}
function renderLesson(id){
  const L = C.lessons.find(x=>x.id===id); if(!L){ location.hash="#/lessons"; return; }
  view.innerHTML = `<a href="#/lessons" class="small">← Parcours</a>` + lessonHtml(L, false) +
    (S.done[L.id] ? `<p class="center small muted">Leçon faite le ${frDate(S.done[L.id])} ✓</p>` : `<button class="btn" id="learn">Faire cette leçon maintenant (avec ses cartes)</button>`);
  $("#learn") && ($("#learn").onclick = () => startSession({lesson:L}));
}

/* ===== RENDEZ-VOUS ===== */
let SIMI = 0;
function renderPrep(tab){
  tab = tab || "sim";
  const tabs = [["sim","Simulateur"],["questions","Questions"],["golden","20 essentiels"],["pitch","Mon récit"],["day","Jour J"]];
  let h = `<h1>Le rendez-vous</h1><div class="seg">${tabs.map(([k,l])=>`<button data-t="${k}" class="${k===tab?"on":""}">${l}</button>`).join("")}</div>`;
  if(tab==="sim"){
    const s = C.sim[SIMI % C.sim.length], seen = Object.keys(S.sim).length;
    h += `<p class="small muted">Lis la réplique, réponds <b>à voix haute</b> pendant 30 secondes, puis compare. ${seen}/${C.sim.length} scènes travaillées.</p>
      <div class="card"><div class="kicker">Scène ${SIMI % C.sim.length + 1}/${C.sim.length}</div><div class="q">${esc(s.q)}</div>
      <button class="btn ghost" id="timer">⏱ Lancer 30 secondes</button>
      <div id="keys" hidden><div class="block"><span class="chip fait">Points clés</span><ul>${s.keys.map(k=>`<li>${esc(k)}</li>`).join("")}</ul></div><div class="block"><span class="chip conseil">Piège à éviter</span><div>${esc(s.trap)}</div></div></div>
      <button class="btn" id="show" style="margin-top:10px">Voir les points clés</button></div>
      <div class="row"><button class="btn ghost" id="prev">← Précédente</button><button class="btn ghost" id="nextS">Suivante →</button></div>`;
  }
  if(tab==="questions"){
    h += `<p class="small muted">Étoile les <b>trois</b> questions que tu poseras vraiment. Mieux vaut une vraie discussion qu'un interrogatoire.</p><div class="card"><ul class="list">${C.questions.map((q,i)=>`<li data-i="${i}"><button class="star">${S.starred.includes(i)?"★":"☆"}</button><span class="t">${esc(q)}</span></li>`).join("")}</ul></div>`;
  }
  if(tab==="golden"){
    h += `<p class="small muted">Ta révision de la veille (7 janvier). Lis à voix haute ; pour chaque ligne, essaie de compléter avant de lire la fin.</p><div class="card"><ol class="golden">${C.golden.map(g=>`<li>${esc(g)}</li>`).join("")}</ol></div><button class="btn" id="gread">Je les ai relus ✓</button>`;
  }
  if(tab==="pitch"){
    h += `<div class="card"><h3>Mon récit en 30 secondes</h3><p class="small muted">Trois phrases : d'où je viens · ce que je cherche · pourquoi le vin et le luxe.</p><textarea id="pitch" placeholder="Ex. : Je viens de… Je cherche… Ce qui m'attire dans le luxe, c'est…">${esc(S.pitch)}</textarea></div>
      <div class="card"><h3>Atelier dégustation (optionnel)</h3><p class="small">${esc(C.tasting.intro)}</p><a href="#/lessons" class="small">Voir l'atelier dans Leçons →</a></div>`;
  }
  if(tab==="day"){
    const qs = S.starred.map(i=>C.questions[i]);
    h += `<div class="card hero"><div class="kicker">Ma fiche · 8 janvier</div><h2>Écouter d'abord. Être précis. Rester soi.</h2></div>
      <div class="card"><h3>Mes trois questions</h3>${qs.length?`<ol>${qs.map(q=>`<li>${esc(q)}</li>`).join("")}</ol>`:`<p class="small muted">Aucune étoile pour l'instant (onglet Questions).</p>`}</div>
      <div class="card"><h3>Mon récit</h3><p>${S.pitch?esc(S.pitch):`<span class="small muted">À écrire dans l'onglet Mon récit.</span>`}</p></div>
      <div class="card"><h3>Cinq repères</h3><ol class="golden">${[1,2,12,13,19].map(i=>`<li>${esc(C.golden[i])}</li>`).join("")}</ol></div>
      <div class="card"><h3>Après</h3><p class="small">Un message de remerciement sous 24 h, avec un point précis de la conversation et une suite proposée.</p></div>`;
  }
  view.innerHTML = h;
  view.querySelectorAll(".seg button").forEach(b => b.onclick = () => location.hash = "#/prep/"+b.dataset.t);
  if(tab==="sim"){
    $("#show").onclick = () => { $("#keys").hidden=false; $("#show").hidden=true; S.sim[SIMI % C.sim.length]=today(); touchDay(); save(); };
    $("#nextS").onclick = () => { SIMI++; renderPrep("sim"); };
    $("#prev").onclick = () => { SIMI = (SIMI - 1 + C.sim.length) % C.sim.length; renderPrep("sim"); };
    $("#timer").onclick = e => { let n=30; const b=e.target; b.disabled=true; const it=setInterval(()=>{ b.textContent=`⏱ ${--n} s`; if(n<=0){ clearInterval(it); b.textContent="Temps écoulé"; b.disabled=false; } },1000); };
  }
  if(tab==="questions") view.querySelectorAll(".list li").forEach(li => li.onclick = () => { const i=+li.dataset.i; S.starred = S.starred.includes(i) ? S.starred.filter(x=>x!==i) : S.starred.concat(i); if(S.starred.length>3) toast("Trois questions suffisent 😉"); save(); renderPrep("questions"); });
  if(tab==="golden") $("#gread").onclick = () => { S.golden = today(); touchDay(); save(); toast("Bien joué. Dors bien !"); };
  if(tab==="pitch") $("#pitch").oninput = e => { S.pitch = e.target.value; save(); };
}

/* ===== PROGRÈS ===== */
function calib(){
  const r = {}; CONF.forEach(c => r[c.k] = {n:0, ok:0});
  S.log.filter(l=>!l.p).forEach(l => { if(r[l.c]){ r[l.c].n++; r[l.c].ok += l.ok; } });
  return r;
}
function report(){
  const t = today(), seen = Object.keys(S.cards).filter(id=>CARDS[id]).length, total = Object.keys(CARDS).length;
  const mastered = Object.keys(S.cards).filter(id => CARDS[id] && S.cards[id].box >= 3).length;
  const recent = S.log.filter(l => !l.p && diff(l.d, t) <= 7), acc = recent.length ? Math.round(100*recent.reduce((s,l)=>s+l.ok,0)/recent.length) : 0;
  const cb = calib(), pct = x => x.n ? Math.round(100*x.ok/x.n)+" % (n="+x.n+")" : "—";
  const mins = Math.round(Object.values(S.days).reduce((s,d)=>s+(d.sec||0),0)/60);
  const weak = C.nodes.map(n=>({n, m:mastery(n.id)})).sort((a,b)=>a.m-b.m).slice(0,4).map(x=>`${x.n.label.replace(/\n/g," ")} ${Math.round(x.m*100)} %`);
  const miss = Object.keys(S.cards).filter(id=>CARDS[id] && S.cards[id].ko).sort((a,b)=>S.cards[b].ko-S.cards[a].ko).slice(0,5).map(id=>`${id} (${S.cards[id].ko}×) « ${CARDS[id].q} »`);
  return [
    `BILAN PETRUS-19 — ${t} (J-${diff(t, C.meetingDate)}) — v${VERSION}`,
    `Leçons : ${Object.keys(S.done).length}/${C.lessons.length} · en retard : ${lateCount()}`,
    `Jours actifs : ${Object.keys(S.days).length} · série : ${streak()} · temps total ≈ ${mins} min`,
    `Cartes : vues ${seen}/${total} · maîtrisées ${mastered} · justes (7 j) : ${acc} %`,
    `Calibration : Sûr ${pct(cb[2])} · Plutôt ${pct(cb[1])} · Hasard ${pct(cb[0])}`,
    `Nœuds faibles : ${weak.join(", ")}`,
    `Cartes les plus ratées : ${miss.length?miss.join(" | "):"—"}`,
    `Simulateur : ${Object.keys(S.sim).length}/${C.sim.length} · questions étoilées : ${S.starred.length} · récit écrit : ${S.pitch?"oui":"non"}`,
    `Mes notes : ${S.notes || "—"}`
  ].join("\n");
}
function renderProgress(){
  const t = today(), cb = calib(), total = Object.keys(CARDS).length;
  const mastered = Object.keys(S.cards).filter(id => CARDS[id] && S.cards[id].box >= 3).length;
  const mins = Math.round(Object.values(S.days).reduce((s,d)=>s+(d.sec||0),0)/60);
  const days = []; for(let i=13;i>=0;i--){ const d=addDays(t,-i); const L=S.log.filter(l=>l.d===d&&!l.p); days.push({d, n:L.length, ok:L.reduce((s,l)=>s+l.ok,0)}); }
  const mx = Math.max(5, ...days.map(d=>d.n));
  const pc = x => x.n ? Math.round(100*x.ok/x.n) : null;
  let insight = "Réponds à quelques cartes pour voir ta calibration.";
  const s2 = pc(cb[2]), s0 = pc(cb[0]);
  if(cb[2].n >= 5 && s2 < 80) insight = `Quand tu es « sûr », tu as raison ${s2} % du temps : attention à l'excès de confiance. C'est exactement le risque en rendez-vous. Ralentis sur ces sujets.`;
  else if(cb[0].n >= 5 && s0 > 55) insight = `Même « au hasard », tu as raison ${s0} % du temps : tu en sais plus que tu ne le crois. Fais-toi confiance.`;
  else if(cb[2].n >= 5) insight = `Ta confiance est fiable (${s2} % de réussite quand tu es sûr). Continue.`;
  const phases = PHASES.map((p,i)=>{ const ids=C.lessons.filter(L=>L.phase===i).flatMap(L=>L.cards.map(c=>c.id)); if(!ids.length) return ""; const m=ids.filter(id=>(S.cards[id]?.box||0)>=3).length; return `<div class="small" style="margin:6px 0 2px">${p} · ${m}/${ids.length}</div><div class="meter"><i style="width:${Math.round(100*m/ids.length)}%"></i></div>`; }).join("");
  view.innerHTML = `<h1>Progrès</h1>
    <div class="card stat"><div><b>${Object.keys(S.done).length}/${C.lessons.length}</b><span>leçons</span></div><div><b>${streak()}</b><span>jours d'affilée</span></div>
      <div><b>${mastered}/${total}</b><span>cartes maîtrisées</span></div><div><b>${mins}</b><span>minutes au total</span></div></div>
    <div class="card"><h3>Ta courbe (14 jours)</h3><div class="bars">${days.map(d=>`<div style="height:${Math.round(100*d.n/mx)}%" title="${d.d} : ${d.ok}/${d.n}"><i style="height:${d.n?Math.round(100*d.ok/d.n):0}%"></i></div>`).join("")}</div>
      <p class="small muted">Hauteur = cartes travaillées · bordeaux = part de réponses justes.</p></div>
    <div class="card"><h3>Calibration : ta confiance est-elle fiable ?</h3>
      ${CONF.map(c=>{ const v=pc(cb[c.k]); return `<div class="small" style="margin:6px 0 2px">${c.l} · ${v===null?"—":v+" % juste"} <span class="muted">(${cb[c.k].n})</span></div><div class="meter"><i style="width:${v||0}%"></i></div>`; }).join("")}
      <p class="small" style="margin-top:10px">${esc(insight)}</p></div>
    <div class="card"><h3>Par phase</h3>${phases}</div>
    <div class="card"><h3>Ce qui marche, ce qui coince</h3><p class="small muted">Tes remarques sur l'app. Elles sont incluses dans ton bilan, pour l'améliorer à chaque point d'étape.</p><textarea id="notes" placeholder="Ex. : les cartes sur les dates sont dures ; j'aimerais plus de… ; la carte est…">${esc(S.notes)}</textarea></div>
    <div class="card"><h3>Mon bilan</h3><p class="small muted">Copie-le et colle-le dans la conversation avec Claude à chaque point d'étape : l'app sera ajustée à ta courbe.</p>
      <button class="btn" id="copy">Copier mon bilan</button><textarea id="rep" readonly style="margin-top:10px;min-height:150px;font-size:.78rem">${esc(report())}</textarea></div>
    <div class="card"><h3>Sauvegarde</h3><p class="small muted">Ta progression est stockée sur ce téléphone uniquement.</p>
      <div class="row"><button class="btn ghost" id="exp">Exporter</button><button class="btn ghost" id="imp">Importer</button></div><button class="btn ghost" id="reset" style="margin-top:10px;color:var(--ko)">Tout réinitialiser</button></div>`;
  $("#notes").oninput = e => { S.notes = e.target.value; save(); $("#rep").value = report(); };
  $("#copy").onclick = async () => { const txt = report(); try{ await navigator.clipboard.writeText(txt); toast("Bilan copié ✓"); }catch(e){ $("#rep").select(); toast("Sélectionné : copie-le manuellement"); } };
  $("#exp").onclick = async () => { const txt = JSON.stringify(S); try{ await navigator.clipboard.writeText(txt); toast("Sauvegarde copiée ✓"); }catch(e){ prompt("Copie ce texte :", txt); } };
  $("#imp").onclick = () => { const txt = prompt("Colle ta sauvegarde :"); if(!txt) return; try{ S = Object.assign(blank(), JSON.parse(txt)); save(); toast("Importé ✓"); render(); }catch(e){ toast("Sauvegarde invalide"); } };
  $("#reset").onclick = () => { if(confirm("Effacer toute ta progression sur ce téléphone ? C'est définitif.")){ S = blank(); save(); render(); } };
}

/* ---------- démarrage ---------- */
window.addEventListener("hashchange", render);
document.addEventListener("visibilitychange", () => { if(document.hidden){ tick(); save(); } else lastTick = Date.now(); });
render();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(()=>{});
})();
