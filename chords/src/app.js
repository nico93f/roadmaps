/* ============================================================
   Chords & Progressions — renderers + app
   All SVG uses inline style="fill:var(--token)" so diagrams
   follow the theme with no re-render.
   ============================================================ */
(function(){
"use strict";

/* ---------- theory ---------- */
const LETTERS=["C","D","E","F","G","A","B"];
const BASE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const SH="♯", FL="♭";
const accVal=s=>[...s].reduce((v,c)=>v+((c===SH||c==="#")?1:(c===FL||c==="b")?-1:0),0);
const pcOf=n=>((BASE[n[0]]+accVal(n.slice(1)))%12+12)%12;
function spellAt(li,pc){
  const L=LETTERS[((li%7)+7)%7];
  let d=(((pc-BASE[L])%12)+12)%12;
  if(d>6)d-=12;
  return L+(d>0?SH.repeat(d):d<0?FL.repeat(-d):"");
}
function majorScale(tonic){
  const li=LETTERS.indexOf(tonic[0]), r=pcOf(tonic);
  return [0,2,4,5,7,9,11].map((s,i)=>spellAt(li+i,(r+s)%12));
}
function chordOn(scale,degIdx,size){
  const out=[];
  for(let i=0;i<size;i++) out.push(scale[(degIdx+i*2)%7]);
  return out;
}
function triadQuality(notes){
  const a=pcOf(notes[0]),b=pcOf(notes[1]),c=pcOf(notes[2]);
  const i3=((b-a)%12+12)%12, i5=((c-a)%12+12)%12;
  if(i3===4&&i5===7)return"";
  if(i3===3&&i5===7)return"m";
  if(i3===3&&i5===6)return"°";
  if(i3===4&&i5===8)return"+";
  return"?";
}
function seventhQuality(notes){
  const a=pcOf(notes[0]);
  const iv=n=>((pcOf(n)-a)%12+12)%12;
  const k=[iv(notes[1]),iv(notes[2]),iv(notes[3])].join(",");
  return {"4,7,11":"maj7","4,7,10":"7","3,7,10":"m7","3,6,10":"m7"+FL+"5","3,6,9":"°7","3,7,11":"mMaj7"}[k]||"?";
}
const RN_MAJ=["I","ii","iii","IV","V","vi","vii°"];
const FN_MAJ=["T","S","T","S","D","T","D"];
const RN_MIN=["i","ii°",FL+"III","iv","v",FL+"VI",FL+"VII"];
const FN_MIN=["T","S","T","S","D","S","D"];
const CIRCLE=["C","G","D","A","E","B","F"+SH,"D"+FL,"A"+FL,"E"+FL,"B"+FL,"F"];
const SIGS=["","1"+SH,"2"+SH,"3"+SH,"4"+SH,"5"+SH,"6"+SH,"5"+FL,"4"+FL,"3"+FL,"2"+FL,"1"+FL];

/* ---------- svg helpers ---------- */
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
/* Accidental glyphs come from a system fallback with 1em sidebearings, which
   detaches them from the note letter. Wrap them so we can pull them back in.
   Never run this over text destined for an HTML attribute. */
const acc=s=>String(s).replace(/[♭♯♮]+/g,'<span class="acc">$&</span>');
/* ---------- language ---------- */
const LANGKEY="chords-roadmap.v1.lang";
let LANG=(function(){
  try{ const v=localStorage.getItem(LANGKEY); if(v==="en"||v==="es") return v; }catch(e){}
  return (navigator.language||"en").toLowerCase().startsWith("es")?"es":"en";
})();
const esOn=()=>LANG==="es"&&typeof ES==="object";
const L =(o,f)=>{ const e=esOn()&&ES.topics[o.t]; return (e&&e[f])||o[f]; };
const LS=(o,f)=>{ const e=esOn()&&ES.stages[o.name]; return (e&&e[f])||o[f]; };
const CAP =s=>esOn()?(ES.caps[s]||s):s;
const TX  =s=>esOn()?(ES.tx[s]||s):s;
const NOTE=s=>esOn()?(ES.notes[s]||s):s;
const UIT =k=>esOn()?(ES.ui[k]||""):"";

const S=(t,a,inner="")=>`<${t} ${Object.entries(a).map(([k,v])=>`${k}="${v}"`).join(" ")}${inner===null?"/>":`>${inner}</${t}>`}`;
const MONO='font-family:var(--f-mono)';
const UI='font-family:var(--f-ui)';

/* ---------- keyboard ---------- */
const WPAT=[0,2,4,5,7,9,11];
const WNAME=["C","D","E","F","G","A","B"];
function keyboard(spec){
  const oct=spec.octaves||1, WW=oct>1?26:32, WH=oct>1?106:120, BW=Math.round(WW*.6), BH=Math.round(WH*.62);
  const whites=7*oct+1, W=whites*WW+2, labelRow=spec.showAllLabels?17:0, H=WH+2+labelRow;
  const on=new Map();          // semi -> label
  const isRoot=new Set(), isWarn=new Set(), isAlt=new Set();
  const labels=spec.labels||[];
  if(spec.abs){
    spec.abs.forEach((s,i)=>{ on.set(s,labels[i]||""); });
    if(spec.abs.length) isRoot.add(spec.abs[0]);
    (spec.warn||[]).forEach(s=>isWarn.add(s));
  }
  const pcMap=new Map();
  if(spec.pcs) spec.pcs.forEach((p,i)=>pcMap.set(((p%12)+12)%12,labels[i]||""));
  const rootPc=spec.root===undefined?null:((spec.root%12)+12)%12;
  (spec.alter||[]).forEach(p=>isAlt.add(((p%12)+12)%12));
  (spec.warn||[]).forEach(p=>{ if(spec.pcs) isWarn.add(((p%12)+12)%12); });

  const hitW=[],hitB=[],badges=[],names=[];
  const badge=(cx,cy,txt,root,warn,alt)=>{
    const col=warn?"var(--fn-d)":"var(--brass)";
    badges.push(S("circle",{cx,cy,r:9.2,style:`fill:${root?col:"var(--surface)"};stroke:${col};stroke-width:1.6`},null));
    if(alt) badges.push(S("circle",{cx,cy,r:12.4,style:`fill:none;stroke:${col};stroke-width:1;stroke-dasharray:2 2`},null));
    if(txt) badges.push(S("text",{x:cx,y:cy+3.3,"text-anchor":"middle",
      style:`${MONO};font-size:${[...txt].length>2?7.8:9.5}px;font-weight:700;fill:${root?"var(--on-brass)":col}`},esc(txt)));
  };
  for(let w=0;w<whites;w++){
    const o=Math.floor(w/7), d=w%7, semi=o*12+WPAT[d], pc=semi%12, x=1+w*WW;
    let lit=false,lbl="",root=false,warn=false,alt=false;
    if(spec.abs){ if(on.has(semi)){lit=true;lbl=on.get(semi);root=isRoot.has(semi);warn=isWarn.has(semi);} }
    else if(pcMap.has(pc)){ lit=true; lbl=pcMap.get(pc); root=(pc===rootPc); warn=isWarn.has(pc); alt=isAlt.has(pc); }
    hitW.push(S("rect",{x,y:1,width:WW-1,height:WH,rx:2,
      style:`fill:var(--key-w);stroke:var(--ink-3);stroke-opacity:.55;stroke-width:1`},null));
    if(lit&&!spec.plain) hitW.push(S("rect",{x,y:1,width:WW-1,height:WH,rx:2,
      style:`fill:var(--brass);fill-opacity:${warn?.10:.17};stroke:var(--brass);stroke-width:1.2`},null));
    if(lit) badge(x+(WW-1)/2, WH-16, lbl, root, warn, alt);
    if(spec.showAllLabels) names.push(S("text",{x:x+(WW-1)/2,y:WH+14,"text-anchor":"middle",
      style:`${MONO};font-size:9px;fill:var(--ink-3)`},WNAME[d]));
  }
  for(let w=0;w<whites-1;w++){
    const d=w%7; if(d===2||d===6)continue;
    const o=Math.floor(w/7), semi=o*12+WPAT[d]+1, pc=semi%12, x=1+(w+1)*WW-BW/2;
    let lit=false,lbl="",root=false,warn=false,alt=false;
    if(spec.abs){ if(on.has(semi)){lit=true;lbl=on.get(semi);root=isRoot.has(semi);warn=isWarn.has(semi);} }
    else if(pcMap.has(pc)){ lit=true; lbl=pcMap.get(pc); root=(pc===rootPc); warn=isWarn.has(pc); alt=isAlt.has(pc); }
    hitB.push(S("rect",{x,y:1,width:BW,height:BH,rx:2,
      style:`fill:var(--key-b);stroke:var(--key-b);stroke-width:1`},null));
    if(lit&&!spec.plain) hitB.push(S("rect",{x,y:1,width:BW,height:BH,rx:2,
      style:`fill:var(--brass);fill-opacity:${warn?.42:.66};stroke:var(--brass);stroke-width:1`},null));
    if(lit) badge(x+BW/2, BH-13, lbl, root, warn, alt);
  }
  const frame=S("rect",{x:.5,y:.5,width:W-1,height:WH+1,rx:2.5,
    style:"fill:none;stroke:var(--ink-3);stroke-opacity:.75;stroke-width:1"},null);
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(spec.caption||"keyboard")}">${
    hitW.join("")+hitB.join("")+frame+badges.join("")+names.join("")}</svg>`;
}

/* ---------- guitar chord box ---------- */
function chordBox(spec){
  const f=spec.frets, deg=spec.deg||[];
  const played=f.filter(v=>v>0);
  const min=played.length?Math.min(...played):1, max=played.length?Math.max(...played):1;
  const openNut=(max<=4);
  const base=openNut?1:min;
  const SPAN=5, SW=22, FH=26, PL=28, PT=26, PR=12;
  const W=PL+SW*5+PR, H=PT+FH*SPAN+16;
  const x=i=>PL+i*SW, y=k=>PT+k*FH;
  const g=[];
  for(let k=0;k<=SPAN;k++) g.push(S("line",{x1:x(0),y1:y(k),x2:x(5),y2:y(k),
    style:`stroke:var(--ink-3);stroke-opacity:${(k===0&&openNut)?1:.7};stroke-width:${(k===0&&openNut)?3.4:1}`},null));
  for(let i=0;i<6;i++) g.push(S("line",{x1:x(i),y1:y(0),x2:x(i),y2:y(SPAN),
    style:"stroke:var(--ink-3);stroke-opacity:.7;stroke-width:1"},null));
  if(!openNut) g.push(S("text",{x:PL-9,y:y(0)+FH*.72,"text-anchor":"end",
    style:`${MONO};font-size:9.5px;fill:var(--ink-3)`},base+"fr"));
  f.forEach((v,i)=>{
    if(v<0) g.push(S("text",{x:x(i),y:PT-9.2,"text-anchor":"middle",
      style:`${MONO};font-size:13px;fill:var(--ink-3)`},"×"));
    else if(v===0){
      g.push(S("circle",{cx:x(i),cy:PT-13,r:7.4,
        style:"fill:none;stroke:var(--ink-3);stroke-opacity:.8;stroke-width:1.3"},null));
      if(deg[i]) g.push(S("text",{x:x(i),y:PT-9.8,"text-anchor":"middle",
        style:`${MONO};font-size:8.6px;font-weight:600;fill:var(--ink-2)`},esc(deg[i])));
    }
    else{
      const k=v-base;
      if(k<0||k>=SPAN) return;
      const cy=y(k)+FH/2;
      g.push(S("circle",{cx:x(i),cy,r:8.6,style:"fill:var(--brass);stroke:none"},null));
      if(deg[i]) g.push(S("text",{x:x(i),y:cy+3.3,"text-anchor":"middle",
        style:`${MONO};font-size:9px;font-weight:700;fill:var(--on-brass)`},esc(deg[i])));
    }
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(spec.caption||"chord shape")}">${g.join("")}</svg>`;
}

