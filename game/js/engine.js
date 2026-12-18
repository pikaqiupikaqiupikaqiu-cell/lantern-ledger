'use strict';
/* Duel engine: campaign flow, energy turns, Harmony/Flush combos, keeper AI, drafting */
function newGame(){uid=0;G={chap:0,score:0,wins:0,deck:starterDeck(),diff};startDuel()}
function startDuel(){const k=KEEPERS[G.chap];
 G.foe={...k,maxhp:k.hp,shield:0,hand:[],deck:foeDeck(G.chap),discard:[]};
 G.me={hp:34,maxhp:34,shield:0,hand:[],deck:shuffle(G.deck.map(c=>({...c}))),discard:[]};
 G.turn=1;G.energy=3;G.maxEnergy=3;G.playedSuits=[];G.busy=false;G.log=[];
 draw(G.me,5);draw(G.foe,5);
 log('<b>'+k.name+'</b> opens the ledger. “'+k.taunt+'”');
 log('Your turn — click a card you can afford.');
 $('foePlayed').innerHTML='';$('myPlayed').innerHTML='';
 show('table');render();banner('Chapter '+(G.chap+1))}
function draw(p,n){for(let i=0;i<n;i++){if(!p.deck.length){p.deck=shuffle(p.discard);p.discard=[]}
 if(p.deck.length&&p.hand.length<8)p.hand.push(p.deck.pop())}}
function hurt(p,n){const blocked=Math.min(p.shield,n);p.shield-=blocked;p.hp-=(n-blocked);return n-blocked}
function applyCard(c,me){const foe=me?G.foe:G.me,self=me?G.me:G.foe;let msg='';
 if(c.kind==='hit'){msg='strikes for '+hurt(foe,c.val)}
 else if(c.kind==='guard'){self.shield+=c.val;msg='raises '+c.val+' shield'}
 else if(c.kind==='mend'){const h=Math.min(c.val,self.maxhp-self.hp);self.hp+=h;msg='mends '+h+' life'}
 else if(c.kind==='kindle'){draw(self,1);if(me)G.energy=Math.min(6,G.energy+1);msg='kindles: draws a card'+(me?', +1 energy':'')}
 else if(c.kind==='drain'){const d=hurt(foe,c.val);const h=Math.min(Math.ceil(d/2),self.maxhp-self.hp);self.hp+=h;msg='drains '+d+', mends '+h}
 return msg}
function checkEnd(){if(G.foe.hp<=0){G.wins++;G.score+=300+G.me.hp*10+G.chap*150;beep(880,.3);beep(1174,.4);
   if(G.chap>=4)return endGame(true);
   $('draftSub').textContent=KEEPERS[G.chap].name+' is settled. Score '+G.score+'. The next keeper waits…';
   const picks=shuffle([...POOL]).slice(0,3).map(mkCard);
   $('choices').innerHTML=picks.map((c,i)=>`<div class="pcard" data-i="${i}" style="--c:${SUITS[c.suit].color};--r:0deg;--y:0px">${cardHTML(c)}</div>`).join('');
   document.querySelectorAll('#choices .pcard').forEach(el=>el.onclick=()=>{G.deck.push(picks[+el.dataset.i]);G.chap++;startDuel()});
   show('draft');return true}
 if(G.me.hp<=0){endGame(false);return true}return false}
function playCard(i){if(!G||G.busy)return;const c=G.me.hand[i];if(!c||c.cost>G.energy){beep(160,.15,'square');return}
 G.energy-=c.cost;G.me.hand.splice(i,1);G.me.discard.push(c);
 $('myPlayed').innerHTML=`<div class="pcard" style="--c:${SUITS[c.suit].color};--r:-2deg;--y:0px;width:138px;height:196px;margin:0">${cardHTML(c)}</div>`;
 const msg=applyCard(c,true);G.playedSuits.push(c.suit);G.score+=c.val*2;
 log('You play <b>'+c.name+'</b> — '+msg+'.');beep(520+c.val*40,.12);
 const suits=G.playedSuits;
 if(new Set(suits).size===3&&suits.length===3){hurt(G.foe,3);G.me.hp=Math.min(G.me.maxhp,G.me.hp+3);
  log('<b>🌈 Harmony!</b> 3 damage, mend 3.');banner('🌈 HARMONY');G.score+=50;beep(990,.25)}
 if(suits.length>=3&&suits.slice(-3).every(s=>s===suits[suits.length-1])&&suits.length===3){
  hurt(G.foe,5);log('<b>🔥 Flush!</b> 5 extra damage.');banner('🔥 FLUSH');G.score+=50;beep(740,.25)}
 render();checkEnd()}
function aiPick(energy){const afford=G.foe.hand.filter(c=>c.cost<=energy);if(!afford.length)return null;
 const smart=rnd()<G.foe.skill+G.diff*.12;
 if(!smart)return afford[Math.floor(rnd()*afford.length)];
 const score=c=>{let s=c.val/c.cost;
  if(c.kind==='hit'||c.kind==='drain')s+=c.val>=G.me.hp+G.me.shield?99:2;
  if(c.kind==='mend')s+=G.foe.hp<G.foe.maxhp*.45?4:-3;
  if(c.kind==='guard')s+=G.foe.shield<4?1.5:-1;
  if(c.kind==='kindle')s+=2.2;return s};
 return afford.sort((a,b)=>score(b)-score(a))[0]}
function endTurn(){if(!G||G.busy)return;G.busy=true;render();log('— '+G.foe.name+' takes a turn —');
 let energy=Math.min(6,2+G.turn);const step=()=>{
  const c=aiPick(energy);
  if(!c||G.me.hp<=0){G.turn++;G.maxEnergy=Math.min(6,2+G.turn);G.energy=G.maxEnergy;G.playedSuits=[];
   draw(G.me,2);draw(G.foe,2);G.busy=false;log('Your turn. Energy refilled to '+G.energy+'.');render();checkEnd();return}
  energy-=c.cost;G.foe.hand.splice(G.foe.hand.indexOf(c),1);G.foe.discard.push(c);
  $('foePlayed').innerHTML=`<div class="pcard" style="--c:${SUITS[c.suit].color};--r:2deg;--y:0px;width:138px;height:196px;margin:0">${cardHTML(c)}</div>`;
  log(G.foe.name.split(',')[0]+' plays <b>'+c.name+'</b> — '+applyCard(c,false)+'.');beep(330,.12,'triangle');
  render();if(!checkEnd())setTimeout(step,750)};
 setTimeout(step,600)}
function endGame(won){const best=+localStorage.getItem('lanternLedgerBest')||0;
 if(G.score>best)localStorage.setItem('lanternLedgerBest',G.score);
 $('endIcon').textContent=won?'🏮✨🏮':'🌑';
 $('endTitle').textContent=won?'THE LEDGER IS SETTLED':'THE LAMPS GO DARK';
 $('endSub').textContent=won?'Every keeper paid in full. The night market glows because of you.':
  'You fell in Chapter '+(G.chap+1)+' to '+KEEPERS[G.chap].name+'. The ledger keeps your page.';
 $('endStats').innerHTML='Final score <b>'+G.score+'</b> · Keepers settled <b>'+G.wins+' / 5</b> · '+
  ['Story','Standard','Expert'][G.diff]+' difficulty<br>Best score on this device: <b>'+Math.max(best,G.score)+'</b>';
 show('end');beep(won?1046:196,.5)}
