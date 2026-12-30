"use strict";
/* ================== Namen kopieren ==================
   Schülerliste (nur Namen) in verschiedenen Formaten in die Zwischenablage.
   Aufruf: openNameCopy([{n:"Müller",v:"Lena"}, …], "10a Englisch") – Korrektur-Zeilen ({k,v}) gehen auch */
const NFMT=[
  ["nv","Nachname, Vorname"],
  ["vn","Vorname Nachname"],
  ["v","Nur Vorname","bei gleichen Vornamen mit Anfang des Nachnamens"],
  ["t_nv","Zwei Spalten: Nachname | Vorname","fügt sich in Excel oder Word als Tabelle ein"],
  ["t_vn","Zwei Spalten: Vorname | Nachname","fügt sich in Excel oder Word als Tabelle ein"]
];
const NCK=`${KENNUNG}.namecopy`;
/* Vornamen, doppelte mit so vielen Buchstaben des Nachnamens, bis sie eindeutig sind („Lena M.“, „Lena Mü.“) */
function nameShortFirst(list){
  const out=list.map(p=>p.v||p.n),by={};
  list.forEach((p,i)=>{if(!p.v)return;const k=p.v.toLocaleLowerCase("de");(by[k]=by[k]||[]).push(i)});
  Object.values(by).forEach(ix=>{if(ix.length<2)return;
    const maxL=Math.max(...ix.map(i=>list[i].n.length));let len=1;
    while(len<maxL){const labs=ix.map(i=>list[i].n.slice(0,len).toLocaleLowerCase("de"));if(new Set(labs).size===labs.length)break;len++}
    ix.forEach(i=>{const n=list[i].n;if(!n)return;const a=n.slice(0,len);out[i]=`${list[i].v} ${a}${a.length<n.length?".":""}`})});
  return out}
