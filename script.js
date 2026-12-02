// Inhalte: img = Pfad/Data-URI zu einem Foto (leer = Symbol)
const CONTENT=[
 {e:"💌",t:"Ich möchte dir sagen, dass du mich glücklich machst."},
 {e:"😊",t:"Ich liebe es, wenn du lachst."},
 {e:"🙈",t:"Du bist ein Chaos durch und durch, aber ohne das würde mir etwas fehlen."},
 {e:"😜",t:"Manchmal sage ich, dass du nicht lustig bist, aber wir wissen beide, dass du es bist."},
 {e:"💬",t:"Ich genieße unsere Gespräche, und auch wenn du manchmal viel redest, höre ich dir gerne zu."},
 {e:"🏡",t:"Mir ist es egal, ob bei dir oder bei mir. Solange ich mit dir bin, fühlt es sich wie ein Zuhause an."},
 {e:"🤍",t:"Bei dir kann ich laut lachen, leise sein und einfach ich sein."},
 {e:"🧸",t:"Du gibst mir Sicherheit."},
 {e:"⭐",t:"Dein Geburtstagsgeschenk steht noch in den Sternen, und um es perfekt zu machen, brauche ich deine Hilfe. Schau dir diese beiden Orte an:",art:'<svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice"><rect width="300" height="170" fill="#26335f"/><circle cx="48" cy="40" r="17" fill="#f7e6b0"/><circle cx="57" cy="34" r="15" fill="#26335f"/><g fill="#ffe9a8"><circle cx="110" cy="26" r="1.8"/><circle cx="160" cy="46" r="1.5"/><circle cx="90" cy="96" r="1.6"/><circle cx="270" cy="100" r="1.8"/><circle cx="205" cy="20" r="1.4"/><circle cx="20" cy="100" r="1.5"/><path d="M232 24l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M130 66l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M60 120l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g><path d="M30 150Q110 154 170 100T232 66" fill="none" stroke="#fff6dc" stroke-width="2.2" stroke-dasharray="2 7" stroke-linecap="round"/><circle cx="30" cy="150" r="5" fill="#e7899b"/><text x="224" y="70" font-size="34">✈️</text><text x="262" y="44" font-size="22" fill="#e7899b">♥</text></svg>',links:[{e:"🎡",label:"London",sub:"Option 1",url:"https://maps.app.goo.gl/UJ8G8M2Ge17omRQY6"},{e:"🗽",label:"New York",sub:"Option 2",url:"https://maps.app.goo.gl/N7gjCy8Fb2SVdqfA7"}]},
 {e:"🤗",t:"Ich kriege nie genug davon, mit dir zu kuscheln."},
 {e:"💆",t:"Jedes Mal, wenn ich dich massiere, mache ich absichtlich länger, weil ich weiß, dass du das magst."},
 {e:"🌓",t:"Die Hälfte ist schon rum, und ich habe dir noch so viel zu sagen."},
 {e:"🌹",t:"Ich möchte dir sagen, dass du wunderschön bist."},
 {e:"💕",t:"Tage, an denen wir nur zu zweit sind, sind meine Lieblingstage."},
 {e:"🌃",t:"Lust auf ein spontanes Date?"},
 {e:"🎉",t:"Heute sind es zehn Monate, und ich bereue nicht eine Sekunde."},
 {e:"💛",t:"Auch wenn wir uns manchmal streiten, kann ich dir nie böse sein."},
 {e:"🍀",t:"Manchmal schaue ich dich einfach an und denke mir: Wow, habe ich ein Glück mit dir."},
 {e:"🎁",t:"Ich möchte danke sagen für alles, was du für mich machst."},
 {e:"🥂",t:"Ein Abend nur für uns zwei, mit Kerzen und Lieblingsessen."},
 {e:"🧤",t:"Hand in Hand ist der Winter mein liebster."},
 {e:"🍷",t:"Noch drei Tage. Ich kann es kaum erwarten."},
 {e:"🔔",t:"Fast da! Danke, dass du dieses Jahr so besonders machst."},
 {e:"💝",t:"Heiligabend, Türchen 24: Ich liebe dich. Frohe Weihnachten!"}
];
CONTENT[24]=CONTENT[8];
const ORDER=[7,19,3,14,22,0,11,17,5,23,9,1,15,20,4,12,21,8,16,2,18,10,6,13];
const KEY="advent-opened-v1";
let opened=[],preview=0,cur=0;
try{opened=JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){}
const save=()=>{if(preview>0)return;try{localStorage.setItem(KEY,JSON.stringify(opened))}catch(e){}};
const $=id=>document.getElementById(id), cells={};
function today(){
  if(preview>0) return preview;
  const d=new Date(); if(d.getMonth()!==11) return d.getMonth()<11?0:24;
  return Math.min(d.getDate(),24);
}
function build(){
  const g=$("grid");
  ORDER.map(i=>i+1).concat(25).forEach((n,idx)=>{
    const cell=document.createElement("div"); cell.className="cell";
    cell.innerHTML='<div class="back"></div><button class="door"></button>';
    const door=cell.lastChild, back=cell.firstChild;
    cells[n]={door,back,color:idx%2?"green":"red"};
    door.onclick=()=>{
      if(n>today()&&n!==25){door.classList.remove("shake");void door.offsetWidth;door.classList.add("shake");return}
      openDoor(n);
    };
    (n===25?$("probe"):g).appendChild(cell);
  });
}
function refresh(){
  const t=today();
  for(const k in cells){
    const n=+k,c=cells[n],isOpen=opened.includes(n),locked=n>t&&n!==25;
    c.door.className="door "+c.color+(locked?" locked":"")+(n===t&&!isOpen&&n!==cur?" today":"")+(n===cur?" swing":(isOpen?" ajar":""));
    c.door.innerHTML='<span class="num">'+(n===25?"P":n)+'</span>'+(locked?'<span class="lock">🔒</span>':"");
    c.back.textContent=isOpen?CONTENT[n-1].e:"";
  }
  $("dayLabel").textContent=preview>0?"Simulierter Tag: "+preview+". Dezember":"Echtes Datum";
}
function openDoor(n){
  cur=n; if(!opened.includes(n)){opened.push(n);save()}
  refresh();
  setTimeout(()=>{
    const c=CONTENT[n-1];
    $("mDay").textContent=n===25?"Probe (Türchen 9)":n+". Dezember";
    $("mPic").innerHTML=c.art?c.art:(c.img?'<img src="'+c.img+'" alt="">':c.e);
    $("mMsg").textContent=c.t;
    $("mLinks").innerHTML=(c.links||[]).map(l=>'<a class="lnk" href="'+l.url+'" target="_blank" rel="noopener"><span>'+l.e+'</span><b>'+l.label+'</b><small>'+l.sub+'</small></a>').join("");
    $("modal").classList.remove("out"); $("modal").classList.add("show");
    burst();
  },600);
}
function burst(){
  const sh=document.querySelector(".sheet");
  sh.querySelectorAll(".sp").forEach(e=>e.remove());
  for(let i=0;i<14;i++){
    const s=document.createElement("span"),a=Math.random()*6.28,d=90+Math.random()*90;
    s.className="sp"; s.textContent=["♥","✦","♡"][i%3];
    s.style.cssText="color:"+(i%3===1?"var(--gold)":"var(--rose)")+";--dx:"+Math.cos(a)*d+"px;--dy:"+Math.sin(a)*d+"px;font-size:"+(12+Math.random()*10)+"px";
    sh.appendChild(s);
  }
}
function closeDoor(){
  const m=$("modal"); if(!m.classList.contains("show")||m.classList.contains("out")) return;
  m.classList.add("out");
  setTimeout(()=>{m.classList.remove("show","out"); cur=0; refresh()},300);
}
$("close").onclick=closeDoor;
$("modal").onclick=e=>{if(e.target.id==="modal")closeDoor()};
let real=null;
$("day").oninput=e=>{const v=+e.target.value;if(v>0&&real===null)real=opened.slice();if(v===0&&real!==null){opened=real;real=null}preview=v;refresh()};
$("reset").onclick=()=>{$("day").value=0;$("day").oninput({target:$("day")});$("pv").hidden=true};
// Deko: Lichterkette und Schnee
for(let i=0;i<12;i++)$("garland").appendChild(document.createElement("i"));
for(let i=0;i<26;i++){
  const f=document.createElement("span"); f.textContent="❄";
  f.style.cssText="left:"+Math.random()*100+"%;font-size:"+(10+Math.random()*14)+"px;animation-duration:"+(9+Math.random()*10)+"s;animation-delay:-"+Math.random()*15+"s;--dx:"+(Math.random()*60-30)+"px";
  $("snow").appendChild(f);
}
for(let i=0;i<9;i++){
  const h=document.createElement("span"); h.className="h"; h.textContent=i%2?"♥":"♡";
  h.style.cssText="left:"+Math.random()*100+"%;font-size:"+(12+Math.random()*12)+"px;animation-duration:"+(12+Math.random()*10)+"s;animation-delay:-"+Math.random()*18+"s;--dx:"+(Math.random()*50-25)+"px";
  $("snow").appendChild(h);
}
build(); refresh();
// Speichern beim Verlassen, Aktualisieren beim Zurückkommen
addEventListener("pagehide",save);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")save();else refresh()});
addEventListener("focus",refresh);
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
// automatisch um Mitternacht freischalten
function midnight(){const n=new Date(),t=new Date(n);t.setHours(24,0,5,0);setTimeout(()=>{refresh();midnight()},t-n)}
midnight();
// Test-Modus versteckt: Titel 5x antippen
let taps=0,tt;
$("ttl").onclick=()=>{taps++;clearTimeout(tt);tt=setTimeout(()=>taps=0,1500);if(taps>=5){taps=0;$("pv").hidden=false}};
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
