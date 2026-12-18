'use strict';
/* Entry point: difficulty/buttons/keyboard bindings, best score, screenshot states */
document.querySelectorAll('.diff').forEach(b=>b.onclick=()=>{diff=+b.dataset.d;
 document.querySelectorAll('.diff').forEach(x=>x.classList.toggle('sel',x===b));beep(660,.08)});
$('startBtn').onclick=()=>{beep(784,.15);newGame()};
$('endBtn').onclick=endTurn;$('againBtn').onclick=newGame;$('menuBtn').onclick=()=>show('title');
addEventListener('keydown',e=>{if(e.key>='1'&&e.key<='7')playCard(+e.key-1);
 else if(e.code==='Space'){e.preventDefault();if($('table').classList.contains('on'))endTurn()}
 else if(e.key==='m'||e.key==='M'){sound=!sound;banner(sound?'🔊 Sound on':'🔇 Sound off')}
 else if(e.key==='h'||e.key==='H')banner('Click a card · Space ends turn')});
const best=+localStorage.getItem('lanternLedgerBest')||0;
if(best)$('bestLine').textContent='Best score on this device: '+best;
/* screenshot states: ?shot=title|play|win|loss (real renders of this code) */
const shot=q.get('shot');
if(shot==='play'||shot==='win'||shot==='loss'){newGame();
 G.chap=2;startDuel();G.me.hp=26;G.me.shield=4;G.foe.hp=19;G.foe.shield=3;G.score=640;G.turn=4;G.energy=4;G.maxEnergy=5;
 G.playedSuits=['ember','tide'];
 const demo=mkCard(POOL[10]);$('myPlayed').innerHTML=`<div class="pcard" style="--c:${SUITS[demo.suit].color};--r:-2deg;--y:0px;width:138px;height:196px;margin:0">${cardHTML(demo)}</div>`;
 const demo2=mkCard(POOL[12]);$('foePlayed').innerHTML=`<div class="pcard" style="--c:${SUITS[demo2.suit].color};--r:2deg;--y:0px;width:138px;height:196px;margin:0">${cardHTML(demo2)}</div>`;
 log('You play <b>Pearl Diver</b> — kindles: draws a card, +1 energy.');
 log('Old Banyan plays <b>Grove Keeper</b> — raises 6 shield.');render();
 if(shot==='win'){G.chap=4;G.wins=5;G.score=2480;endGame(true)}
 if(shot==='loss'){G.chap=3;G.wins=3;G.score=1310;endGame(false)}}
window.__ledger={get G(){return G},newGame,playCard,endTurn};
