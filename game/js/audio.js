'use strict';
/* Synthesised WebAudio sound effects (no audio assets) */
function beep(f,d=.12,type='sine',g=.05){if(!sound)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();
 const o=audio.createOscillator(),v=audio.createGain();o.type=type;o.frequency.value=f;
 v.gain.setValueAtTime(g,audio.currentTime);v.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);
 o.connect(v).connect(audio.destination);o.start();o.stop(audio.currentTime+d)}catch(e){}}
