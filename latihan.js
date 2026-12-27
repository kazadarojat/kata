/* ---------- Latihan: flashcard dan game ---------- */
(()=>{
const box=$('latp');
const STEP=[0,1,3,7,14];                       /* jeda ulang (hari) per tingkat hafalan */
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const saved=store.get('katakilat.latih',{});
const data={w:{},best:{},streak:{d:0,n:0},src:'app',lv:1,dir:0,...saved};
const save=()=>store.set('katakilat.latih',data);

/* ---------- kumpulan kata ---------- */
let dekP,deck=[];
const loadDeck=()=>dekP||=json('dek.json').then(l=>deck=l.map(([w,lv,pos,arti,def,g])=>({w,lv,pos,arti,def,g,src:'claude'}))).catch(e=>{dekP=null;throw e});
const favCards=()=>[...favs.values()].map(f=>({w:f.w,arti:f.arti||f.def,def:f.def||'',pos:'',src:f.src})).filter(c=>c.arti);
const pool=()=>data.src==='fav'?favCards():deck.filter(c=>c.lv===data.lv);

const rnd=n=>Math.random()*n|0;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const due=c=>{const p=data.w[c.w];return !p||p[1]+STEP[p[0]]<=today()};
/* urutan: yang waktunya diulang, lalu kata baru, lalu sisanya */
function pick(list,n){
  const rev=[],neu=[],rest=[];
  for(const c of shuffle(list))(!data.w[c.w]?neu:due(c)?rev:rest).push(c);
  rest.sort((a,b)=>data.w[a.w][0]-data.w[b.w][0]);
  const first=rev.slice(0,Math.ceil(n*.7));
  return shuffle([...first,...neu,...rev.slice(first.length),...rest].slice(0,n));
}
function mark(c,ok){
  const p=data.w[c.w],next=!ok?0:!p||p[0]===0?1:due(c)?Math.min(4,p[0]+1):p[0];
  if(!ok||!p||next!==p[0])data.w[c.w]=[next,today()];
  save();
}

/* dua kata bermakna mirip tidak boleh muncul sebagai pilihan yang saling mengecoh */
const STOP=new Set('yang dan atau tidak sangat dengan dari untuk sesuatu penuh tanpa orang seseorang secara hal kata rasa sikap keadaan'.split(' '));
const toks=c=>(String(c.arti).toLowerCase().match(/[a-z]{4,}/g)||[]).filter(t=>!STOP.has(t));
const clash=(a,b)=>{const t=new Set(toks(a));return toks(b).some(x=>t.has(x))||!!a.g?.some(x=>b.g?.includes(x))};
const hide=(text,w)=>text.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi'),'___');

/* ---------- kerangka ---------- */
let token=0,clock=0,playing=false;
function stop(){token++;clearInterval(clock);playing=false}
const stagger=(list,step=55)=>list.forEach((n,i)=>n.style.animationDelay=i*step+'ms');
function show(...kids){box.replaceChildren(...kids.flat(Infinity).filter(Boolean));scrollTo(0,0)}
let done_=0,fill;
function progress(p){
  FX.play(fill,[{width:done_*100+'%'},{width:p*100+'%'}],{duration:350,easing:'ease-out'});
  fill.style.width=p*100+'%';done_=p;
}
function screen(title,right,part,...kids){
  const info=el('span',{},right);fill=el('i',{});
  show(el('div',{class:'bar'},el('button',{type:'button',on:home},'✕ Keluar'),el('b',{},title),info),el('div',{class:'prog'},fill),kids);
  progress(part);
  return info;
}
function seg(options,value,change){
  return el('div',{class:'seg'},options.map(([v,label])=>el('button',{type:'button','aria-pressed':String(v===value),on:()=>change(v)},label)));
}
const stat=(n,label)=>{const b=el('b',{},'0');FX.count(b,n);return el('div',{class:'stat'},b,el('span',{},label))};

async function home(){
  stop();const my=token;
  try{await loadDeck()}catch{if(my===token)show(el('p',{class:'note'},'Data latihan gagal dimuat. Cek internet, lalu coba lagi.'),el('button',{type:'button',on:home},'Coba lagi'));return}
  if(my!==token)return;
  const levels=Object.values(data.w),fav=favCards(),list=pool();
  const set=(k,v)=>{data[k]=v;save();home()};
  const streak=data.streak.d>=today()-1?data.streak.n:0;
  const short=list.filter(c=>/^[a-z]{3,12}$/.test(c.w));
  const mode=(cls,title,desc,need,run)=>{const b=el('button',{type:'button',class:'mode '+cls,on:run},el('b',{},title),el('span',{},desc));b.disabled=!need;return b};
  show(
    el('div',{class:'stats'},stat(levels.filter(p=>p[0]>=3).length,'kata hafal'),stat(levels.filter(p=>p[0]<3).length,'sedang dipelajari'),stat(streak,'hari beruntun')),
    el('p',{class:'note'},'Kata dihitung hafal setelah 3 kali benar dengan jeda beberapa hari.'),
    el('div',{class:'card'},
      el('div',{class:'lab'},'Sumber kata'),
      seg([['app','Pilihan aplikasi'],['fav','Favoritku ('+fav.length+')']],data.src,v=>set('src',v)),
      data.src==='app'?[el('div',{class:'lab'},'Tingkat'),seg([[1,'Dasar'],[2,'Menengah'],[3,'Sulit']],data.lv,v=>set('lv',v))]:null,
      el('div',{class:'lab'},'Arah soal (flashcard dan Tebak Arti)'),
      seg([[0,'Inggris → Indonesia'],[1,'Indonesia → Inggris']],data.dir,v=>set('dir',v))),
    !list.length?el('p',{class:'note'},'Belum ada favorit. Ketuk ☆ di hasil pencarian, atau pakai Pilihan aplikasi.'):null,
    mode('m1','Flashcard','Ingat dulu, balik kartu, lalu nilai sendiri',list.length>0,flash),
    mode('m2','Tebak Arti','10 soal pilihan ganda',list.length>0,quiz),
    mode('m3','Pasangkan','Jodohkan kata dan arti secepatnya'+(list.length<3?' (butuh 3 kata)':''),list.length>=3,match),
    mode('m4','Susun Kata','Eja kata dari artinya'+(list.length&&!short.length?' (butuh kata 3–12 huruf)':''),short.length>0,build),
    data.src==='app'?el('p',{class:'note'},'Arti Indonesia kata pilihan aplikasi disusun Claude (AI), bukan kutipan KBBI. Definisi Inggrisnya dari WordNet.'):null);
  stagger([...box.querySelectorAll('.mode')]);
}

function finish(title,summary,note,missed,again,great){
  stop();done_=0;
  const t=today();
  if(data.streak.d!==t){data.streak={d:t,n:data.streak.d===t-1?data.streak.n+1:1};save()}
  const unique=[...new Map(missed.map(c=>[c.w,c])).values()];
  const num=el('span',{}),parts=summary.match(/^(\D*)(\d+)(.*)$/);
  FX.count(num,+parts[2]);
  screen(title,'',1,
    el('div',{class:'card quick'},el('h2',{},parts[1],num,parts[3]),note?el('p',{},note):null),
    unique.length?el('div',{class:'card'},el('div',{class:'lab'},'Perlu diulang (☆ untuk simpan)'),unique.map(c=>el('div',{class:'missed'},el('div',{},el('b',{},c.w),el('span',{},c.arti)),star(c.w,c.arti,c.def,c.src)))):el('p',{class:'note'},'Tidak ada yang meleset.'),
    el('button',{class:'big',type:'button',on:again},'Main lagi'),
    el('button',{class:'wide',type:'button',on:home},'Menu latihan'));
  stagger([...box.querySelectorAll('.missed')],70);
  if(great)FX.party();
}

/* ---------- flashcard ---------- */
function flash(){
  stop();playing=true;done_=0;
  const queue=pick(pool(),15),total=queue.length,seen=new Set(),missed=[];let known=0;
  const next=()=>{
    if(!queue.length)return finish('Flashcard',known+' dari '+total+' langsung ingat','Kata yang belum hafal akan muncul lagi lebih cepat.',missed,flash,known>=total*.8);
    const c=queue[0],rev=data.dir===1,my=token;let open=false,busy=false,turning=false;
    const card=el('button',{class:'flash',type:'button'});
    const sw=FX.swipe(card,()=>open&&!busy,(ok,dx)=>grade(ok,dx));
    const actions=el('div',{},
      el('div',{class:'duo'},
        el('button',{class:'no',type:'button',on:()=>grade(false)},'Belum hafal'),
        el('button',{class:'yes',type:'button',on:()=>grade(true)},'Sudah hafal')),
      el('p',{class:'hint'},'atau geser kartu: ← belum · hafal →'),
      el('div',{class:'duo'},Baca.sayBtn(c.w),el('button',{type:'button',on:()=>lookup(c.w)},'Lihat di kamus'),star(c.w,c.arti,c.def,c.src)));
    const draw=()=>{
      card.classList.toggle('open',open);
      card.replaceChildren(...(open?[el('span',{class:'bw'},c.w),el('span',{class:'md'},c.arti),c.def?el('small',{},c.def):'']
        :[el('span',{class:rev?'md':'bw'},rev?hide(c.arti,c.w):c.w),el('small',{},'Sebutkan dulu '+(rev?'kata Inggrisnya':'artinya')+', lalu ketuk')]),...sw.stamps);
    };
    const grade=async(ok,from=0)=>{
      if(busy)return;busy=true;
      sw.mark(ok);if(ok)FX.right(actions.querySelector('.yes'),8);
      await sw.fly(ok,from);
      if(my!==token)return;
      queue.shift();
      if(!seen.has(c.w)){seen.add(c.w);mark(c,ok);if(ok)known++;else missed.push(c)}
      if(!ok)queue.splice(Math.min(3,queue.length),0,c);
      next();
    };
    const turn=(a,b,easing)=>FX.play(card,[{transform:`perspective(900px) rotateY(${a}deg)`},{transform:`perspective(900px) rotateY(${b}deg)`}],{duration:130,easing});
    actions.hidden=true;draw();
    card.onclick=async()=>{
      if(sw.wasSwipe()||busy||turning)return;turning=true;
      await turn(0,90,'ease-in');
      if(my!==token||busy)return;
      open=!open;draw();if(open)actions.hidden=false;
      await turn(-90,0,'ease-out');turning=false;
    };
    screen('Flashcard',Math.min(total,seen.size+(seen.has(c.w)?0:1))+'/'+total,(total-queue.length)/total,card,actions);
  };
  next();
}

/* ---------- tebak arti ---------- */
function choices(c,list){
  const out=[c],level=c.lv||data.lv;
  for(const x of [...shuffle(list.filter(y=>y.pos===c.pos)),...shuffle(deck.filter(y=>y.lv===level&&(!c.pos||y.pos===c.pos))),...shuffle(list),...shuffle(deck)]){
    if(out.length===4)break;
    if(!out.some(s=>s.w===x.w||s.arti===x.arti||clash(s,x)))out.push(x);
  }
  return shuffle(out);
}
function quiz(){
  stop();playing=true;done_=0;
  const list=pool(),items=pick(list,10),missed=[];let i=0,score=0,combo=0;
  const next=()=>{
    if(i===items.length){
      const pct=Math.round(score/items.length*100),old=data.best.quiz||0;
      if(items.length===10&&pct>old){data.best.quiz=pct;save()}
      return finish('Tebak Arti',score+' dari '+items.length+' benar',data.best.quiz?'Rekor 10 soal: '+data.best.quiz+'%':'',missed,quiz,pct>=80);
    }
    const c=items[i],rev=data.dir===1,my=token;
    const label=x=>rev?x.w:x.arti;
    const after=el('div',{});
    const opts=choices(c,list).map(x=>{const b=el('button',{type:'button',class:'opt'},label(x));b.dataset.w=x.w;return b});
    const go=()=>{if(my===token){i++;next()}};
    for(const b of opts)b.onclick=()=>{
      const ok=b.dataset.w===c.w;
      for(const o of opts){o.disabled=true;if(o.dataset.w===c.w)o.classList.add('yes')}
      mark(c,ok);
      if(ok){
        score++;combo++;FX.right(b);
        if(combo>=3){const tag=el('div',{class:'combo'},combo+'× beruntun!');document.body.append(tag);FX.play(tag,[{transform:'translate(-50%,10px) scale(.6)',opacity:0},{transform:'translate(-50%,0) scale(1.1)',opacity:1,offset:.25},{transform:'translate(-50%,-24px) scale(1)',opacity:0}],{duration:800,fill:'forwards'}).then(()=>tag.remove())}
        setTimeout(go,800)}
      else{combo=0;FX.wrong(b);b.classList.add('no');missed.push(c);after.replaceChildren(el('p',{class:'note'},el('b',{},c.w),' = '+c.arti+(c.def?'. '+c.def:'')),el('button',{class:'big',type:'button',on:go},'Lanjut →'))}
    };
    stagger(opts);
    screen('Tebak Arti',(i+1)+'/'+items.length,i/items.length,
      el('div',{class:'card quick ask'},el('span',{class:rev?'md':'bw'},rev?hide(c.arti,c.w):c.w)),opts,after);
  };
  next();
}

/* ---------- pasangkan ---------- */
function match(){
  stop();playing=true;done_=0;
  const list=pool(),sel=[];
  for(const c of pick(list,list.length)){if(sel.length===6)break;if(!sel.some(s=>s.arti===c.arti||clash(s,c)))sel.push(c)}
  if(sel.length<2){playing=false;return show(el('p',{class:'note'},'Arti kata-katanya terlalu mirip untuk dipasangkan. Tambah favorit lain atau pakai Pilihan aplikasi.'),el('button',{type:'button',on:home},'Menu latihan'))}
  let first=null,solved=0,wrong=0;const missed=new Set(),start=Date.now(),my=token;
  const secs=()=>Math.round((Date.now()-start)/1000);
  const tile=(c,side)=>{
    const b=el('button',{type:'button'},side?hide(c.arti,c.w):c.w);
    b.onclick=()=>{
      if(!first||first.side===side){first?.b.classList.remove('sel');first={b,c,side};b.classList.add('sel');return}
      const a=first;first=null;a.b.classList.remove('sel');
      if(a.c===c){
        a.b.disabled=b.disabled=true;mark(c,!missed.has(c));
        FX.right(a.b,8);FX.right(b,8);progress((solved+1)/sel.length);
        if(++solved===sel.length){
          const time=secs()+wrong*3,full=sel.length===6;
          if(full&&(!data.best.match||time<data.best.match)){data.best.match=time;save()}
          setTimeout(()=>{if(my===token)finish('Pasangkan','Selesai dalam '+secs()+' detik, '+wrong+' salah',full?'Waktu dengan penalti (+3 detik per salah): '+time+' detik. Rekor: '+data.best.match+' detik.':'',[...missed],match,wrong<=1)},450);
          clearInterval(clock);
        }
      }else{
        wrong++;missed.add(c);missed.add(a.c);
        for(const x of [a.b,b]){FX.wrong(x);x.classList.add('no');setTimeout(()=>x.classList.remove('no'),450)}
      }
    };
    return b;
  };
  const left=shuffle(sel).map(c=>tile(c,0)),right=shuffle(sel).map(c=>tile(c,1));
  stagger([...left,...right],35);
  const info=screen('Pasangkan','0 dtk',0,el('div',{class:'pairs'},left.flatMap((b,i)=>[b,right[i]])));
  clock=setInterval(()=>info.textContent=secs()+' dtk',500);
}

/* ---------- susun kata ---------- */
function build(){
  stop();playing=true;done_=0;
  const items=pick(pool().filter(c=>/^[a-z]{3,12}$/.test(c.w)),8),missed=[];let i=0,score=0;
  const next=()=>{
    if(i===items.length){
      const pct=Math.round(score/items.length*100);
      if(items.length===8&&pct>(data.best.build||0)){data.best.build=pct;save()}
      return finish('Susun Kata',score+' dari '+items.length+' tanpa bantuan',data.best.build?'Rekor 8 kata: '+data.best.build+'%':'',missed,build,pct>=75);
    }
    const c=items[i],my=token;
    let letters=shuffle(c.w.split(''));
    for(let k=0;k<20&&letters.join('')===c.w;k++)letters=shuffle(letters);
    let chosen=[],clean=true,done=false;
    const slots=el('div',{class:'slots','aria-live':'polite'}),after=el('div',{});
    const tiles=letters.map((ch,n)=>el('button',{type:'button',on:()=>{if(!done&&chosen.length<c.w.length){chosen.push(n);draw(n)}}},ch));
    stagger(tiles,30);
    /* huruf terbang dari ubin ke kotaknya */
    const flyIn=n=>{
      const to=slots.children[chosen.length-1]?.firstChild;if(!to)return;
      const a=tiles[n].getBoundingClientRect(),b=to.parentNode.getBoundingClientRect();
      FX.play(to,[{transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(1.35)`},{transform:'none'}],{duration:190,easing:'cubic-bezier(.3,1.3,.6,1)'});
    };
    const go=()=>{if(my===token){i++;next()}};
    const word=()=>chosen.map(n=>letters[n]).join('');
    const end=ok=>{done=true;mark(c,ok&&clean);if(ok&&clean)score++;else missed.push(c);tools.hidden=true};
    function draw(from){
      slots.replaceChildren(...c.w.split('').map((_,k)=>el('i',{},k<chosen.length?el('span',{},letters[chosen[k]]):'')));
      tiles.forEach((b,n)=>b.disabled=done||chosen.includes(n));
      slots.className='slots';
      if(from!==undefined)flyIn(from);
      if(chosen.length===c.w.length&&!done){
        if(word()===c.w){
          end(true);slots.className='slots good';tiles.forEach(b=>b.disabled=true);FX.right(slots,16);
          [...slots.children].forEach((x,k)=>FX.play(x.firstChild,[{transform:'none'},{transform:'translateY(-12px)'},{transform:'none'}],{duration:330,delay:180+k*45}));
          setTimeout(go,1100);
        }else{clean=false;slots.className='slots bad';FX.wrong(slots)}
      }
    }
    const tools=el('div',{class:'duo'},
      el('button',{type:'button',on:()=>{chosen.pop();draw()}},'⌫ Hapus'),
      el('button',{type:'button',on:()=>{
        clean=false;let k=0;while(k<chosen.length&&letters[chosen[k]]===c.w[k])k++;
        chosen=chosen.slice(0,k);const n=letters.findIndex((ch,n)=>ch===c.w[k]&&!chosen.includes(n));chosen.push(n);draw(n);
      }},'Petunjuk'),
      el('button',{type:'button',on:()=>{
        end(false);chosen=[];draw();
        after.replaceChildren(el('p',{class:'note'},'Jawabannya: ',el('b',{},c.w)),el('button',{class:'big',type:'button',on:go},'Lanjut →'));
      }},'Lewati'));
    screen('Susun Kata',(i+1)+'/'+items.length,i/items.length,
      el('div',{class:'card quick ask'},el('span',{class:'md'},hide(c.arti,c.w)),c.def&&c.def!==c.arti?el('small',{},hide(c.def,c.w)):null),
      slots,el('div',{class:'tiles'},tiles),tools,after);
    draw();
  };
  next();
}

$('t3').onclick=()=>{const again=cur===3;tab(3);if(again||!playing)home()};
window.latihanOpen=()=>{if(!playing)home()};
/* gabungkan progres dari berkas cadangan dengan yang sudah ada */
window.latihanMuat=d=>{
  if(!d||typeof d!=='object')return;
  for(const[w,p]of Object.entries(d.w||{}))if(Array.isArray(p)&&(!data.w[w]||p[1]>data.w[w][1]))data.w[w]=[Math.max(0,Math.min(4,p[0]|0)),p[1]|0];
  for(const[k,v]of Object.entries(d.best||{}))if(['quiz','match','build'].includes(k)&&v>0)data.best[k]=!data.best[k]?+v:k==='match'?Math.min(data.best[k],+v):Math.max(data.best[k],+v);
  if(d.streak?.d>data.streak.d)data.streak={d:d.streak.d|0,n:d.streak.n|0};
  save();
};
})();