/* ---------- fretboard map ---------- */
function fretMap(){
  const FR=12, SW=34, ST=20, PL=26, PT=16, W=PL+FR*SW+16, H=PT+5*ST+22;
  const tune=[4,11,7,2,9,4]; // high e down to low E
  const names=["e","B","G","D","A","E"];
  const g=[];
  for(let s=0;s<6;s++) g.push(S("line",{x1:PL,y1:PT+s*ST,x2:PL+FR*SW,y2:PT+s*ST,
    style:`stroke:var(--line-2);stroke-width:${.7+s*.18}`},null));
  for(let f=0;f<=FR;f++) g.push(S("line",{x1:PL+f*SW,y1:PT,x2:PL+f*SW,y2:PT+5*ST,
    style:`stroke:var(--line-2);stroke-width:${f===0?3.2:1}`},null));
  [3,5,7,9].forEach(f=>g.push(S("circle",{cx:PL+(f-.5)*SW,cy:PT+5*ST+13,r:3.1,
    style:"fill:var(--line-2)"},null)));
  g.push(S("circle",{cx:PL+11.5*SW,cy:PT+5*ST+8,r:3.1,style:"fill:var(--line-2)"},null));
  g.push(S("circle",{cx:PL+11.5*SW,cy:PT+5*ST+18,r:3.1,style:"fill:var(--line-2)"},null));
  names.forEach((n,s)=>g.push(S("text",{x:PL-9,y:PT+s*ST+3.5,"text-anchor":"end",
    style:`${MONO};font-size:9.5px;fill:var(--ink-3)`},n)));
  for(let s=0;s<6;s++) for(let f=0;f<=FR;f++){
    const pc=(tune[s]+f)%12, i=WPAT.indexOf(pc);
    if(i<0) continue;                       // naturals only — the landmarks
    const cx=PL+(f===0?-11:(f-.5)*SW), cy=PT+s*ST;
    const oct=(f%12===0&&pc===4)||pc===0;
    g.push(S("circle",{cx,cy,r:7.4,style:`fill:var(--surface);stroke:var(--${oct?"brass":"line-2"});stroke-width:1.2`},null));
    g.push(S("text",{x:cx,y:cy+3.2,"text-anchor":"middle",
      style:`${MONO};font-size:8.6px;fill:var(--${oct?"brass":"ink-2"})`},WNAME[i]));
  }
  [3,5,7,9,12].forEach(f=>g.push(S("text",{x:PL+(f-.5)*SW,y:PT-5,"text-anchor":"middle",
    style:`${MONO};font-size:8.5px;fill:var(--ink-3)`},f)));
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Fretboard natural notes">${g.join("")}</svg>`;
}

