'use strict';
/* Game data: 4 suits, 28-card pool, 5 keeper bosses, deck builders */
const $=id=>document.getElementById(id);
const q=new URLSearchParams(location.search);
let seed=parseInt(q.get('seed')||'20261218',10);
function rnd(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const SUITS={
 ember:{icon:'♨',color:'#c94f26',label:'Ember'},
 tide:{icon:'≋',color:'#1d7f9e',label:'Tide'},
 grove:{icon:'❦',color:'#4d8a2f',label:'Grove'},
 gale:{icon:'✦',color:'#7a5fb0',label:'Gale'}};
/* kind: hit damage=value | guard shield=value | mend heal=value | kindle draw+energy | drain hit+heal half */
const POOL=[
 ['Ember Fox','ember',1,4,'hit'],['Cinder Page','ember',1,3,'hit'],['Kiln Hound','ember',2,7,'hit'],
 ['Ash Phoenix','ember',3,10,'hit'],['Coal Sprite','ember',1,2,'kindle'],['Forge Titan','ember',4,14,'hit'],
 ['Tide Oracle','tide',2,5,'drain'],['Mist Heron','tide',1,3,'guard'],['Deep Lantern','tide',2,6,'guard'],
 ['River Serpent','tide',3,9,'hit'],['Pearl Diver','tide',1,2,'kindle'],['Moonlit Tide','tide',2,6,'mend'],
 ['Grove Keeper','grove',2,6,'guard'],['Briar Stag','grove',2,6,'hit'],['Old Banyan','grove',3,10,'guard'],
 ['Herb Gatherer','grove',1,4,'mend'],['Seed Sower','grove',1,2,'kindle'],['Thorn Matriarch','grove',3,8,'drain'],
 ['Gale Dancer','gale',1,4,'hit'],['Storm Kite','gale',2,7,'hit'],['Cloud Courier','gale',1,2,'kindle'],
 ['Zephyr Shield','gale',2,6,'guard'],['Sky Leviathan','gale',4,13,'hit'],['Whisper Owl','gale',2,5,'drain'],
 ['Lantern Saint','grove',3,9,'mend'],['Ember Ledger','ember',2,4,'drain'],['Tide Ledger','tide',3,8,'guard'],
 ['Gale Ledger','gale',3,9,'hit']];
let uid=0;
function mkCard(p){return{id:++uid,name:p[0],suit:p[1],cost:p[2],val:p[3],kind:p[4]}}
function starterDeck(){const d=[];for(let i=0;i<24;i++)d.push(mkCard(POOL[i%POOL.length]));return shuffle(d)}
function foeDeck(tier){const d=[];for(let i=0;i<24;i++){const p=POOL[Math.floor(rnd()*POOL.length)];const c=mkCard(p);
 if(tier>=3&&rnd()<.4)c.val+=2; d.push(c)}return shuffle(d)}
const KEEPERS=[
 {name:'Pip, the Candle Clerk',face:'🕯️',hp:22,skill:.25,taunt:'Mind the wax, bearer.'},
 {name:'Madame Mist, Tide Auditor',face:'🦢',hp:28,skill:.45,taunt:'Your sums ripple.'},
 {name:'Old Banyan, Grove Warden',face:'🦌',hp:34,skill:.6,taunt:'Roots remember every debt.'},
 {name:'Captain Gale, Storm Broker',face:'🦅',hp:40,skill:.78,taunt:'I trade in thunder.'},
 {name:'The Ledger Keeper',face:'🦉',hp:48,skill:.95,taunt:'The last page is mine.'}];
let G=null,diff=0,sound=true,audio=null;
