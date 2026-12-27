/* ---------- Prancis, Jerman, Latin ---------- */
const Bahasa=(()=>{
const NAME={en:'Inggris',fr:'Prancis',de:'Jerman',la:'Latin'};

/* potongan data dikompres gzip; kalau server sudah membukanya, langsung dibaca.
   TEKS: versi artifact tidak mengirim berkas biner ke pengunjung publik, jadi potongannya disimpan sebagai base64 */
const TEKS=false;
async function unzip(u){
  const r=await fetch(TEKS?u.replace(/gz$/,'txt'):u);if(!r.ok)throw new Error(u);
  const b=TEKS?Uint8Array.from(atob((await r.text()).trim()),c=>c.charCodeAt(0)):new Uint8Array(await r.arrayBuffer());
  if(b[0]===0x1f&&b[1]===0x8b){
    if(!('DecompressionStream' in window))throw Object.assign(new Error('lama'),{lama:true});
    return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
  }
  return JSON.parse(new TextDecoder().decode(b));
}
const cache=new Map();
function load(u){
  if(!cache.has(u))cache.set(u,(u.endsWith('.json')?json(u):unzip(u)).catch(e=>{cache.delete(u);throw e}));
  return cache.get(u);
}

/* ---------- Prancis dan Jerman ---------- */
const at=(starts,k)=>{let lo=0,hi=starts.length;while(lo<hi){const m=lo+hi>>1;if(starts[m]<=k)lo=m+1;else hi=m}return Math.max(0,lo-1)};
const lower=(c,k)=>{let lo=0,hi=c.length;while(lo<hi){const m=lo+hi>>1;if(c[m][0]<k)lo=m+1;else hi=m}return lo};
async function rows(lang,kind,k){
  const meta=await load('l/'+lang+'/meta.json');
  const c=await load('l/'+lang+'/'+kind+at(kind==='d'?meta.s:meta.f,k)+'.gz');
  const out=[];for(let i=lower(c,k);i<c.length&&c[i][0]===k;i++)out.push(c[i]);
  return out;
}
/* l'ombre -> ombre, j'ai -> ai */
const elided=w=>w.match(/^(?:l|d|j|n|s|c|m|t|qu|jusqu|lorsqu|puisqu)'(.+)$/)?.[1];
/* aturan sederhana untuk bentuk yang tidak ada di daftar */
const ENDS={fr:['s','e','es','x'],de:['e','er','es','en','em','n','s']};
async function modern(lang,word){
  const typed=word!==fold(word),out=[],seen=new Set();
  const add=(r,form)=>{if(!seen.has(r[1])){seen.add(r[1]);out.push({lang,word:r[1],en:r[2],id:r[3],bridged:r[4],form})}};
  const direct=await rows(lang,'d',fold(word));
  /* kalau aksennya diketik, hormati aksennya */
  const exact=direct.filter(r=>r[1].toLowerCase()===word);
  const forms=async()=>{for(const f of await rows(lang,'f',fold(word)))for(const l of f[1].split('|'))for(const r of await rows(lang,'d',fold(l.toLowerCase())))if(r[1]===l)add(r,word)};
  for(const r of exact)add(r);
  /* "häuser" harus menuju Haus, bukan ke nama "Hauser" yang hanya beda titik dua */
  if(typed&&!exact.length)await forms();
  if(!typed||!exact.length)for(const r of direct)add(r);
  await forms();
  if(!out.length){
    const short=lang==='fr'&&elided(word);
    if(short)return modern(lang,short);
    for(const e of ENDS[lang]){
      const k=fold(word);if(!k.endsWith(e)||k.length-e.length<4)continue;
      for(const r of await rows(lang,'d',k.slice(0,-e.length)))add(r,word);
      if(out.length)break;
    }
  }
  return out;
}
/* kata majemuk Jerman: Weltschmerz = Welt + Schmerz */
async function compound(word){
  const k=fold(word);if(k.length<8||k.includes(' '))return null;
  for(let i=k.length-3;i>=3;i--){
    const head=(await rows('de','d',k.slice(0,i)))[0];if(!head)continue;
    for(const link of['','s','es','n','en']){
      if(!k.startsWith(link,i))continue;
      const t=k.slice(i+link.length);if(t.length<4)continue;
      const tail=(await rows('de','d',t))[0];
      if(tail)return[head,tail].map(r=>({lang:'de',word:r[1],en:r[2],id:r[3],bridged:r[4]}));
    }
  }
  return null;
}

/* ---------- Latin ---------- */
const lat=s=>fold(s.toLowerCase()).replace(/j/g,'i').replace(/v/g,'u');
const push=(m,k,v)=>{const l=m.get(k);if(l)l.push(v);else m.set(k,[v])};
function index(records){
  const m=new Map();
  for(const r of records)r[0].forEach((s,i)=>{if(s!==null)push(m,lat(s),[r,i+1])});
  return m;
}
let coreP;const stems=new Map();
const core=()=>coreP||=load('l/la/core.gz').then(c=>{
  const ends=new Map();for(const x of c.inf)push(ends,lat(x[4]),x);
  return{ends,idx:index(c.c),u:c.u};
}).catch(e=>{coreP=null;throw e});
async function stemsFor(pre){
  const m=await load('l/la/meta.json');if(!(pre in m.p))return null;
  const n=m.p[pre];
  if(!stems.has(n))stems.set(n,load('l/la/d'+n+'.gz').then(index).catch(e=>{stems.delete(n);throw e}));
  return stems.get(n);
}
const WEIGHT={A:8,B:6,C:5,D:3,E:2,F:1,X:3};
/* boleh tidaknya akhiran dipakai pada entri ini (aturan WORDS) */
function fits(r,stem,x){
  const[st,pos,d,v,g]=r,[ipos,id,iv,key,,,,extra]=x;
  if(key&&key!==stem)return false;
  if(ipos!==pos&&!(pos==='V'&&(ipos==='VPAR'||ipos==='SUPINE')))return false;
  if(pos==='ADV'||pos==='CONJ'||pos==='INTERJ')return true;
  if(pos==='PREP')return extra===g;
  if(!((id===d&&iv===v)||(!id&&!iv&&d!==9)||(id===d&&!iv)))return false;
  if(pos==='N')return extra==='X'||extra===g||g==='X'||(extra==='C'&&(g==='M'||g==='F'))||(g==='C'&&(extra==='M'||extra==='F'));
  if(ipos==='V'){
    const[voice,mood,per]=extra.split(' ');
    if(g==='DEP'&&voice==='ACTIVE'&&mood!=='INF')return false;
    if(g==='IMPERS'&&per!=='3'&&per!=='0')return false;
  }
  return true;
}
async function parse(f){
  const c=await core(),near=f.length>1?await stemsFor(f.slice(0,2)):null,found=new Map();
  for(let k=Math.min(8,f.length);k>=0;k--){
    const stem=f.slice(0,f.length-k),infs=c.ends.get(f.slice(f.length-k));if(!infs)continue;
    const cands=(stem.length<2?c.idx.get(stem):near?.get(stem))||[];
    for(const[r,n]of cands)for(const x of infs){
      if(!fits(r,n,x))continue;
      const score=(WEIGHT[x[5][1]]||0)/8+(x[5][0]==='X'?0:-1);
      const key=r[6]+'|'+r[1]+'|'+r[9];
      let e=found.get(key);if(!e)found.set(key,e={r,forms:new Map()});
      const desc=r[4]==='DEP'?x[6].replace(' pasif',' (deponen, artinya aktif)'):x[6];
      if(!(e.forms.get(desc)>=score))e.forms.set(desc,score);
    }
  }
  return[...found.values()].map(({r,forms})=>{
    const best=[...forms].sort((a,b)=>b[1]-a[1]);
    const lemma=lat(r[6].split(',')[0])===f;
    return{lang:'la',word:r[6].split(',')[0],head:r[6],label:r[7],english:r[8],indo:r[9],
      forms:best.slice(0,4).map(x=>x[0]),lemma,
      score:(WEIGHT[r[5][1]]||0)+(r[5][0]==='X'?.5:r[5][0]==='C'?.3:-1.5)+best[0][1]+(lemma?1.5:0)+(r[1]==='V'?.05:0)};
  }).sort((a,b)=>b.score-a.score);
}
const TAIL=[['dem','-dem = yang sama'],['dam','-dam = tertentu, suatu'],['libet','-libet = siapa saja, apa saja'],['cumque','-cumque = ... pun'],['que','-que = setiap, pun']];
const ENCLITIC=[['que','-que = dan'],['ne','-ne = penanda tanya'],['ue','-ve = atau'],['cum','-cum = bersama']];
async function latin(word){
  const f=lat(word);if(!/^[a-z]+$/.test(f))return[];
  let out=await parse(f);
  const u=(await core()).u[f];
  if(u)out=[...u.map(([w,english,indo])=>({lang:'la',word:w,head:w,label:'bentuk khusus',english,indo,forms:[],lemma:false,score:7})),...out].sort((a,b)=>b.score-a.score);
  if(!out.length)for(const[end,note]of ENCLITIC){
    if(!f.endsWith(end)||f.length-end.length<2)continue;
    out=(await parse(f.slice(0,-end.length))).map(x=>({...x,lemma:false,clitic:note}));
    if(out.length)break;
  }
  /* kata ganti berimbuhan: idem, eundem, quidam, quilibet */
  if(!out.length)for(const[end,note]of TAIL){
    if(!f.endsWith(end))continue;
    const s=f.slice(0,-end.length),tries=end==='dem'?[s,s+'s',s+'d',s.replace(/n$/,'m')]:[s];
    for(const t of tries){
      out=(await parse(t)).filter(x=>x.label==='pronomina'&&(end!=='dem'||x.head.startsWith('is,'))).map(x=>({...x,lemma:false,clitic:note}));
      if(out.length)break;
    }
    if(out.length)break;
  }
  return out.slice(0,5);
}

/* ---------- gabungan ---------- */
/* satu bahasa gagal dimuat tidak menghentikan yang lain */
let old=false;
const safe=p=>p.catch(e=>{if(e?.lama&&!old){old=true;toast('HP ini terlalu lama untuk membuka kamus Prancis, Jerman, dan Latin.')}return[]});
async function search(word){
  const phrase=word.includes(' ');
  /* aksen khas Prancis atau Jerman berarti bukan Latin */
  const[fr,de,la]=await Promise.all([safe(modern('fr',word)),safe(modern('de',word)),phrase||/[àâçéèêëîïôùûüÿœäöß]/.test(word)?[]:safe(latin(word))]);
  const list=[{lang:'fr',hits:fr},{lang:'de',hits:de},{lang:'la',hits:la}].filter(x=>x.hits.length);
  /* "kuat": kata itu sendiri dikenal, bukan cuma kebetulan cocok dengan akhiran Latin */
  list.strong=fr.length>0||de.length>0||la.some(x=>x.lemma||(word.length>=6&&!x.clitic&&x.score>=6.5));
  return list;
}
const has=async(word,lang)=>(lang==='la'?await safe(latin(word)):await safe(modern(lang,word)));

/* ---------- kata tugas ---------- */
const table=t=>new Map(t.split(';').map(x=>{const i=x.indexOf('=');return[x.slice(0,i).trim(),x.slice(i+1).trim()]}));
const FUNC={
fr:table(`le=si, itu (penanda benda maskulin);la=si, itu (penanda benda feminin), atau dia;les=para, -nya (jamak);l=si, itu;un=sebuah, seorang (maskulin);une=sebuah, seorang (feminin);des=beberapa; dari para;du=dari, sebagian dari;de=dari; milik;d=dari; milik;à=ke, di, kepada;au=ke, di (à + le);aux=ke, di (jamak);en=di, ke; darinya;dans=di dalam;sur=di atas; tentang;sous=di bawah;avec=dengan;sans=tanpa;pour=untuk;par=oleh, lewat;chez=di rumah, di tempat;et=dan;ou=atau;où=di mana;mais=tetapi;donc=jadi;car=karena;si=jika; sangat;que=yang, bahwa; apa;qui=siapa; yang;quoi=apa;je=aku;j=aku;tu=kamu;il=dia (laki-laki), itu;elle=dia (perempuan);on=kita, orang;nous=kami, kita;vous=Anda, kalian;ils=mereka;elles=mereka (perempuan);me=aku (objek);te=kamu (objek);se=diri sendiri;lui=dia, kepadanya;leur=milik mereka, kepada mereka;moi=aku;toi=kamu;eux=mereka;mon=milikku;ma=milikku;mes=milikku (jamak);ton=milikmu;ta=milikmu;son=miliknya;sa=miliknya;ses=miliknya (jamak);notre=milik kami;votre=milik Anda;ce=ini, itu;cet=ini, itu;cette=ini, itu;ces=ini, itu (jamak);ça=itu;ne=tidak (dipakai bersama pas, jamais);n=tidak;pas=tidak;plus=lebih; tidak lagi;jamais=tidak pernah;rien=tidak ada apa-apa;très=sangat;bien=baik; sekali;aussi=juga;est=adalah (dari être);suis=aku adalah (dari être);es=kamu adalah;sommes=kami adalah;êtes=Anda adalah;sont=mereka adalah;ai=aku punya; sudah;as=kamu punya; sudah;a=punya; sudah;avons=kami punya; sudah;avez=Anda punya; sudah;ont=mereka punya; sudah;oui=ya;non=tidak;comme=seperti; karena;quand=kapan, ketika;comment=bagaimana;pourquoi=mengapa;voici=ini dia;voilà=itu dia;y=di sana`),
de:table(`der=si, itu (maskulin);die=si, itu (feminin atau jamak);das=si, itu (netral); itu;den=si, itu (sebagai objek);dem=kepada si, itu;des=milik si, itu;ein=sebuah, seorang;eine=sebuah, seorang (feminin);einen=sebuah (objek);einem=kepada sebuah;einer=salah satu; dari sebuah;eines=dari sebuah;kein=tidak ada, bukan;keine=tidak ada, bukan;und=dan;oder=atau;aber=tetapi;denn=karena; memangnya;weil=karena;dass=bahwa;wenn=jika, ketika;als=ketika; sebagai; daripada;ob=apakah;doch=tetapi; kok, kan;sondern=melainkan;ich=aku;du=kamu;er=dia (laki-laki);sie=dia (perempuan), mereka, Anda;es=itu;wir=kami, kita;ihr=kalian; miliknya;mich=aku (objek);mir=kepadaku;dich=kamu (objek);dir=kepadamu;ihn=dia (objek);ihm=kepadanya;uns=kami, kita (objek);euch=kalian (objek);ihnen=kepada mereka;sich=diri sendiri;mein=milikku;meine=milikku;dein=milikmu;deine=milikmu;sein=miliknya; menjadi, adalah;seine=miliknya;unser=milik kami;in=di, ke dalam;im=di dalam (in + dem);ins=ke dalam;an=di, pada;am=di, pada (an + dem);auf=di atas;aus=dari, keluar;bei=di dekat, pada;beim=saat, di;mit=dengan;nach=ke; setelah;seit=sejak;von=dari; milik;vom=dari (von + dem);zu=ke, kepada; terlalu;zum=ke, untuk (zu + dem);zur=ke (zu + der);für=untuk;gegen=melawan;ohne=tanpa;um=sekitar; untuk;durch=melalui;über=tentang, di atas;unter=di bawah, di antara;vor=di depan, sebelum;hinter=di belakang;zwischen=di antara;bis=sampai;nicht=tidak, bukan;nichts=tidak ada apa-apa;nie=tidak pernah;auch=juga;nur=hanya;noch=masih, lagi;schon=sudah;sehr=sangat;so=begitu;wie=bagaimana, seperti;was=apa;wer=siapa;wo=di mana;warum=mengapa;wann=kapan;ja=ya;nein=tidak;hier=di sini;da=di sana; karena;dann=lalu;jetzt=sekarang;immer=selalu;bin=aku adalah;bist=kamu adalah;ist=adalah;sind=adalah (jamak);seid=kalian adalah;war=adalah (lampau);habe=aku punya; sudah;hast=kamu punya; sudah;hat=punya; sudah;haben=punya; sudah;wird=akan; menjadi;werden=akan; menjadi;kann=bisa;muss=harus;will=mau;soll=seharusnya`),
la:table(`et=dan; juga;in=di, ke dalam;ad=ke, menuju;cum=dengan; ketika;sed=tetapi;non=tidak;ut=agar; seperti;quod=karena; yang;qui=yang; siapa;quae=yang (feminin atau jamak);quid=apa;quis=siapa;est=adalah, ada;sunt=adalah (jamak);sum=aku adalah;es=kamu adalah;esse=menjadi, adalah;erat=dulu adalah;ex=dari, keluar;e=dari;ab=dari, oleh;a=dari, oleh;de=tentang, dari;per=melalui;pro=demi, untuk;sine=tanpa;sub=di bawah;super=di atas;inter=di antara;ante=sebelum;post=sesudah;si=jika;nisi=kecuali jika;nec=dan tidak;neque=dan tidak;enim=sebab;nam=sebab;atque=dan juga;ac=dan;aut=atau;vel=atau;iam=sudah, kini;nunc=sekarang;tunc=lalu;ego=aku;tu=kamu;nos=kami, kita;vos=kalian;me=aku (objek);te=kamu (objek);se=diri sendiri;mihi=bagiku;tibi=bagimu;hic=ini; di sini;haec=ini;hoc=ini;ille=itu, dia;illa=itu, dia;illud=itu;ne=jangan; agar tidak;autem=tetapi, lagi pula;igitur=jadi;ergo=maka;quoque=juga;tamen=namun;sic=begitu;ita=demikian;semper=selalu;numquam=tidak pernah`)};
const func=(lang,w)=>FUNC[lang]?.get(w.toLowerCase())||null;

/* ---------- tebak bahasa sebuah kalimat ---------- */
const MARK={en:'the of and to is you that it was with for this are not have be my we he she they what your from',
 fr:'le la les de des et est je tu il elle nous vous un une pas que qui dans pour ne ce au avec sur mon suis mais',
 de:'der die das und ist ich du er sie nicht ein eine zu mit auf für den dem es wir von aber war wenn',
 la:'et est non in ad cum sed ut quod qui quae sunt esse ex ab per si nec enim atque vel sine nunc'};
const SETS=Object.fromEntries(Object.entries(MARK).map(([k,v])=>[k,new Set(v.split(' '))]));
function detect(text){
  const w=text.toLowerCase().match(/\p{L}+/gu)||[],score={en:0,fr:0,de:0,la:0};
  for(const x of w){for(const l in SETS)if(SETS[l].has(x))score[l]++;
    if(/[éèêàçùûîïœ]/.test(x))score.fr+=.7;if(/[äöüß]/.test(x))score.de+=.7;
    if(x.length>4&&/(us|um|orum|arum|ibus|que|tur|ntur|ae)$/.test(x))score.la+=.35}
  const[best,n]=Object.entries(score).sort((a,b)=>b[1]-a[1])[0];
  return best!=='en'&&n>score.en&&n>=Math.max(1,w.length*.2)?best:'en';
}

/* ---------- tampilan ---------- */
const uniq=l=>[...new Set(l)];
const indoWords=h=>uniq((h.lang==='la'?[h.indo]:h.id.map(x=>x[1])).join(', ').split(/\s*[,;]\s*/).filter(Boolean)).slice(0,6);
const english=h=>h.lang==='la'?h.english:h.en.map(x=>x[1]).join('; ');
const short=h=>indoWords(h).slice(0,3).join(', ')||english(h).slice(0,70);
const enLink=text=>text.split(/([A-Za-z][A-Za-z'-]{2,})/).map((p,i)=>i%2?el('button',{type:'button',class:'tw',on:()=>lookup(p,{lang:'en'})},p):p);
function say(h){return Baca.sayBtn(h.word,h.lang==='la'?'it':h.lang)}
function fav(h){const a=[h.word+' · '+NAME[h.lang],indoWords(h).slice(0,4).join(', ')||english(h).slice(0,200),english(h).slice(0,200),h.lang];return[star(...a),daftarBtn(...a)]}

/* kartu lengkap satu kata */
function card(h){
  const id=indoWords(h),head=el('div',{class:'head'},el('h1',{},h.lang==='la'?h.head:h.word),el('div',{class:'acts'},say(h),fav(h)));
  const body=[el('div',{class:'lab'},el('span',{class:'flag '+h.lang},NAME[h.lang]),h.lang==='la'?h.label:''),head];
  if(h.clitic)body.push(el('p',{class:'sub'},h.clitic+', ditambah:'));
  if(h.lang!=='la'&&h.form)body.push(el('p',{class:'sub'},'Bentuk “'+h.form+'” dari ',el('b',{},h.word)));
  if(h.lang==='la'&&h.forms.length&&!/adverbia|preposisi|konjungsi|interjeksi/.test(h.label))
    body.push(el('p',{class:'sub'},el('b',{},'Bentuk ini bisa: '),h.forms.join(' · ')));
  if(h.lang==='la'){
    body.push(el('p',{class:'sub'},el('b',{},'Latin → Inggris: '),enLink(h.english||'(tidak ada)')),
      el('div',{class:'lab gap'},'Inggris → Indonesia (otomatis)'),
      id.length?el('div',{class:'words'},id.map(kb)):el('p',{class:'sub'},'Belum ada padanan. Ketuk kata Inggris di atas untuk melihat artinya.'));
  }else{
    body.push(id.length?[el('div',{class:'lab gap'},h.bridged?'Indonesia (lewat Inggris, otomatis)':'Arti Indonesia'),el('div',{class:'words'},id.map(kb))]
      :el('p',{class:'sub'},'Belum ada padanan Indonesia. Ketuk kata Inggris di bawah untuk melihat artinya.'),
      h.en.length?el('div',{class:'gap'},h.en.slice(0,4).map(([p,t])=>el('p',{class:'sub'},el('span',{class:'pos '+p},p),enLink(t)))):null);
  }
  return el('div',{class:'card lang '+h.lang},body.flat());
}
/* kartu-kartu satu bahasa: yang pertama terbuka, sisanya diringkas */
function group(g){
  const[first,...rest]=g.hits,box=el('div',{},card(first));
  if(rest.length)box.append(el('div',{class:'more'},rest.map(h=>row(h))));
  return box;
}
/* baris ringkas; diketuk menjadi kartu lengkap */
function row(h,pre){
  const b=el('button',{type:'button',class:'lrow'},el('span',{class:'flag '+h.lang},NAME[h.lang]),el('b',{},h.word),el('span',{},pre||short(h)));
  b.onclick=()=>b.replaceWith(card(h));
  return b;
}
const rowsFor=list=>el('div',{class:'more'},el('div',{class:'lab'},'Di bahasa lain (ketuk untuk rincian)'),list.map(g=>row(g.hits[0])));
function compoundCard(word,parts){
  return el('div',{class:'card lang de'},el('div',{class:'lab'},el('span',{class:'flag de'},'Jerman'),'tebakan kata majemuk'),
    el('p',{},el('b',{},word),' tampaknya gabungan dari:'),parts.map(h=>row(h)));
}

/* saran saat mengetik */
async function suggest(p,limit=3){
  const k=fold(p),out=[];
  if(k.length<3)return out;
  for(const lang of['fr','de']){
    const meta=await load('l/'+lang+'/meta.json').catch(()=>null);if(!meta)continue;
    const c=await load('l/'+lang+'/d'+at(meta.s,k)+'.gz').catch(()=>[]);
    let best=null,bestScore=1e9;
    for(let i=lower(c,k);i<c.length&&c[i][0].startsWith(k);i++){
      const s=c[i][0].length+(c[i][3].length&&!c[i][4]?0:6);
      if(s<bestScore){best=c[i];bestScore=s}
      if(s===k.length)break;
    }
    if(best&&fold(best[1].toLowerCase())===k){out.push({lang,word:best[1],en:best[2],id:best[3],bridged:best[4]});continue}
    const form=(await safe(modern(lang,p)))[0];
    if(form)out.push({...form,typed:p});
    else if(best)out.push({lang,word:best[1],en:best[2],id:best[3],bridged:best[4]});
  }
  const la=await safe(latin(p));
  if(la[0])out.unshift({...la[0],typed:p});
  const near=x=>!!x.typed||fold(x.word.toLowerCase())===k;
  return out.sort((a,b)=>near(b)-near(a)).slice(0,limit);
}

/* kata acak satu bahasa, untuk pengecoh soal pilihan ganda */
async function sample(lang,n){
  const meta=await load('l/'+lang+'/meta.json');
  const count=lang==='la'?Math.max(...Object.values(meta.p))+1:meta.s.length;
  const c=await load('l/'+lang+'/d'+(Math.random()*count|0)+'.gz');
  const pool=lang==='la'?c.filter(r=>r[9]&&'ABC'.includes(r[5][1])).map(r=>[r[6].split(',')[0],r[9]])
    :c.filter(r=>r[3].length&&!r[4]&&!r[1].includes(' ')).map(r=>[r[1],r[3].map(x=>x[1]).join(', ')]);
  const out=new Map();
  for(let i=0;i<n*3&&out.size<n&&pool.length;i++){const[w,a]=pool[Math.random()*pool.length|0];out.set(w,{w:w+' · '+NAME[lang],arti:a.split(/\s*[,;]\s*/).slice(0,4).join(', '),pos:''})}
  return[...out.values()];
}
/* simpan semua potongan supaya tersedia tanpa internet */
const files=()=>load('l/files.json');

return{NAME,search,has,compound,card,group,row,rowsFor,compoundCard,suggest,func,detect,short,indoWords,english,files,sample};
})();