/* ---------- circle of fifths ---------- */
function circleOfFifths(){
  const R=172, cx=R, cy=R, g=[];
  const ring=(r,w,fill)=>S("circle",{cx,cy,r,style:`fill:none;stroke:var(--line);stroke-width:${w}`},null);
  g.push(ring(R-6,1)); g.push(ring(R-46,1)); g.push(ring(R-86,1));
  for(let i=0;i<12;i++){
    const a0=(-90+i*30-15)*Math.PI/180;
    g.push(S("line",{x1:cx+Math.cos(a0)*(R-86),y1:cy+Math.sin(a0)*(R-86),
      x2:cx+Math.cos(a0)*(R-6),y2:cy+Math.sin(a0)*(R-6),
      style:"stroke:var(--line);stroke-width:1"},null));
    const a=(-90+i*30)*Math.PI/180;
    const maj=CIRCLE[i], min=majorScale(maj)[5];
    g.push(S("text",{x:cx+Math.cos(a)*(R-26),y:cy+Math.sin(a)*(R-26)+5,"text-anchor":"middle",
      style:`${MONO};font-size:15px;font-weight:700;fill:var(--ink)`},esc(maj)));
    g.push(S("text",{x:cx+Math.cos(a)*(R-66),y:cy+Math.sin(a)*(R-66)+4,"text-anchor":"middle",
      style:`${MONO};font-size:11.5px;fill:var(--ink-2)`},esc(min)+"m"));
    g.push(S("text",{x:cx+Math.cos(a)*(R+2),y:cy+Math.sin(a)*(R+2)+3,"text-anchor":"middle",
      style:`${MONO};font-size:8.5px;fill:var(--ink-3)`},esc(SIGS[i])));
  }
  g.push(S("text",{x:cx,y:cy-6,"text-anchor":"middle",
    style:`${UI};font-size:9px;font-weight:700;letter-spacing:.14em;fill:var(--ink-3)`},TX("CLOCKWISE")));
  g.push(S("text",{x:cx,y:cy+8,"text-anchor":"middle",
    style:`${UI};font-size:9px;font-weight:700;letter-spacing:.14em;fill:var(--brass)`},TX("= UP A 5th")));
  return `<svg viewBox="-12 -12 ${R*2+24} ${R*2+24}" width="${R*2+24}" height="${R*2+24}" role="img" aria-label="Circle of fifths">${g.join("")}</svg>`;
}

