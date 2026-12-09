/* ui.js — screen navigation + icons (all icons are single-colour SVG, stroke = currentColor) */
const IC={"home": "M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z", "stats": "M6 20V11M12 20V4M18 20v-6", "learn": "M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5C17 4 14 4.5 12 6zM12 6v14", "more": "M4 7h16M4 12h16M4 17h16", "undo": "M9 14L4 9l5-5M4 9h9a6 6 0 0 1 0 12h-3", "clue": "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.5 16.5L21 21", "resign": "M5 21V4M5 4h11l-2 4 2 4H5", "back": "M15 5l-7 7 7 7", "chl": "M15 6l-6 6 6 6", "chr": "M9 6l6 6-6 6", "user": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4.4 3.6-7 8-7s8 2.6 8 7", "bot": "M12 3v3M6 7h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM9 12v1M15 12v1M9.5 16h5"};
document.querySelectorAll('[data-ic]').forEach(e=>e.insertAdjacentHTML('afterbegin',`<svg class="ic" viewBox="0 0 24 24"><path d="${IC[e.dataset.ic]}"/></svg>`));
document.addEventListener('touchstart',()=>{},{passive:true}); /* enables :active feedback on iOS */
const VW = ['home', 'stats', 'learn', 'more', 'game', 'analysis'];
function show(v) { VW.forEach(x => $('v-' + x).hidden = x !== v); document.querySelectorAll('#nav .bi').forEach(b => b.classList.toggle('on', b.dataset.v === v)); $('nav').hidden = v === 'game' || v === 'analysis'; $('abar').hidden=v!=='game';scrollTo(0,0)}
document.querySelectorAll('#nav .bi').forEach(b=>b.onclick=()=>show(b.dataset.v));
$('play').onclick=()=>{if(!g||over||g.game_over())newGame();show('game')};$('back').onclick=()=>show('home');
$('ml0').onclick=()=>$('mc').scrollBy({left:-160,behavior:'smooth'});$('ml1').onclick=()=>$('mc').scrollBy({left:160,behavior:'smooth'});
