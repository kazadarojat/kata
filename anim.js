/* ---------- animasi dan umpan balik ---------- */
const FX=(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const COLORS=['#35C6FF','#FF6B9A','#FFD84A','#6EE7A8','#A99BFF'];
/* selalu mengembalikan promise, juga saat gerak dikurangi */
const play=(node,frames,opt)=>calm.matches||!node.animate?Promise.resolve():node.animate(frames,opt).finished.catch(()=>{});
const center=n=>{const r=n.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function burst(x,y,n=14,spread=80){
  if(calm.matches)return;
  for(let i=0;i<n;i++){
    const bit=document.createElement('i'),a=Math.random()*6.283,r=spread*(.4+Math.random()*.6);
    bit.className='bit';bit.style.cssText=`left:${x}px;top:${y}px;background:${COLORS[i%5]}`;
    document.body.append(bit);
    play(bit,[{transform:'translate(-50%,-50%)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+45}px) rotate(${Math.random()*540-270}deg)`,opacity:0}],
      {duration:550+Math.random()*350,easing:'cubic-bezier(.2,.7,.4,1)',fill:'forwards'}).then(()=>bit.remove());
  }
}
const buzz=ms=>{if(!calm.matches)navigator.vibrate?.(ms)};
return{
  burst,
  still:()=>calm.matches,
  play,
  pop:n=>play(n,[{transform:'scale(1)'},{transform:'scale(1.09)'},{transform:'scale(1)'}],{duration:260,easing:'ease-out'}),
  shake:n=>play(n,[0,-9,8,-6,4,0].map(x=>({transform:`translateX(${x}px)`})),{duration:320}),
  right(n,size=12){buzz(12);burst(...center(n),size);return this.pop(n)},
  wrong(n){buzz([30,40,30]);return this.shake(n)},
  party(){for(let i=0;i<5;i++)setTimeout(()=>burst(innerWidth*(.12+.19*i),90+Math.random()*90,16,110),i*110)},
  /* angka naik dari 0; teks akhir selalu dipasang */
  count(node,to){
    if(calm.matches||!to){node.textContent=to;return}
    const t0=performance.now();node.textContent=0;
    const step=t=>{const p=Math.min(1,Math.max(0,(t-t0)/600));node.textContent=Math.round(to*(1-(1-p)**3));if(p<1)requestAnimationFrame(step)};
    requestAnimationFrame(step);
  },
  /* geser kartu ke kiri/kanan; onSwipe(true) bila ke kanan */
  swipe(card,canSwipe,onSwipe){
    let x0=null,y0=0,dx=0,dragging=false,swiped=false;
    const yes=document.createElement('b'),no=document.createElement('b');
    yes.className='stamp yes';yes.textContent='HAFAL ✓';no.className='stamp no';no.textContent='✗ BELUM';
    const paint=()=>{card.style.transform=dx?`translateX(${dx}px) rotate(${dx/22}deg)`:'';yes.style.opacity=Math.max(0,Math.min(1,dx/90));no.style.opacity=Math.max(0,Math.min(1,-dx/90))};
    const release=cancelled=>{
      if(x0===null)return;x0=null;if(!dragging)return;dragging=false;
      if(!cancelled&&Math.abs(dx)>80&&canSwipe()){onSwipe(dx>0,dx);return}
      const from=card.style.transform;dx=0;paint();
      play(card,[{transform:from},{transform:'none'}],{duration:260,easing:'cubic-bezier(.3,1.5,.5,1)'});
    };
    card.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button)return;x0=e.clientX;y0=e.clientY;dx=0;swiped=false});
    card.addEventListener('pointermove',e=>{
      if(x0===null)return;
      const mx=e.clientX-x0,my=e.clientY-y0;
      if(!dragging){if(Math.abs(mx)<10||Math.abs(mx)<Math.abs(my))return;dragging=swiped=true;card.setPointerCapture?.(e.pointerId)}
      dx=canSwipe()?mx:mx*.25;paint();
    });
    card.addEventListener('pointerup',()=>release(false));
    card.addEventListener('pointercancel',()=>release(true));
    return{stamps:[yes,no],wasSwipe:()=>{const s=swiped;swiped=false;return s},
      fly:(ok,from=0)=>play(card,[{transform:`translateX(${from}px) rotate(${from/22}deg)`,opacity:1},{transform:`translateX(${ok?120:-120}%) rotate(${ok?14:-14}deg)`,opacity:0}],{duration:230,easing:'ease-in',fill:'forwards'}),
      mark:ok=>{(ok?yes:no).style.opacity=1}};
  }
};
})();
/* bintang favorit memercik saat dinyalakan */
document.addEventListener('click',e=>{
  const s=e.target.closest?.('.star');
  if(s&&s.getAttribute('aria-pressed')==='true'){const r=s.getBoundingClientRect();FX.burst(r.left+r.width/2,r.top+r.height/2,12,55);FX.pop(s)}
});