/* ---------- tables ---------- */
const tbl=(head,rows)=>`<div class="wrap-x"><table class="grid"><thead><tr>${
  head.map(h=>`<th>${acc(TX(h))}</th>`).join("")}</tr></thead><tbody>${
  rows.map(r=>`<tr>${r.map(c=>`<td>${acc(TX(c))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const fnChip=f=>`<span class="fn fn-${f}">${TX({T:"Tonic",S:"Subdom",D:"Dom"}[f])}</span>`;

const EXTRAS={
  intervals(){
    const rows=[
      ["0","Unison","P1","C – C",""],["1","Minor 2nd","m2","C – D"+FL,"the hardest dissonance"],
      ["2","Major 2nd","M2","C – D","the 9th, an octave up"],["3","Minor 3rd","m3","C – E"+FL,"makes a chord minor"],
      ["4","Major 3rd","M3","C – E","makes a chord major"],["5","Perfect 4th","P4","C – F","the sus4, the 11th"],
      ["6","Tritone","A4 / d5","C – F"+SH,"the unstable one — drives every dominant"],
      ["7","Perfect 5th","P5","C – G","the skeleton; power chords"],["8","Minor 6th","m6","C – A"+FL,"= "+SH+"5 inverted"],
      ["9","Major 6th","M6","C – A","the 6th, the 13th"],["10","Minor 7th","m7","C – B"+FL,"the dominant 7th"],
      ["11","Major 7th","M7","C – B","the leading tone"],["12","Octave","P8","C – C","same note, new register"]];
    return tbl(["Half steps","Interval","Short","From C","What it does"],rows);
  },
  fretboard(){
    return `<div class="wrap-x">${fretMap()}</div>
      <p class="fig-cap">${NOTE(`Natural notes only — the landmarks. Everything else is one fret either side of these. C and E highlighted so the octave shapes stand out.`)}</p>`;
  },
  diatonic(){
    const sc=majorScale("C");
    const rows=RN_MAJ.map((rn,i)=>{
      const n=chordOn(sc,i,3), q=triadQuality(n);
      return [`<span class="rn">${rn}</span>`,esc(n[0]+q),esc(n.join(" ")),fnChip(FN_MAJ[i])];
    });
    return tbl(["Numeral","Chord","Notes","Function"],rows);
  },
  "function"(){
    return `<div class="wrap-x"><table class="grid"><tbody>
      <tr><td>${fnChip("T")}</td><td class="rn">I &nbsp; vi &nbsp; iii</td><td>${NOTE(`Home. Rest. Nothing owed.`)}</td></tr>
      <tr><td>${fnChip("S")}</td><td class="rn">IV &nbsp; ii</td><td>${NOTE(`Departure. Motion away from home.`)}</td></tr>
      <tr><td>${fnChip("D")}</td><td class="rn">V &nbsp; vii°</td><td>${NOTE(`Tension. Contains the leading tone. Demands the tonic.`)}</td></tr>
      </tbody></table></div>
      <p class="fig-cap">${NOTE(`The default sentence is T → S → D → T. Any chord can be swapped for another in the same family without changing the meaning of the sentence.`)}</p>`;
  },
  relative(){
    const rows=CIRCLE.map((k,i)=>[esc(k)+" "+TX("major"),esc(majorScale(k)[5])+" "+TX("minor"),esc(SIGS[i]||"—")]);
    return tbl(["Major","Relative minor","Key signature"],rows);
  },
  minorkeys(){
    return `<div class="wrap-x"><table class="grid"><thead><tr>
      <th>${TX(`Form of A minor`)}</th><th>${TX(`Notes`)}</th><th>${TX(`What it gives you`)}</th></tr></thead><tbody>
      <tr><td>${TX(`Natural`)}</td><td>A B C D E F G</td><td>${NOTE("i ii° "+FL+"III iv v "+FL+"VI "+FL+"VII — no leading tone, no pull")}</td></tr>
      <tr><td>${TX(`Harmonic`)}</td><td>A B C D E F G${SH}</td><td>${NOTE("a real <b>V</b> and <b>V7</b>, plus vii°7 and the "+FL+"VI–V flamenco step")}</td></tr>
      <tr><td>${TX(`Melodic`)}</td><td>A B C D E F${SH} G${SH}</td><td>${NOTE(`IV major and ii minor — smooths the gap harmonic minor opens`)}</td></tr>
      </tbody></table></div>
      <p class="fig-cap">${NOTE(`Treat these as three chord suppliers for one key, not three scales to practise. Real minor-key music mixes all three freely.`)}</p>`;
  },
  circle(){ return `<div class="circle-wrap">${circleOfFifths()}</div>`; },
  progressions(){
    const rows=[
      ["I – V – vi – IV","C G Am F","The axis. Half of modern pop."],
      ["I – vi – IV – V","C Am F G","Doo-wop, 50s ballads."],
      ["ii – V – I","Dm G7 Cmaj7","The atom of jazz."],
      ["I – IV – V","C F G","Blues, rock, folk — pure function."],
      ["vi – IV – I – V","Am F C G","The axis started on the minor."],
      ["I – "+FL+"VII – IV","C B"+FL+" F","Mixolydian rock. Borrowed "+FL+"VII."],
      ["i – "+FL+"VII – "+FL+"VI – V","Am G F E","Andalusian. Flamenco, metal, film."],
      ["I – V – vi – iii – IV – I – IV – V","C G Am Em F C F G","Pachelbel. Descending, endless."],
      ["12-bar blues","I I I I | IV IV I I | V IV I V","Its own universe."]];
    return tbl(["Progression","In C","Why it exists"],rows);
  },
  seventhtable(){
    const rows=[
      ["maj7","1 3 5 7","C E G B","Tonic. Calm, floating, resolved but open."],
      ["7","1 3 5 "+FL+"7","C E G B"+FL,"Dominant. Contains a tritone. Wants to move."],
      ["m7","1 "+FL+"3 5 "+FL+"7","C E"+FL+" G B"+FL,"Minor, but soft — the default minor of jazz and soul."],
      ["m7"+FL+"5","1 "+FL+"3 "+FL+"5 "+FL+"7","C E"+FL+" G"+FL+" B"+FL,"Half-diminished. The ii of a minor key."],
      ["°7","1 "+FL+"3 "+FL+"5 "+FL+FL+"7","C E"+FL+" G"+FL+" B"+FL+FL,"Symmetrical. Pure connector, resolves four ways."],
      ["mMaj7","1 "+FL+"3 5 7","C E"+FL+" G B","Harmonic minor's tonic. Noir, unease, Bond."]];
    return tbl(["Symbol","Formula","On C","Where it lives"],rows);
  },
  diatonic7(){
    const sc=majorScale("C");
    const rows=RN_MAJ.map((rn,i)=>{
      const n=chordOn(sc,i,4), q=seventhQuality(n);
      const num=["Imaj7","iim7","iiim7","IVmaj7","V7","vim7","viim7"+FL+"5"][i];
      return [`<span class="rn">${num}</span>`,esc(n[0]+q),esc(n.join(" ")),fnChip(FN_MAJ[i])];
    });
    return tbl(["Numeral","Chord","Notes","Function"],rows);
  },
  secondary(){
    const rows=[
      ["V7/ii","A7 → Dm","A7 is V7 of D"],["V7/iii","B7 → Em","B7 is V7 of E"],
      ["V7/IV","C7 → F","the tonic itself turns dominant"],["V7/V","D7 → G","the most common of all"],
      ["V7/vi","E7 → Am","the one that sounds like sunrise"]];
    return tbl(["Numeral","In C major","Note"],rows);
  },
  borrowed(){
    const rows=[
      ["iv","Fm","The minor four. Instant ache under a major key."],
      [FL+"VII","B"+FL,"Rock's favourite. Mixolydian, unresolved lift."],
      [FL+"VI","A"+FL,"Weight, cinema, the pre-final-chorus drop."],
      [FL+"III","E"+FL,"Sudden distance. Often paired with "+FL+"VI."],
      ["ii° / iim7"+FL+"5","Dm7"+FL+"5","Darkens the approach to V."],
      ["I (Picardy)","C in A minor","A minor piece ending major. Old trick, still works."]];
    return tbl(["Chord","In C major","What it does"],rows);
  },
  modes(){
    const rows=[
      ["Ionian","major","—","I – IV – V","the reference"],
      ["Dorian","minor","natural 6","i – IV","hopeful minor; funk, folk, Santana"],
      ["Phrygian","minor",FL+"2","i – "+FL+"II","spanish, menacing"],
      ["Lydian","major",SH+"4","I – II","wonder, floating; film"],
      ["Mixolydian","major",FL+"7","I – "+FL+"VII","rock, blues, celtic"],
      ["Aeolian","minor","—","i – "+FL+"VI – "+FL+"VII","natural minor"],
      ["Locrian","dim",FL+"2 "+FL+"5","—","theoretical; no stable tonic"]];
    return tbl(["Mode","Base","Characteristic note","Defining move","Sound"],rows);
  }
};

/* ---------- staff (VexFlow, lazy) ---------- */
const staffQueue=[];
function mountStaff(host,spec){ staffQueue.push([host,spec]); }
function drawStaff(host,spec){
  if(host.dataset.done) return;
  host.dataset.done="1";
  try{
    const n0=(spec.keys||[]).length||1;
    const VF=Vex.Flow, w=spec.width||Math.round(64+n0*(spec.dur==="8"?30:56)), h=300;
    const r=new VF.Renderer(host,VF.Renderer.Backends.SVG);
    r.resize(w,h);
    const ctx=r.getContext();
    const stave=new VF.Stave(0,110,w-4);
    stave.addClef(spec.clef||"treble");
    stave.setContext(ctx).draw();
    const notes=(spec.keys||[]).map(k=>{
      const keys=Array.isArray(k)?k:[k];
      const n=new VF.StaveNote({keys,duration:spec.dur||"w"});
      keys.forEach((kk,i)=>{
        const acc=kk.split("/")[0].slice(1);
        if(acc) n.addModifier(new VF.Accidental(acc),i);
      });
      return n;
    });
    if(notes.length) VF.Formatter.FormatAndDraw(ctx,stave,notes);
    host.querySelectorAll("*").forEach(el=>{
      const f=el.getAttribute("fill"); if(f&&f!=="none") el.setAttribute("fill","currentColor");
      const s=el.getAttribute("stroke"); if(s&&s!=="none") el.setAttribute("stroke","currentColor");
    });
    /* Crop to what was actually drawn: ledger lines can run far above or below
       the stave, so a fixed canvas either clips them or leaves dead space. */
    const svg=host.querySelector("svg");
    if(svg){
      const b=svg.getBBox(), p=5;
      svg.removeAttribute("width"); svg.removeAttribute("height");
      svg.setAttribute("viewBox",`${b.x-p} ${b.y-p} ${b.width+p*2} ${b.height+p*2}`);
      svg.style.width=(b.width+p*2)+"px";
      svg.style.height="auto";
    }
  }catch(e){ host.innerHTML=`<span class="fig-cap">notation unavailable</span>`; }
}

/* ---------- build the document ---------- */
const slug=s=>s.toLowerCase().replace(/<[^>]+>/g,"").replace(/&[a-z]+;/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,44);
const TICK=`<svg class="tick" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M2.5 8.5l3.4 3.4L13.5 4.3" style="fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"/></svg>`;

function figures(t){
  const out=[];
  const arr=v=>v?(Array.isArray(v)?v:[v]):[];
  arr(t.kb).forEach(s=>out.push(`<figure class="fig">${keyboard(s)}${s.caption?`<figcaption class="fig-cap">${acc(CAP(s.caption))}</figcaption>`:""}</figure>`));
  arr(t.gt).forEach(s=>out.push(`<figure class="fig">${chordBox(s)}${s.caption?`<figcaption class="fig-cap">${acc(esc(CAP(s.caption)))}</figcaption>`:""}</figure>`));
  arr(t.st).forEach((s,i)=>out.push(`<figure class="fig"><div class="vf" data-staff="${encodeURIComponent(JSON.stringify(s))}"></div>${s.caption?`<figcaption class="fig-cap">${acc(CAP(s.caption))}</figcaption>`:""}</figure>`));
  return out.length?`<div class="figs">${out.join("")}</div>`:"";
}

let counter=0;
const doc=document.getElementById("doc");
const nav=document.getElementById("navlist");
const midStage=Math.floor(STAGES.length/2);
const BLK={c:"Concept",w:"Why",o:"Own it"};
let spy=null;

function buildDoc(){
  counter=0;
  doc.innerHTML=STAGES.map((st,si)=>{
    const topics=st.topics.map(t=>{
      counter++;
      const id=slug(t.t);                       // always the English title: progress keys stay stable across languages
      const title=L(t,"t");
      const extra=t.x&&EXTRAS[t.x]?`<div class="extra">${EXTRAS[t.x]()}</div>`:"";
      const f=L(t,"f");
      return `<li class="topic" id="t-${id}" data-id="${id}">
        <button class="node" type="button" aria-label="${esc(title.replace(/<[^>]+>/g,""))}" aria-pressed="false">
          <span class="num">${counter}</span>${TICK}</button>
        <div class="card">
          <div class="card-head"><h3 class="t-title">${title}</h3>${f?`<span class="formula">${acc(f)}</span>`:""}</div>
          <div class="blk"><div class="blk-l">${esOn()?ES.ui["blk-c"]:BLK.c}</div><p>${acc(L(t,"c"))}</p></div>
          <div class="blk"><div class="blk-l">${esOn()?ES.ui["blk-w"]:BLK.w}</div><p>${acc(L(t,"w"))}</p></div>
          <div class="blk blk-own"><div class="blk-l">${esOn()?ES.ui["blk-o"]:BLK.o}</div><p>${acc(L(t,"o"))}</p></div>
          ${extra}${figures(t)}
        </div></li>`;
    }).join("");
    return `<section class="stage" id="s-${st.id}"${si===midStage?' data-mid="1"':""}>
      <div class="stage-head"><span class="stage-num">${st.num}</span><span class="inlay"></span>
        <p class="stage-sub">${esc(LS(st,"sub"))}</p>
        <h2 class="stage-name">${esc(LS(st,"name"))}</h2>
        <p class="stage-blurb">${acc(LS(st,"blurb"))}</p></div>
      <ol class="topics">${topics}</ol></section>`;
  }).join("");

  nav.innerHTML=STAGES.map(st=>`<li><a href="#s-${st.id}" data-s="${st.id}">
    <span class="n">${st.num}</span><span>${esc(LS(st,"name"))}</span><span class="c" data-count="${st.id}"></span></a></li>`).join("");
  const tot=document.getElementById("total"); if(tot) tot.textContent=counter;

  /* staves — lazily drawn as they scroll into view */
  staffQueue.length=0;
  doc.querySelectorAll("[data-staff]").forEach(el=>{
    mountStaff(el,JSON.parse(decodeURIComponent(el.dataset.staff)));
  });
  if(window.Vex){
    const io=new IntersectionObserver((es,o)=>es.forEach(e=>{
      if(e.isIntersecting){ const q=staffQueue.find(q=>q[0]===e.target); if(q) drawStaff(q[0],q[1]); o.unobserve(e.target); }
    }),{rootMargin:"400px"});
    staffQueue.forEach(([host])=>io.observe(host));
  }

  /* scroll spy */
  if(spy) spy.disconnect();
  const links=[...nav.querySelectorAll("a")];
  spy=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting) links.forEach(a=>a.classList.toggle("on",a.dataset.s===e.target.id.slice(2)));
  }),{rootMargin:"-10% 0px -75% 0px"});
  doc.querySelectorAll(".stage").forEach(s=>spy.observe(s));
}
buildDoc();

