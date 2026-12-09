/* game.js — postępy, koniec partii, nowa gra, przyciski gry */
/* ---- statystyki ---- */
const KEY='chessCoach.v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}}
function prog(){const st=load();if(!st.length){$('pg').textContent='Zagraj pierwszą partię – tu pojawią się Twoje statystyki.';return}
 const w=st.filter(x=>x.res==='win').length,d=st.filter(x=>x.res==='draw').length;
 $('pg').innerHTML=`Partie: ${st.length} (W ${w} · R ${d} · P ${st.length-w-d})<br>Celność ostatnich partii: ${st.slice(-5).map(x=>x.acc+'%').join(' → ')}`}
function finish(res){over=true;busy=false;res=res||(g.in_checkmate()?(g.turn()===me?'loss':'win'):'draw');render();
 const c={b:0,g:0,i:0,m:0,x:0};log.forEach(e=>c[e.k]++);const acc=log.length?Math.round(100*(c.b+c.g)/log.length):0;
 const worst=[...log].sort((p,q)=>q.loss-p.loss).slice(0,2).filter(e=>e.loss>=120);
 const st=load();st.push({t:Date.now(),res,acc,h:hints});try{localStorage.setItem(KEY,JSON.stringify(st.slice(-30)))}catch(e){}
 $('cb').innerHTML=`<div class="lb ${acc>=70?'b':'i'}">Podsumowanie</div> Celność: <b>${acc}%</b><div class="mut">★${c.b} ✓${c.g} ?!${c.i} ?${c.m} ??${c.x} · podpowiedzi: ${hints}</div>`+(worst.length?`<ul>${worst.map(e=>`<li>Ruch ${e.n}: ${pl(e.san)} (strata ≈ ${(e.loss/100).toFixed(1)}) – tu warto wrócić</li>`).join('')}</ul>`:'');prog()}

/* ---- przyciski ---- */
function newGame(){TOK++;g=new Chess();me=$('cl').value;flip=me==='b';sel=null;A=null;hs=0;vi=null;plan=[];psel=null;busy=false;log=[];over=false;hints=0;prevLen=-1;pvc=-1;for(const k in NOTES)delete NOTES[k];
 $('cb').textContent='Zagraj ruch – po każdym dostaniesz ocenę i wyjaśnienie.';render();me==='w'?analyze():ai()}
$('hn').onclick=()=>{if(busy||over||vi!==null||g.turn()!==me)return;if(!A||!A.list){$('cb').textContent='Jeszcze liczę, spróbuj za chwilę…';return}
 if(hs<2)hs++;const m=A.list[0].m;
 if(hs===1){hints++;$('cb').innerHTML=`🔍 Przyjrzyj się bierce na <b>${m.from}</b> – tu jest coś do zrobienia. Dotknij lupki jeszcze raz, żeby zobaczyć ruch.`}
 else $('cb').innerHTML=`🔍 Sugerowany ruch: <b>${pl(m.san)}</b>. ${why(m,g,true).join(' ')} Ocena po nim: ${fmt(A.list[0].s)}.`;render()};
$('tb').onclick=()=>{if(busy||over||prevLen<0)return;TOK++;while(g.history().length>prevLen)g.undo();for(const k in NOTES)if(+k>=prevLen)delete NOTES[k];log.pop();prevLen=-1;sel=null;hs=0;vi=null;plan=[];pvc=-1;
 $('cb').textContent='Cofnięto. Spróbuj znaleźć lepszy ruch.';render();analyze()};
$('rs').onclick=()=>{if(over||g.game_over())return;TOK++;finish('loss')};

