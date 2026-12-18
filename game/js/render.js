'use strict';
/* Rendering: screens, banner, duel log, card faces, full table render */
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id))}
function banner(t){const b=$('banner');b.textContent=t;b.style.opacity=1;setTimeout(()=>b.style.opacity=0,1300)}
function log(t){G.log.unshift(t);G.log=G.log.slice(0,7)}
function cardHTML(c,key){const s=SUITS[c.suit];
 const tx={hit:'Strike for <b>'+c.val+'</b> damage.',guard:'Gain <b>'+c.val+'</b> shield.',
 mend:'Mend <b>'+c.val+'</b> life.',kindle:'Draw a card, gain 1 energy.',drain:'Drain <b>'+c.val+'</b>: damage, mend half.'}[c.kind];
 return `<div class="cost">${c.cost}</div><div class="val">${c.val}</div><div class="art">${s.icon}</div>
 <div class="nm">${c.name}</div><div class="tx">${s.label} · ${tx}</div>${key?`<div class="key">[${key}]</div>`:''}`}
function render(){if(!G||!G.me)return;const k=G.foe;
 $('chap').textContent='Chapter '+(G.chap+1)+' of 5 · Turn '+G.turn;
 $('score').textContent='Score '+G.score+' · Deck '+G.me.deck.length;
 $('foeFace').textContent=k.face;$('foeName').textContent=k.name;
 $('foeBar').style.width=Math.max(0,k.hp/k.maxhp*100)+'%';
 $('foeMeta').innerHTML='Life <b>'+Math.max(0,k.hp)+'</b> / '+k.maxhp+(k.shield?' · <span class="shield">🛡 '+k.shield+'</span>':'')+' · hand '+k.hand.length+' · deck '+k.deck.length;
 $('myBar').style.width=Math.max(0,G.me.hp/G.me.maxhp*100)+'%';
 $('myMeta').innerHTML='Life <b>'+Math.max(0,G.me.hp)+'</b> / '+G.me.maxhp+(G.me.shield?' · <span class="shield">🛡 '+G.me.shield+'</span>':'')+' · discard '+G.me.discard.length;
 $('foeHand').innerHTML=k.hand.map((_,i)=>`<div class="back" style="--r:${(i-(k.hand.length-1)/2)*5}deg">🏮</div>`).join('');
 $('orbs').innerHTML=Array.from({length:6},(_,i)=>i<G.energy?'●':'<span class="off">●</span>').join('');
 $('energyTxt').textContent='Energy '+G.energy+' / '+G.maxEnergy;
 $('myhand').innerHTML=G.me.hand.map((c,i)=>{const n=G.me.hand.length;
  return `<div class="pcard ${c.cost>G.energy||G.busy?'dim':''}" data-i="${i}" style="--c:${SUITS[c.suit].color};--r:${(i-(n-1)/2)*3.2}deg;--y:${Math.abs(i-(n-1)/2)*5}px">${cardHTML(c,i+1)}</div>`}).join('');
 document.querySelectorAll('#myhand .pcard').forEach(el=>el.onclick=()=>playCard(+el.dataset.i));
 $('log').innerHTML=G.log.map(l=>'· '+l).join('<br>');
 const suits=G.playedSuits,uniq=new Set(suits).size;
 $('comboBox').innerHTML='<b>Combos this turn</b><br>Suits played: '+(suits.map(s=>SUITS[s].icon).join(' ')||'—')+
  '<br>🌈 Harmony: 3 different suits → 3 damage + mend 3'+(uniq>=3?' <b>done!</b>':' ('+uniq+'/3)')+
  '<br>🔥 Flush: 3 of one suit → 5 damage'+
  '<br><br><b>Suits</b> ♨ Ember strikes · ≋ Tide guards & drains<br>❦ Grove mends · ✦ Gale is swift and wild.'}