/* ---------- progress ---------- */
const KEY="chords-roadmap.v1";
let done=new Set();
try{ done=new Set(JSON.parse(localStorage.getItem(KEY)||"[]")); }catch(e){}
const save=()=>{ try{ localStorage.setItem(KEY,JSON.stringify([...done])); }catch(e){} };
function paint(){
  document.querySelectorAll(".topic").forEach(li=>{
    const on=done.has(li.dataset.id);
    li.classList.toggle("done",on);
    li.querySelector(".node").setAttribute("aria-pressed",on?"true":"false");
  });
  STAGES.forEach(st=>{
    const n=st.topics.filter(t=>done.has(slug(t.t))).length;
    const el=document.querySelector(`[data-count="${st.id}"]`);
    if(el) el.textContent=`${n}/${st.topics.length}`;
  });
  const pct=Math.round(done.size/counter*100);
  document.querySelector(".prog-fill").style.width=pct+"%";
  document.querySelector(".prog-txt").textContent=`${done.size} ${esOn()?ES.ui.of:"of"} ${counter} · ${pct}%`;
}
doc.addEventListener("click",e=>{
  const b=e.target.closest(".node"); if(!b) return;
  const id=b.closest(".topic").dataset.id;
  done.has(id)?done.delete(id):done.add(id);
  save(); paint();
});
document.getElementById("reset").addEventListener("click",()=>{
  if(confirm(esOn()?ES.ui["confirm-reset"]:"Clear all progress?")){ done.clear(); save(); paint(); }
});
paint();