function nameBuild(src,o){
  let list=src.map(p=>({n:String(p.n||"").trim(),v:String(p.v||"").trim()})).filter(p=>p.n||p.v);
  if(o.sort==="v")list=[...list].sort((a,b)=>a.v.localeCompare(b.v,"de")||a.n.localeCompare(b.n,"de"));
  else if(o.sort==="n")list=[...list].sort((a,b)=>a.n.localeCompare(b.n,"de")||a.v.localeCompare(b.v,"de"));
  const nr=i=>o.num?`${i+1}`:"";
  if(o.fmt.startsWith("t_")){
    const cols=p=>o.fmt==="t_nv"?[p.n,p.v]:[p.v,p.n];
    const rows=list.map((p,i)=>[...(o.num?[nr(i)]:[]),...cols(p)]);
    const head=o.head?[[...(o.num?["Nr."]:[]),...(o.fmt==="t_nv"?["Nachname","Vorname"]:["Vorname","Nachname"])]]:[];
    const all=[...head,...rows];
    const text=all.map(r=>r.join("\t")).join("\n");
    const html=`<table>${all.map((r,ri)=>`<tr>${r.map(c=>ri===0&&o.head?`<th>${esc(c)}</th>`:`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`;
    return {text,html,n:list.length}}
  const lab=o.fmt==="nv"?list.map(p=>p.n&&p.v?`${p.n}, ${p.v}`:p.n||p.v):o.fmt==="vn"?list.map(p=>[p.v,p.n].filter(Boolean).join(" ")):nameShortFirst(list);
  const items=lab.map((t,i)=>o.num?`${nr(i)}. ${t}`:t);
  return {text:o.join==="komma"?items.join(o.fmt==="nv"?"; ":", "):items.join("\n"),html:"",n:list.length}}
async function copyRich(text,html,host){
  try{if(html&&self.ClipboardItem&&navigator.clipboard&&navigator.clipboard.write){
      await navigator.clipboard.write([new ClipboardItem({"text/plain":new Blob([text],{type:"text/plain"}),"text/html":new Blob([html],{type:"text/html"})})]);return true}
    await navigator.clipboard.writeText(text);return true}
  catch(e){const ta=document.createElement("textarea");ta.value=text;ta.style.cssText="position:fixed;opacity:0;top:0;left:0";(host||document.body).appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand("copy")}catch(x){}ta.remove();return ok}}
/* Notenbuch: n = Nachname · Korrektur-Zeilen: k = Nachname */
function openNameCopy(src,title){
  const list=src.map(p=>({n:p.n!=null?p.n:p.k,v:p.v})).filter(p=>String(p.n||"").trim()||String(p.v||"").trim());
  if(!list.length)return toast("Noch keine Namen eingetragen");
  let o={fmt:"nv",sort:"l",num:false,join:"zeilen",head:false};try{Object.assign(o,JSON.parse(ls.get(NCK)||"{}"))}catch(e){}
  if(!NFMT.some(f=>f[0]===o.fmt))o.fmt="nv";
  const ex=k=>esc(nameBuild(list.slice(0,40),{...o,fmt:k,num:false,join:"zeilen",head:false}).text.split("\n")[0].replace("\t"," | "));
  dialog(`<h2>Namen kopieren${title?` · ${esc(title)}`:""}</h2>
   <div class="ncfmt">${NFMT.map(([k,l,h])=>`<label class="ncopt"><input type="radio" name="ncf" value="${k}" ${o.fmt===k?"checked":""}><span><b>${l}</b><small>${ex(k)}${h?` · ${h}`:""}</small></span></label>`).join("")}</div>
   <div class="row" style="gap:14px;align-items:flex-end">
    <label>Reihenfolge<select id="ncs"><option value="l" ${o.sort==="l"?"selected":""}>wie in der Liste</option><option value="n" ${o.sort==="n"?"selected":""}>nach Nachname</option><option value="v" ${o.sort==="v"?"selected":""}>nach Vorname</option></select></label>
    <label id="ncjw">Trennung<select id="ncj"><option value="zeilen" ${o.join==="zeilen"?"selected":""}>untereinander</option><option value="komma" ${o.join==="komma"?"selected":""}>in einer Zeile</option></select></label>
    <label class="ncchk"><input type="checkbox" id="ncn" ${o.num?"checked":""}> nummerieren</label>
    <label class="ncchk" id="nchw"><input type="checkbox" id="nch" ${o.head?"checked":""}> mit Überschrift</label>
   </div>
   <textarea id="ncp" readonly rows="8" class="ncprev" aria-label="Vorschau"></textarea>
   <div class="row" style="justify-content:space-between;align-items:center"><span class="note" id="nci"></span>
    <span class="row" style="gap:8px"><button class="btn" id="ncx">Schließen</button><button class="btn pri" id="ncc">${I.paste}In Zwischenablage kopieren</button></span></div>`,d=>{
    const q=s=>d.querySelector(s);let res=null;
    const upd=()=>{o.fmt=(d.querySelector('input[name="ncf"]:checked')||{}).value||"nv";o.sort=q("#ncs").value;o.join=q("#ncj").value;o.num=q("#ncn").checked;o.head=q("#nch").checked;
      const tab=o.fmt.startsWith("t_");q("#ncjw").classList.toggle("nchide",tab);q("#nchw").classList.toggle("nchide",!tab);
      res=nameBuild(list,o);q("#ncp").value=res.text;q("#nci").textContent=`${res.n} Name${res.n===1?"":"n"}${tab?" · Spalten durch Tabulator getrennt":""}`;
      try{ls.set(NCK,JSON.stringify(o))}catch(e){}};
    d.querySelectorAll('input[name="ncf"],#ncs,#ncj,#ncn,#nch').forEach(x=>x.onchange=upd);upd();
    q("#ncx").onclick=()=>d.close();
    q("#ncc").onclick=async()=>{const ok=await copyRich(res.text,res.html,d);if(ok){toast(`${res.n} Namen kopiert`);d.close()}else{q("#ncp").focus();q("#ncp").select();toast("Kopieren nicht erlaubt – Text ist markiert, bitte selbst kopieren")}};
  })}
