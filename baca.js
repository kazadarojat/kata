/* ---------- baca kalimat, kata sendiri, pengucapan ---------- */
const Baca=(()=>{

/* kata tugas. WordNet tidak memuatnya dengan benar ("he" di sana berarti helium), jadi ditulis terpisah */
const TABLE=`
i=aku, saya
me=aku, saya (sebagai objek)
my=milikku, -ku
mine=punyaku
myself=diriku sendiri
you=kamu, kalian
your=milikmu, -mu
yours=punyamu
yourself=dirimu sendiri
yourselves=diri kalian sendiri
he=dia (laki-laki)
him=dia, -nya (laki-laki, sebagai objek)
his=milik dia (laki-laki), -nya
himself=dirinya sendiri (laki-laki)
she=dia (perempuan)
her=dia / -nya (perempuan)
hers=punya dia (perempuan)
herself=dirinya sendiri (perempuan)
it=itu, ia (benda atau hewan)
its=milik benda itu, -nya
itself=dirinya sendiri (benda)
we=kami, kita
us=kami, kita (sebagai objek)
our=milik kami / kita
ours=punya kami / kita
ourselves=diri kami / kita sendiri
they=mereka
them=mereka (sebagai objek)
their=milik mereka
theirs=punya mereka
themselves=diri mereka sendiri
this=ini
that=itu; bahwa; yang
these=ini (jamak)
those=itu (jamak)
a=sebuah, seorang
an=sebuah, seorang (di depan bunyi vokal)
the=si, sang, itu (penanda benda tertentu)
who=siapa; yang
whom=siapa; yang (sebagai objek)
whose=milik siapa; yang ... -nya
which=yang mana; yang
what=apa
where=di mana
when=kapan; ketika
why=mengapa
how=bagaimana; betapa
whatever=apa pun
whoever=siapa pun
whichever=yang mana pun
wherever=di mana pun
whenever=kapan pun
however=namun; bagaimanapun
some=beberapa, sebagian
any=apa saja, sedikit pun
no=tidak; tidak ada
none=tidak satu pun
all=semua
each=masing-masing
every=setiap
both=kedua-duanya
either=salah satu; juga (dalam kalimat negatif)
neither=bukan keduanya
few=sedikit
many=banyak
much=banyak; jauh lebih
more=lebih
most=paling; sebagian besar
other=lain
another=yang lain, satu lagi
such=seperti itu; sedemikian
several=beberapa
own=milik sendiri
same=sama
enough=cukup
of=dari; milik
in=di, di dalam
on=di atas, pada
at=di, pada
to=ke, kepada; untuk
for=untuk, bagi; selama
from=dari
with=dengan, bersama
without=tanpa
by=oleh; di dekat; dengan cara
about=tentang; kira-kira
into=ke dalam
onto=ke atas
upon=pada, di atas (ragam resmi)
over=di atas; lebih dari; selesai
under=di bawah
above=di atas
below=di bawah
between=di antara (dua)
among=di antara (banyak)
through=melalui, menembus
throughout=di seluruh, sepanjang
during=selama
before=sebelum; di hadapan
after=setelah
since=sejak; karena
until=sampai
till=sampai
against=melawan; bersandar pada
toward=menuju, ke arah
towards=menuju, ke arah
within=di dalam, dalam batas
beyond=di luar, melampaui
behind=di belakang
beside=di samping
besides=selain itu
near=dekat
off=lepas, menjauh
out=keluar
up=ke atas
down=ke bawah
around=di sekitar, mengelilingi
across=di seberang, melintasi
along=sepanjang; ikut
past=melewati
via=lewat
per=per, tiap
than=daripada
like=seperti
unlike=tidak seperti
except=kecuali
despite=meskipun
amid=di tengah-tengah
amidst=di tengah-tengah
and=dan
or=atau
but=tetapi
nor=tidak juga
so=jadi; begitu
yet=namun; belum
because=karena
if=jika
unless=kecuali jika
although=meskipun
though=meskipun; tapi
while=sementara, selagi
whilst=sementara, selagi
whereas=sedangkan
whether=apakah
as=sebagai; seperti; ketika
lest=agar jangan sampai
be=menjadi, adalah
am=adalah (untuk "I")
is=adalah
are=adalah (jamak atau "you")
was=adalah (lampau)
were=adalah (lampau, jamak)
been=pernah / sudah menjadi
being=sedang menjadi; makhluk
have=punya; sudah (penanda perfect)
has=punya; sudah
had=punya (lampau); telah
do=melakukan; penanda tanya atau negasi
does=melakukan; penanda tanya atau negasi
did=melakukan (lampau)
done=sudah dilakukan, selesai
will=akan
would=akan (lampau atau pengandaian); mau
shall=akan (ragam resmi)
should=sebaiknya, seharusnya
can=bisa
could=bisa (lampau atau pengandaian)
may=boleh; mungkin
might=mungkin
must=harus; pasti
ought=sepatutnya
cannot=tidak bisa
not=tidak, bukan
also=juga
too=juga; terlalu
very=sangat
just=baru saja; hanya
only=hanya
even=bahkan
still=masih; tetap
already=sudah
again=lagi
ever=pernah
never=tidak pernah
always=selalu
often=sering
here=di sini
there=di sana; ada
now=sekarang
then=lalu; waktu itu
perhaps=mungkin
maybe=mungkin
quite=cukup, agak
rather=agak; lebih baik
indeed=memang
anyway=lagi pula, pokoknya
instead=sebagai gantinya
else=lainnya
yes=ya
thou=engkau (kuno)
thee=engkau, sebagai objek (kuno)
thy=milikmu (kuno)
thine=punyamu (kuno)
ye=kalian (kuno)
thyself=dirimu sendiri (kuno)
hath=has: punya, telah (kuno)
hast=have: punya, telah, untuk "thou" (kuno)
doth=does (kuno)
dost=do, untuk "thou" (kuno)
wert=were, untuk "thou" (kuno)
wast=was, untuk "thou" (kuno)
shalt=shall: akan, untuk "thou" (kuno)
wilt=will: akan, untuk "thou" (kuno)
tis=it is: itulah (kuno)
twas=it was: dulu itu (kuno)
twill=it will (kuno)
ere=sebelum (sastra)
o'er=over (sastra)
e'er=ever: pernah, selalu (sastra)
ne'er=never: tak pernah (sastra)
nay=tidak (kuno)
aye=ya (kuno atau dialek)
yea=ya (kuno)
whence=dari mana (kuno)
whither=ke mana (kuno)
thence=dari sana (kuno)
thither=ke sana (kuno)
hence=oleh sebab itu; dari sini
wherefore=mengapa (kuno)
therein=di dalamnya (resmi)
thereof=darinya (resmi)
herein=di sini, dalam hal ini (resmi)
hereby=dengan ini (resmi)
whereby=yang dengannya
oft=sering (sastra)
anon=sebentar lagi (kuno)
betwixt=di antara (kuno)
methinks=menurutku (kuno)
perchance=barangkali (kuno)
alas=aduh, sayang sekali
prithee=kumohon (kuno)
naught=tidak ada apa-apa (sastra)
aught=apa pun (kuno)
`;
const FUNC=new Map(TABLE.trim().split('\n').map(l=>{const i=l.indexOf('=');return[l.slice(0,i),l.slice(i+1)]}));
/* kata tugas yang juga punya arti biasa di kamus (will = surat wasiat, can = kaleng) */
const DUAL=new Set('will can may might must like so well just still even past near down yet mine own round off out up over being done kind'.split(' '));
const SHORT={"won't":'will not: tidak akan',"can't":'cannot: tidak bisa',"shan't":'shall not: tidak akan',"ain't":'tidak / bukan (bahasa lisan)',"let's":'let us: ayo, mari',"y'all":'you all: kalian'};
const TAIL={re:'are',ve:'have',ll:'will',m:'am',d:'would / had'};
function func(word){
  const w=word.toLowerCase().replace(/’/g,"'");
  if(SHORT[w])return SHORT[w];
  if(FUNC.has(w))return FUNC.get(w);
  let m=w.match(/^(.+)n't$/);
  if(m&&FUNC.has(m[1]))return m[1]+' not: tidak ('+FUNC.get(m[1]).split(/[;,]/)[0]+')';
  m=w.match(/^(.+)'(re|ve|ll|m|d)$/);
  if(m&&FUNC.has(m[1]))return m[1]+' '+TAIL[m[2]]+': '+FUNC.get(m[1]).split(/[;,(]/)[0].trim()+' + '+TAIL[m[2]];
  m=w.match(/^(it|he|she|that|there|here|what|who|where|how)'s$/);
  if(m)return m[1]+' is / has: '+FUNC.get(m[1]).split(/[;,(]/)[0].trim();
  return null;
}
const funcCard=(w,gloss)=>el('div',{class:'card fn'},el('div',{class:'lab'},'Kata tugas (penjelasan disusun AI)'),el('p',{class:'md'},el('b',{},w),' = ',gloss));

/* ---------- pengucapan ---------- */
const canSay='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
if(canSay)speechSynthesis.getVoices();
/* Latin dibaca dengan suara Italia: paling dekat dengan lafal gerejawi */
const TAG={en:'en-US',fr:'fr-FR',de:'de-DE',it:'it-IT'},VNAME={en:'Inggris',fr:'Prancis',de:'Jerman',it:'Italia'};
function say(text,code='en'){
  const u=new SpeechSynthesisUtterance(text),all=speechSynthesis.getVoices(),mine=all.filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===code);
  const voice=mine.find(v=>v.localService)||mine[0];
  u.lang=voice?voice.lang:TAG[code];if(voice)u.voice=voice;u.rate=.9;
  u.onerror=e=>{if(e.error!=='interrupted'&&e.error!=='canceled')toast('Suara belum bisa diputar di HP ini.')};
  if(all.length&&!mine.length)toast('HP ini belum punya suara bahasa '+VNAME[code]+'.');
  speechSynthesis.cancel();speechSynthesis.speak(u);
}
function sayBtn(text,code){
  if(!canSay)return null;
  /* favorit bahasa lain ditulis "kata · Bahasa" */
  const m=String(text).match(/^(.*) · (Prancis|Jerman|Latin)$/);
  if(m){text=m[1];code={Prancis:'fr',Jerman:'de',Latin:'it'}[m[2]]}
  const b=el('button',{type:'button',class:'say','aria-label':'Ucapkan '+text,on:()=>say(text,code)});
  b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a9 9 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  return b;
}

/* ---------- kata sendiri ---------- */
function form(word,arti,note,done){
  const lock=favs.get(word)?.src==='sendiri';
  const iw=el('input',{class:'filter',maxlength:'80',placeholder:'Kata atau istilah',autocapitalize:'off','aria-label':'Kata'});iw.value=word;iw.readOnly=lock;
  const ia=el('input',{class:'filter',maxlength:'300',placeholder:'Artinya','aria-label':'Arti'});ia.value=arti;
  const inote=el('textarea',{class:'filter',rows:'2',maxlength:'500',placeholder:'Catatan (boleh kosong), mis. istilah di Reverse: 1999','aria-label':'Catatan'});inote.value=note;
  const old=favs.get(word),ctx=konteks;
  const ik=el('textarea',{class:'filter',rows:'2',maxlength:'320',placeholder:'Kalimat tempat kamu menemukannya (boleh kosong)','aria-label':'Kalimat contoh'});ik.value=old?.k||ctx?.k||'';
  const f=el('form',{class:'card form'},el('div',{class:'lab'},lock?'Ubah catatan':'Kata buatan sendiri'),iw,ia,inote,ik,
    el('div',{class:'duo'},el('button',{type:'button',on:()=>done(null)},'Batal'),el('button',{class:'yes',type:'submit'},'Simpan')),
    el('p',{class:'note'},'Disimpan bersama kata-katamu, jadi ikut muncul di latihan.'));
  f.onsubmit=e=>{
    e.preventDefault();
    const w=norm(iw.value),a=ia.value.trim();
    if(!w||!a)return toast('Isi kata dan artinya dulu.');
    const baru=!favs.has(w);put({w,arti:a,def:inote.value.trim(),src:'sendiri',k:ik.value,f:old?.f||ctx?.f});toast('Tersimpan.');done(w,baru);
  };
  return f;
}
/* tombol yang berubah menjadi formulir */
function addBtn(word,arti,label,cls,after){
  const b=el('button',{type:'button',class:(cls||'link')+' addown'},label);
  b.onclick=()=>{
    const old=favs.get(word);
    const f=form(word,old?.arti||arti||'',old?.src==='sendiri'?old.def:'',(w,baru)=>{if(!w)f.replaceWith(b);else if(after){f.replaceWith(b);after(w,baru)}else lookup(w,{diam:true})});
    b.replaceWith(f);
    (word?f.querySelectorAll('input')[1]:f.querySelector('input')).focus();
  };
  return b;
}
function ownCard(f){
  return el('div',{class:'card own'},el('div',{class:'lab'},'Catatanmu'),
    el('div',{class:'head'},el('h1',{},f.w),el('div',{class:'acts'},sayBtn(f.w),star(f.w,f.arti,f.def,f.src),daftarBtn(f.w,f.arti,f.def,f.src))),
    el('p',{class:'md'},f.arti),f.def?el('p',{class:'sub'},f.def):null,f.k?el('p',{class:'ctx'},'“'+f.k+'”'):null,
    addBtn(f.w,f.arti,'Ubah catatan','wide'));
}

/* ---------- pembaca kalimat ---------- */
const WORD=/([\p{L}\p{M}]+(?:['’\-][\p{L}\p{M}]+)*)/u;
let text='',parts=[],spans=[],token=0,lang='en';
const sheet=el('div',{id:'sheet',hidden:'',role:'dialog','aria-label':'Arti kata'});
document.body.append(sheet);
function close(){
  token++;if(sheet.hidden)return;
  sheet.hidden=true;document.body.style.paddingBottom='';
  spans.forEach(x=>x.classList.remove('sel'));
}
const back=()=>text?el('button',{type:'button',class:'wide back',on:()=>show(text,lang)},'← Kembali ke kalimat'):null;
const full=(w,o)=>lookup(w,{back:true,...o});

/* kalimat yang memuat kata di posisi pos; yang terlalu panjang dipotong di sekitar katanya */
function sentenceAt(t,pos){
  const cut=/[.!?…]+["”’»)\]]*\s+|\n+/g;let start=0,end=t.length,m;
  while((m=cut.exec(t))){
    if(/\b(Mr|Mrs|Ms|Dr|St|Mme)\.\s+$/.test(t.slice(0,cut.lastIndex)))continue;
    if(cut.lastIndex<=pos)start=cut.lastIndex;else{end=cut.lastIndex;break}
  }
  let s=t.slice(start,end).trim();
  if(s.length>300){
    const a=Math.max(start,pos-140),b=Math.min(end,pos+160);
    s=(a>start?'…':'')+t.slice(a,b).trim()+(b<end?'…':'');
  }
  return s;
}
const ctxAt=n=>({k:sentenceAt(text,parts.slice(0,2*n+1).join('').length),f:parts[2*n+1]});

function show(raw,pick){
  const clean=raw.normalize('NFC').trim().slice(0,2000);
  if(!clean)return toast('Tempel atau ketik kalimatnya dulu.');
  close();text=clean;lang=pick||Bahasa.detect(clean);seq++;tab(1);
  parts=text.split(WORD);spans=[];
  const body=el('p',{class:'kal'},parts.map((p,i)=>{
    if(!(i%2))return p;
    const b=el('button',{type:'button',class:'w'},p),n=spans.length;
    b.onclick=()=>open(n);spans.push(b);return b;
  }));
  $('q').value='';$('q').blur();$('clr').hidden=false;$('sug').hidden=true;$('start').hidden=true;
  $('out').replaceChildren(...[
    el('div',{class:'seg'},Object.entries(Bahasa.NAME).map(([k,n])=>el('button',{type:'button','aria-pressed':String(k===lang),on:()=>show(text,k)},n))),
    el('div',{class:'card'},el('div',{class:'lab'},'Ketuk kata yang tidak kamu tahu'),body),
    el('button',{type:'button',class:'wide',on:()=>{$('kin').value=text;$('clr').click();$('kin').focus()}},'Ubah atau ganti teks'),
    typeof aiEls==='function'?aiEls(text):null].filter(Boolean));
  scrollTo(0,0);
}

/* bentuk-bentuk yang mungkin menjadi kata dasar */
async function forms(w){
  const x=await exc(),c=new Set([w,...(x[w]||[])]);
  if(!x[w])for(const[a,b]of RULES)if(w.endsWith(a)&&w.length-a.length>1)c.add(w.slice(0,-a.length)+b);
  return[...c];
}
/* idiom umum yang belum ada di kedua kamus (arti ditulis AI), dan daftar semua frasa kamus */
let idiomP,kumpulanP;
const idiom=()=>idiomP||=json('idiom.json').catch(e=>{idiomP=null;throw e});
const kumpulan=()=>kumpulanP||=Promise.all([vocab(),idiom().catch(()=>({}))])
  .then(([{L},d])=>({ada:new Set(L.map(x=>x[0]).filter(w=>w.includes(' '))),idiom:d}))
  .catch(e=>{kumpulanP=null;throw e});
const kata=t=>fold(t.toLowerCase().replace(/’/g,"'"));
const MILIK=new Set('my your his her our their'.split(' '));
/* cocokkan deretan kata dengan frasa: kata pertama dan terakhir boleh berimbuhan, "my/his/..." dianggap "one's/someone's" */
async function cocok(seg,K){
  const heads=await forms(seg[0]),tails=await forms(seg[seg.length-1]),mids=[seg.slice(1,-1)];
  if(mids[0].some(w=>MILIK.has(w)))for(const g of["someone's","one's"])mids.push(mids[0].map(w=>MILIK.has(w)?g:w));
  for(const h of heads)for(const m of mids)for(const t of tails){const k=[h,...m,t].join(' ');if(K.ada.has(k)||Object.hasOwn(K.idiom,k))return k}
  return null;
}
/* frasa kata kerja terpisah: "gave it up", "turn the lights off" */
const OBJEK=new Set('it them him her me us this that these those everything something one'.split(' '));
const PENENTU=new Set('the a an my your his her our their its this that these those some another every'.split(' '));
const LEPAS=new Set('up out off down away back'.split(' '));
/* mirip kata depan, jadi hanya dihitung kalau menutup anak kalimat */
const TEMPEL=new Set('on in over through around along aside apart by about forward together'.split(' '));
const SAMBUNG=new Set('and but then so before after when because now please again first tonight today tomorrow yet or if'.split(' '));
async function terpisah(words,n,K,rapat){
  const akhir=p=>p===words.length-1||!rapat(p,p+1)||SAMBUNG.has(words[p+1]);
  for(let v=Math.max(0,n-4);v<=n;v++)for(let p=Math.max(v+2,n);p<=Math.min(v+4,words.length-1);p++){
    const partikel=words[p],tengah=words.slice(v+1,p);
    if(!(LEPAS.has(partikel)||TEMPEL.has(partikel))||!rapat(v,p))continue;
    const ganti=tengah.length===1&&OBJEK.has(tengah[0]);
    if(!ganti&&!(tengah.length>1&&PENENTU.has(tengah[0])&&!tengah.slice(1).some(w=>OBJEK.has(w)||LEPAS.has(w)||TEMPEL.has(w))))continue;
    if(TEMPEL.has(partikel)&&!akhir(p))continue;
    /* "walked the dog down the street": "down" di sini kata depan */
    if(!ganti&&!akhir(p)&&(PENENTU.has(words[p+1])||OBJEK.has(words[p+1])))continue;
    for(const h of await forms(words[v])){
      const k=h+' '+partikel;
      if(h==='be'||!K.ada.has(k))continue;
      const e=await find(k);
      if(e&&e[2].some(x=>x[0]==='v'))return{k,pisah:parts.slice(2*v+1,2*p+2).join('')};
    }
  }
  return null;
}
/* frasa dan idiom yang memuat kata ke-n; yang terpanjang didahulukan */
async function phrases(n){
  const words=parts.filter((p,i)=>i%2).map(kata),K=await kumpulan(),hasil=[];
  const rapat=(a,b)=>{for(let k=a;k<b;k++)if(!/^\s+$/.test(parts[2*k+2]))return false;return true};
  for(let size=Math.min(8,words.length);size>=2;size--)for(let s=Math.max(0,n-size+1);s<=n&&s+size<=words.length;s++){
    if(hasil.length>1||!rapat(s,s+size-1)||hasil.some(h=>h.s<=s&&h.e>=s+size-1))continue;
    const k=await cocok(words.slice(s,s+size),K);
    /* "I saw him" bukan ungkapan "I see": frasa berawalan kata ganti harus sama persis */
    if(k&&/^(i|you|he|she|it|we|they) /.test(k)&&k!==words.slice(s,s+size).join(' '))continue;
    if(k&&!hasil.some(h=>h.k===k))hasil.push({k,s,e:s+size-1});
  }
  const pisah=await terpisah(words,n,K,rapat);
  if(pisah&&!hasil.some(h=>h.k===pisah.k))hasil.unshift(pisah);
  const out=[];
  for(const h of hasil.slice(0,2))out.push({...h,e:await find(h.k),arti:Object.hasOwn(K.idiom,h.k)?K.idiom[h.k]:''});
  return out;
}
/* seluruh ketikan adalah satu idiom ("once in a blue moon", "pulling my leg") */
async function idiomPenuh(w){
  const seg=w.split(' ').map(kata);
  if(seg.length<2||seg.length>9)return null;
  const K=await kumpulan(),k=await cocok(seg,K);
  return k&&{k,arti:Object.hasOwn(K.idiom,k)?K.idiom[k]:'',e:await find(k)};
}
function idiomCard(h,ctx){
  return el('div',{class:'card ph'},
    el('div',{class:'head'},el('div',{class:'lab'},'Idiom · arti oleh Claude (AI), bukan KBBI'),el('div',{class:'acts'},star(h.k,h.arti,'','claude',ctx),daftarBtn(h.k,h.arti,'','claude',ctx))),
    el('h2',{},h.k),el('p',{class:'md'},h.arti));
}

function brief(e){
  const q=quickOf(e),s=e[2][0];
  return[q.length?el('div',{class:'words'},q.map(kb)):null,el('p',{class:'sub'},el('span',{class:'pos '+s[0]},s[0]),s[1])];
}
function panel(title,key,arti,def,src,body,voice,ctx){
  const opened=sheet.hidden,old=favs.get(key);
  /* sudah favorit tetapi kalimat ini belum tersimpan */
  const keep=ctx&&old&&old.k!==ctx.k?el('button',{type:'button',class:'wide',on:e=>{put({...favs.get(key)||old,...ctx});e.currentTarget.remove();toast('Kalimat disimpan.')}},'＋ Simpan kalimat ini sebagai contoh'):null;
  /* "＋ Daftar" di baris tombol bawah: di kepala panel ia membuat panel meninggi dan menutupi kalimat */
  if(arti&&Array.isArray(body))body.at(-1).insertBefore(daftarBtn(key,arti,def,src,ctx),body.at(-1).lastChild);
  sheet.replaceChildren(el('div',{class:'in'},
    el('div',{class:'head'},el('div',{class:'judul'},el('h2',{},title),lang==='en'&&(src==='kamus'||src==='sendiri')?lvBadge(key):null),el('div',{class:'acts'},sayBtn(title,voice),arti?star(key,arti,def,src,ctx):null,
      el('button',{type:'button','aria-label':'Tutup',on:close},'✕'))),
    body,keep));
  sheet.hidden=false;sheet.style.bottom=document.querySelector('nav').offsetHeight+'px';
  if(opened)FX.play(sheet,[{transform:'translateY(100%)'},{transform:'none'}],{duration:180,easing:'ease-out'});
}
/* kata yang diketuk tidak boleh tertutup panel */
function reveal(b){
  if(sheet.hidden)return;
  document.body.style.paddingBottom=sheet.offsetHeight+90+'px';
  const gap=b.getBoundingClientRect().bottom+12-(innerHeight-sheet.offsetHeight-parseFloat(sheet.style.bottom));
  if(gap>0)scrollBy(0,gap);
}

/* kalimat Prancis, Jerman, atau Latin */
function gloss(h){
  const id=Bahasa.indoWords(h);
  return el('div',{class:'card lang '+h.lang},
    el('div',{class:'lab'},el('span',{class:'flag '+h.lang},Bahasa.NAME[h.lang]),h.lang==='la'?h.head:h.form?'bentuk dari '+h.word:h.word),
    h.lang==='la'&&h.forms.length?el('p',{class:'sub'},h.forms.slice(0,3).join(' · ')):null,
    id.length?el('div',{class:'words'},id.map(kb)):null,
    el('p',{class:'sub'},Bahasa.english(h).slice(0,160)));
}
async function openForeign(n){
  const my=++token,b=spans[n],shown=b.textContent,w=norm(shown),code=lang,voice=code==='la'?'it':code;
  spans.forEach(x=>x.classList.toggle('sel',x===b));
  panel(shown,w,'',null,null,el('p',{class:'note'},'Mencari…'),voice);
  try{
    const eli=code==='fr'&&w.replace(/’/g,"'").match(/^(l|d|j|n|s|c|m|t|qu)'(.+)$/),target=eli?eli[2]:w;
    const out=[];
    if(eli)out.push(funcCard(eli[1]+"'",Bahasa.func('fr',eli[1])||''));
    const fn=Bahasa.func(code,target);
    let hits=await Bahasa.has(target,code);
    /* frasa 2-3 kata, misalnya "raison d'être" */
    const words=parts.filter((p,i)=>i%2).map(p=>norm(p));
    if(code!=='la')for(const size of[3,2])for(let s=Math.max(0,n-size+1);s<=n&&s+size<=words.length;s++){
      let joined=true;for(let k=s;k<s+size-1;k++)if(!/^\s+$/.test(parts[2*k+2]))joined=false;
      if(!joined)continue;
      const phrase=words.slice(s,s+size).join(' '),hit=(await Bahasa.has(phrase,code)).find(h=>!h.form&&h.word.toLowerCase()===phrase);
      if(hit&&!out.some(x=>x.dataset?.p===phrase)){const c=el('div',{class:'card ph','data-p':phrase},el('div',{class:'lab'},'Bagian dari frasa'),Bahasa.row(hit));out.push(c)}
    }
    if(fn)out.push(funcCard(target,fn));
    if(my!==token)return;
    /* kata tugas sudah dijelaskan; entri kamusnya cukup diringkas */
    if(fn)hits=hits.slice(0,0);
    if(hits.length){out.push(gloss(hits[0]));if(hits.length>1)out.push(el('div',{class:'more'},hits.slice(1,4).map(h=>Bahasa.row(h))))}
    else if(!fn){
      const comp=code==='de'?await Bahasa.compound(target).catch(()=>null):null;
      if(comp)out.push(Bahasa.compoundCard(shown,comp));
      else out.push(el('p',{},el('b',{},'Tidak ada di kamus '+Bahasa.NAME[code]+'.')));
      const en=await find(fold(target));
      if(en)out.push(el('p',{class:'sub'},el('b',{},'Di kamus Inggris: '),quickOf(en).join(', ')||defOf(en)));
    }
    if(my!==token)return;
    const h=hits[0],key=h?h.word+' · '+Bahasa.NAME[code]:w,arti=h?Bahasa.indoWords(h).slice(0,4).join(', ')||Bahasa.english(h).slice(0,200):fn||'';
    out.push(el('div',{class:'duo'},
      el('button',{type:'button',on:()=>full(target,{lang:code,ctx:ctxAt(n)})},'Arti lengkap'),
      el('button',{type:'button',class:'yes',on:()=>full(target,{lang:code,edit:true,ctx:ctxAt(n)})},'＋ Catatan')));
    panel(shown,key,arti,h?Bahasa.english(h).slice(0,200):'',h?code:'kamus',out,voice,ctxAt(n));
    reveal(b);
  }catch{
    if(my===token)panel(shown,w,'',null,null,el('p',{class:'note'},'Data kamus gagal dimuat. Cek internet, lalu ketuk lagi.'),voice);
  }
}

async function open(n){
  if(lang!=='en')return openForeign(n);
  const my=++token,b=spans[n],shown=b.textContent,w=norm(shown),plain=fold(w);
  spans.forEach(x=>x.classList.toggle('sel',x===b));
  panel(shown,w,'',null,null,el('p',{class:'note'},'Mencari…'));
  try{
    let e=await find(w)||(plain!==w?await find(plain):null);
    const bs=await bases(plain),fn=func(shown),found=await phrases(n);
    const irregular=(await exc())[plain]||[];
    let main=e||bs[0],other=bs.find(x=>x!==main&&(!e||irregular.includes(x[0])||/(s|ed)$/.test(plain)));
    /* "she rose" = bentuk lampau rise, "a rose" = bunga: lihat kata sebelumnya */
    const before=n&&/^\s+$/.test(parts[2*n])?parts[2*n-1].toLowerCase():'';
    if(e&&bs[0]&&irregular.includes(bs[0][0])&&/^(i|we|he|she|they|you|it|who)$/.test(before)){main=bs[0];other=e}
    const useDict=main&&(!fn||DUAL.has(w));
    const own=[favs.get(w),main&&favs.get(main[0])].find(x=>x?.src==='sendiri');
    let guesses=[];
    if(!main&&!fn&&!own)guesses=await guess(plain,4).catch(()=>[]);
    if(my!==token)return;
    const out=[];
    if(own)out.push(el('div',{class:'card own'},el('div',{class:'lab'},'Catatanmu'),el('p',{class:'md'},own.arti),own.def?el('p',{class:'sub'},own.def):null));
    for(const p of found)out.push(el('div',{class:'card ph'},
      el('div',{class:'lab'},p.pisah?'Mungkin frasa terpisah: “'+p.pisah+'”':p.e?'Bagian dari frasa':'Bagian dari idiom'),
      el('p',{class:'md'},el('b',{},p.k)),
      p.arti?el('p',{},p.arti,el('small',{},' (idiom, arti oleh AI)')):null,
      p.e?[brief(p.e),el('button',{type:'button',class:'link',on:()=>full(p.k,{ctx:ctxAt(n)})},'Arti lengkap frasa →')]
        :el('div',{class:'duo'},star(p.k,p.arti,'','claude',ctxAt(n)),daftarBtn(p.k,p.arti,'','claude',ctxAt(n)))));
    if(fn)out.push(funcCard(shown,fn));
    if(useDict){
      out.push(el('div',{class:'card quick'},main[0]!==w?el('div',{class:'lab'},'Bentuk dasar: '+main[0]):null,brief(main)));
      if(other)out.push(el('p',{class:'sub'},el('b',{},irregular.includes(other[0])?'Bisa juga bentuk dari “'+other[0]+'”: ':'Bisa juga “'+other[0]+'”: '),quickOf(other).slice(0,3).join(', ')||defOf(other)));
      if(plain!==w&&!await find(w))out.push(el('p',{class:'note'},'Dicari tanpa tanda aksen. Kalau ini kata bahasa lain, artinya bisa beda.'));
      remember(main[0]);catat(main[0],false,quickOf(main).slice(0,3).join(', '));
    }
    if(my!==token)return;
    let elsewhere=[];
    if(!main&&!fn&&!own){elsewhere=await Bahasa.search(w);if(my!==token)return;if(elsewhere.length)out.push(Bahasa.rowsFor(elsewhere))}
    if(!main&&!fn&&!own&&!found.length){
      if(!elsewhere.length)catat(w,true);
      out.push(el('p',{},el('b',{},elsewhere.length?'Tidak ada di kamus Inggris.':'Tidak ada di kamus.'),elsewhere.length?null:' Bisa jadi nama tokoh atau istilah game.'));
      if(guesses.length)out.push(el('div',{class:'lab'},'Mungkin maksudmu:'),el('div',{class:'words'},guesses.map(x=>el('button',{type:'button',class:'chip',on:()=>full(x.w)},x.w))));
      out.push(el('p',{class:'sub'},el('a',{href:'https://en.wiktionary.org/wiki/'+encodeURIComponent(shown.toLowerCase()),target:'_blank',rel:'noopener'},'Cek di Wiktionary ↗')));
    }
    const key=main?main[0]:w,arti=own?own.arti:useDict?quickOf(main).join(', ')||defOf(main):fn||'';
    out.push(el('div',{class:'duo'},
      el('button',{type:'button',on:()=>full(key,{ctx:ctxAt(n)})},main||own?'Arti lengkap':'Buka di pencarian'),
      el('button',{type:'button',class:'yes',on:()=>full(own?own.w:key,{edit:true,ctx:ctxAt(n)})},own?'Ubah catatan':'＋ Catatan')));
    panel(shown,own?own.w:useDict?main[0]:w,arti,own?own.def:useDict?defOf(main):'',own?'sendiri':'kamus',out,undefined,ctxAt(n));
    reveal(b);
  }catch{
    if(my===token)panel(shown,w,'',null,null,el('p',{class:'note'},'Data kamus gagal dimuat. Cek internet, lalu ketuk lagi.'));
  }
}

$('kgo').onclick=()=>show($('kin').value);
/* di dalam sebuah daftar, kata baru masuk ke daftar itu */
$('addfav').append(addBtn('','','＋ Tambah kata sendiri','wide',(w,baru)=>{
  const v=dibuka();
  if(v!=='fav'){if(baru)simpan({...favs.get(w),d:[v],s:0});else masukkan(favs.get(w),v)}
  draw()}));
addEventListener('keydown',e=>{if(e.key==='Escape')close()});

return{show,close,back,func,funcCard,dual:w=>DUAL.has(w),sayBtn,addBtn,ownCard,open,idiomPenuh,idiomCard};
})();