/* ---------- view toggle ---------- */
document.querySelectorAll("#view-seg button").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll("#view-seg button").forEach(x=>x.setAttribute("aria-pressed","false"));
  b.setAttribute("aria-pressed","true");
  document.body.dataset.view=b.dataset.view;
  try{ localStorage.setItem(KEY+".view",b.dataset.view); }catch(e){}
}));
try{
  const v=localStorage.getItem(KEY+".view");
  if(v){ const b=document.querySelector(`#view-seg button[data-view="${v}"]`); if(b) b.click(); }
}catch(e){}

/* ---------- filter ---------- */
const filter=document.getElementById("filter");
filter.addEventListener("input",()=>{
  const q=filter.value.trim().toLowerCase();
  document.querySelectorAll(".stage").forEach(sec=>{
    let any=false;
    sec.querySelectorAll(".topic").forEach(li=>{
      const hit=!q||li.textContent.toLowerCase().includes(q);
      li.hidden=!hit; if(hit) any=true;
    });
    sec.hidden=!any;
  });
});

/* ---------- bench: key lab ---------- */
/* Practical spellings per mode: nobody writes in A♭ minor (7 flats) when
   G♯ minor (5 sharps) is the same keyboard. */
const ROOTS={
  major:["C","G","D","A","E","B","F"+SH,"D"+FL,"A"+FL,"E"+FL,"B"+FL,"F"],
  minor:["A","E","B","F"+SH,"C"+SH,"G"+SH,"E"+FL,"B"+FL,"F","C","G","D"]
};
let labKey="C", labMode="major";
const labPick=document.getElementById("lab-pick");
function drawPicker(){
  labPick.innerHTML=ROOTS[labMode].map(r=>
      `<button class="pick" type="button" data-k="${r}" aria-pressed="${r===labKey}">${acc(r)}</button>`).join("")
    +`<span class="sep"></span>`
    +["major","minor"].map(m=>
      `<button class="pick" type="button" data-m="${m}" aria-pressed="${m===labMode}">${TX(m)}</button>`).join("");
}
drawPicker();
function renderLab(){
  let scale, rn, fn, tonicIdx;
  if(labMode==="major"){ scale=majorScale(labKey); rn=RN_MAJ; fn=FN_MAJ; tonicIdx=0; }
  else{
    // natural minor = major scale of the relative major, rotated
    const li=LETTERS.indexOf(labKey[0]), r=pcOf(labKey);
    scale=[0,2,3,5,7,8,10].map((s,i)=>spellAt(li+i,(r+s)%12));
    rn=RN_MIN; fn=FN_MIN; tonicIdx=0;
  }
  const rows=rn.map((num,i)=>{
    const t3=chordOn(scale,i,3), t4=chordOn(scale,i,4);
    return [`<span class="rn">${num}</span>`,esc(t3[0]+triadQuality(t3)),esc(t3[0]+seventhQuality(t4)),
      esc(t3.join(" ")),fnChip(fn[i])];
  });
  const pcs=scale.map(pcOf);
  const degLabels = labMode==="major"?["1","2","3","4","5","6","7"]:["1","2",FL+"3","4","5",FL+"6",FL+"7"];
  const order=pcs.map((p,i)=>[p,degLabels[i]]).sort((a,b)=>a[0]-b[0]);
  document.getElementById("lab-out").innerHTML=
    `<div class="chips"><span class="chip"><b>${acc(esc(labKey))} ${TX(labMode)}</b></span>`+
    scale.map((n,i)=>`<span class="chip">${acc(esc(n))} <b>${acc(degLabels[i])}</b></span>`).join("")+
    (labMode==="minor"?`<span class="chip">${esOn()?ES.ui.raise7:"raise the 7th →"} <b>${acc(esc(spellAt(LETTERS.indexOf(labKey[0])+6,(pcOf(labKey)+11)%12)))}</b> ${esOn()?ES.ui.raise7b:"gives you a real V7"}</span>`:"")+
    `</div>`+
    tbl(["Numeral","Triad","Seventh","Notes","Function"].map(TX),rows)+
    `<div class="fig">${keyboard({root:pcOf(labKey),pcs:order.map(o=>o[0]),labels:order.map(o=>o[1]),octaves:1})}</div>`;
}
labPick.addEventListener("click",e=>{
  const b=e.target.closest(".pick"); if(!b) return;
  if(b.dataset.k) labKey=b.dataset.k;
  if(b.dataset.m&&b.dataset.m!==labMode){
    labMode=b.dataset.m;
    // keep the same sounding key across the switch, respelled for the new mode
    const pc=pcOf(labKey);
    labKey=ROOTS[labMode].find(r=>pcOf(r)===pc)||ROOTS[labMode][0];
  }
  drawPicker(); renderLab();
});
renderLab();

/* masthead legend — a C minor chord shown the three ways the roadmap uses */
document.getElementById("legend-figs").innerHTML=
  `<figure class="fig">${keyboard({root:0,pcs:[0,3,7],labels:["1",FL+"3","5"]})}</figure>`+
  `<figure class="fig">${chordBox({frets:[-1,3,5,5,4,3],deg:["","1","5","1",FL+"3","5"]})}</figure>`;

function buildBench(){
document.getElementById("bench-circle").innerHTML=EXTRAS.circle();
document.getElementById("bench-formulas").innerHTML=tbl(["Symbol","Formula","On C"],[
  ["C","1 3 5","C E G"],["Cm","1 "+FL+"3 5","C E"+FL+" G"],
  ["Cdim","1 "+FL+"3 "+FL+"5","C E"+FL+" G"+FL],["Caug","1 3 "+SH+"5","C E G"+SH],
  ["Csus2","1 2 5","C D G"],["Csus4","1 4 5","C F G"],
  ["C6","1 3 5 6","C E G A"],["Cm6","1 "+FL+"3 5 6","C E"+FL+" G A"],
  ["Cadd9","1 3 5 9","C E G D"],["Cmaj7","1 3 5 7","C E G B"],
  ["C7","1 3 5 "+FL+"7","C E G B"+FL],["Cm7","1 "+FL+"3 5 "+FL+"7","C E"+FL+" G B"+FL],
  ["Cm7"+FL+"5","1 "+FL+"3 "+FL+"5 "+FL+"7","C E"+FL+" G"+FL+" B"+FL],
  ["C°7","1 "+FL+"3 "+FL+"5 "+FL+FL+"7","C E"+FL+" G"+FL+" B"+FL+FL],
  ["CmMaj7","1 "+FL+"3 5 7","C E"+FL+" G B"],
  ["C9","1 3 5 "+FL+"7 9","C E G B"+FL+" D"],["Cmaj9","1 3 5 7 9","C E G B D"],
  ["Cm9","1 "+FL+"3 5 "+FL+"7 9","C E"+FL+" G B"+FL+" D"],
  ["C11","1 5 "+FL+"7 9 11","C G B"+FL+" D F"],["C13","1 3 "+FL+"7 13","C E B"+FL+" A"],
  ["C7"+FL+"9","1 3 5 "+FL+"7 "+FL+"9","C E G B"+FL+" D"+FL],
  ["C7"+SH+"9","1 3 5 "+FL+"7 "+SH+"9","C E G B"+FL+" D"+SH],
  ["C7"+SH+"11","1 3 "+FL+"7 "+SH+"11","C E B"+FL+" F"+SH],
  ["C7alt","1 3 "+FL+"7 + bent 5ths & 9ths","C E B"+FL+" D"+FL+" A"+FL]
]);
document.getElementById("bench-intervals").innerHTML=EXTRAS.intervals();
}
buildBench();

/* ---------- language ---------- */
const EN_HTML=new Map();
function applyUI(){
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    if(!EN_HTML.has(el)) EN_HTML.set(el,el.innerHTML);
    const k=el.dataset.i18n;
    el.innerHTML=(LANG==="es"&&typeof ES==="object"&&ES.ui[k])?ES.ui[k]:EN_HTML.get(el);
  });
  const f=document.getElementById("filter");
  if(f) f.placeholder=esOn()?ES.ui.filter:"Filter topics\u2026";
  document.documentElement.lang=LANG;
  document.querySelectorAll("#lang-seg button").forEach(b=>
    b.setAttribute("aria-pressed", b.dataset.lang===LANG?"true":"false"));
}
document.querySelectorAll("#lang-seg button").forEach(b=>b.addEventListener("click",()=>{
  if(b.dataset.lang===LANG) return;
  LANG=b.dataset.lang;
  try{ localStorage.setItem(LANGKEY,LANG); }catch(e){}
  applyUI(); buildDoc(); paint(); buildBench(); drawPicker(); renderLab();
  const q=document.getElementById("filter"); if(q&&q.value) q.dispatchEvent(new Event("input"));
}));
applyUI();

})();
