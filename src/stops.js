import {bin} from './physics.js';
import malek from './team/malek.jpg';
import emna from './team/emna.jpg';
import farah from './team/farah.jpg';
import rahma from './team/rahma.jpg';
import youssef from './team/youssef.jpg';
import zeineb from './team/zeineb.jpg';
import chahed from './team/chahed.jpg';
const TEAM=[[malek,'Malek Mejaouel'],[emna,'Emna Benbader'],[farah,'Farah Hannechi'],[rahma,'Rahma Makni'],[youssef,'Youssef Othman'],[zeineb,'Zeineb Sghaier'],[chahed,'Chahed Bensmida']];
const D=window.DATA,$=(r,s)=>r.querySelector(s),neg=n=>String(n).replace('-','−').replace('.',','),int=n=>n.toLocaleString('fr-FR').replace(/\s/g,'\u00a0'),f1=n=>neg((+n).toFixed(1));
const avg=a=>a.reduce((x,y)=>x+y)/a.length;
const svg=(w,h,s,x=0)=>`<svg viewBox="${x} 0 ${w-x} ${h}" role="img">${s}</svg>`;
const tx=(x,y,t,c='',a='start')=>`<text x="${x}" y="${y}" class="${c}" text-anchor="${a}">${t}</text>`;
const line=(p,c,w=4)=>`<polyline points="${p.map(q=>q.map(n=>n.toFixed(1)).join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const pick=(el,items,fn,first=0)=>{el.innerHTML=items.map(t=>`<button>${t}</button>`).join('');const b=[...el.children];const go=i=>{b.forEach((e,k)=>e.setAttribute('aria-pressed',k===i));fn(i)};b.forEach((e,i)=>e.onclick=()=>go(i));go(first)};
const key='<p class="key"><span><i style="background:#1240e0"></i>pousser à gauche</span><span><i style="background:#9aa6c4"></i>ne rien faire</span><span><i style="background:#ff5a36"></i>pousser à droite</span></p>';
// score axis: -200 (left) to -100 (right)
const sx=v=>70+(v+200)*4.6;
const axis=(y0,y1)=>[-200,-170,-140,-110].map(v=>`<line x1="${sx(v)}" x2="${sx(v)}" y1="${y0}" y2="${y1}" stroke="${v==-110?'#d92f40':'#dcd8e8'}" stroke-width="2" ${v==-110?'stroke-dasharray="6 5"':''}/>`+tx(sx(v),y1+22,neg(v),'q','middle')).join('');

const ref=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

// architecture diagram: who calls whom in src/
const archi=()=>{const box=(x,y,h,n,d,c='#f3f1f9',f='#2b2350')=>`<rect x="${x}" y="${y}" width="230" height="${h}" rx="6" fill="${c}"/><text x="${x+14}" y="${y+h/2-4}" class="b" style="fill:${f}">${n}</text><text x="${x+14}" y="${y+h/2+17}" class="q" style="fill:${f}">${d}</text>`;
 const go=d=>`<path d="${d}" fill="none" stroke="#5d5680" stroke-width="2.5" marker-end="url(#ah)"/>`,hd=(x,s)=>tx(x,16,s,'b').replace('<text','<text style="fill:#d92f40"');
 return `<svg viewBox="0 0 1120 392" role="img" aria-label="Les études appellent experiments.py, qui lance pipeline.py. Le pipeline utilise la grille, l’agent, l’entraînement et l’évaluation. Les résultats vont dans des fichiers CSV, puis dans les figures."><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#5d5680"/></marker></defs>`
 +hd(0,'Études')+hd(297,'Plusieurs graines')+hd(594,'Un essai')+hd(890,'Cœur de l’algorithme')
 +box(0,34,62,'study_hyperparams.py','Teste les réglages')+box(0,134,62,'study_bins.py','Teste les bins')+box(0,234,62,'final_eval.py','Score final')
 +box(297,134,62,'experiments.py','Répète avec chaque graine')+box(594,34,62,'config.py','Tous les réglages')+box(594,134,62,'pipeline.py','Construit, entraîne, évalue','#2b2350','#fff')
 +[['discretize.py','Grille'],['agent.py','Q-table, ε-greedy, Bellman'],['schedules.py','Baisse de α et ε'],['train.py','Boucle des parties'],['evaluate.py','Examen sans apprentissage']].map(([n,d],i)=>box(890,34+i*72,58,n,d)).join('')
 +box(297,300,62,'results/*.csv','Scores et réglages','#ffe9e4')+box(594,300,62,'Figures','Rapport et ce site','#ffe9e4')
 +go('M230 65H262V152H293')+go('M230 165H293')+go('M230 265H262V178H293')+go('M527 165H590')+go('M709 96V130')+go('M824 165H862')+`<path d="M884 34H872V380H884" fill="none" stroke="#5d5680" stroke-width="2.5"/>`+go('M412 196V296')+go('M527 331H590')+'</svg>'};

export const STOPS=[
{name:'Départ',kind:'open',html:`<h1>La voiture qui a appris à se balancer</h1><p>Son moteur est trop faible pour monter la colline. Personne ne lui dit comment atteindre le drapeau. Le Q-learning tabulaire trouve le chemin.</p><div class="row"><button class="main" data-next>Démarrer</button></div>`},

{name:'Équipe',kind:'page',at:-.86,html:`<h2>Notre équipe</h2><p>Sept étudiants d’ESPRIT, un projet de Machine Learning.</p><ul class="team">${TEAM.map(([src,n])=>`<li><img src="${src}" alt="Photo de ${n}"><b>${n}</b></li>`).join('')}</ul>`},

{name:'Article et références',short:'Article',kind:'page',at:-.86,html:`<h2>L’article de départ et nos références</h2><div class="refs"><section><h3>L’article de départ</h3>
<p>S. T. Chavali et al., <i>Modelling a Reinforcement Learning Agent for Mountain Car Problem Using Q-Learning with Tabular Discretization</i>, IEEE MysuruCon, 2022. ${ref('https://doi.org/10.1109/MysuruCon55714.2022.9972352','doi.org/10.1109/MysuruCon55714.2022.9972352')}</p>
<ul><li><b>Ce qu’il fait :</b> Q-learning avec 12 bins, quatre réglages testés, score de −108.</li><li><b>Ce qui manque :</b> un seul essai par réglage, pas de nombre de parties, pas de formule de décroissance, et aucune étude du nombre de bins.</li></ul>
<h3>Travaux liés</h3><ul>
<li>A. W. Moore, <i>Efficient Memory-Based Learning for Robot Control</i>, thèse, Cambridge, 1990 : <b>invente Mountain Car</b>.</li>
<li>C. Watkins et P. Dayan, <i>Q-learning</i>, Machine Learning, 1992 : <b>l’algorithme que nous utilisons</b>.</li>
<li>R. S. Sutton, <i>Generalization in Reinforcement Learning</i>, NeurIPS 8, 1996 : <b>résout Mountain Car avec le tile coding</b>.</li>
<li>P. Henderson et al., <i>Deep Reinforcement Learning That Matters</i>, AAAI, 2018 : <b>pourquoi il faut plusieurs graines</b>.</li>
<li>R. S. Sutton et A. G. Barto, <i>Reinforcement Learning: An Introduction</i>, 2e éd., MIT Press, 2018 : <b>le livre de référence</b>.</li></ul></section>
<section><h3>Données</h3><p>Aucun jeu de données externe. L’agent crée ses données en jouant dans <b>MountainCar-v0</b>. Nos résultats sont enregistrés en fichiers CSV dans le dépôt du projet : ${ref('https://github.com/malek-mejaouel/mountain-car-qlearning','github.com/malek-mejaouel/mountain-car-qlearning')}</p>
<h3>Documentation technique</h3><ul>
<li>Gymnasium, MountainCar-v0 : ${ref('https://gymnasium.farama.org/environments/classic_control/mountain_car/','gymnasium.farama.org')}</li>
<li>M. Towers et al., <i>Gymnasium</i>, 2024 : ${ref('https://arxiv.org/abs/2407.17032','arXiv:2407.17032')}</li>
<li>NumPy : ${ref('https://numpy.org/doc/','numpy.org/doc')}</li>
<li>pandas : ${ref('https://pandas.pydata.org/docs/','pandas.pydata.org/docs')}</li>
<li>Matplotlib : ${ref('https://matplotlib.org/stable/','matplotlib.org')}</li>
<li>three.js, pour ce site : ${ref('https://threejs.org/docs/','threejs.org/docs')}</li></ul>
<p class="note">La liste complète des 15 références est dans le rapport.</p></section></div>`},

{name:'Environnement',short:'Règles',x:-1.5,html:`<h2>Monter tout droit est impossible</h2><ul><li><b>La voiture connaît</b> sa position et sa vitesse.</li><li><b>Elle peut</b> pousser à gauche, ne rien faire ou pousser à droite.</li><li><b>Chaque pas coûte 1 point</b>, et la partie s’arrête après 200 pas.</li></ul><p>Avec des actions au hasard, les 100 parties de test ont fini à −200. Le drapeau n’a jamais été atteint.</p><h3>Nos objectifs</h3><ol><li>Apprendre à la voiture à atteindre le drapeau.</li><li>Refaire l’expérience de l’article avec plusieurs graines.</li><li>Étudier l’effet du nombre de cases de la grille.</li></ol><div class="row"><button class="main" data-run="random">Voir une conduite au hasard</button></div>`},

{name:'Discrétisation',short:'Grille',x:-1.3,html:`<h2>On découpe les états en grille</h2><p>Position et vitesse ont une infinité de valeurs, mais une table est finie. On garde donc seulement la case de la voiture.</p><div class="row pick"></div><label>Position <input id="gp" type="range" min="-1.2" max="0.6" step="0.01" value="-0.5"><output></output></label><label>Vitesse <input id="gv" type="range" min="-0.07" max="0.07" step="0.001" value="0.01"><output></output></label><div class="g"></div>`,
 init(r){let n=20;const p=$(r,'#gp'),v=$(r,'#gv'),draw=()=>{const x=+p.value,y=+v.value,i=bin(x,-1.2,.6,n),j=bin(y,-.07,.07,n),S=300,c=S/n;
  p.nextSibling.textContent=neg(x.toFixed(2));v.nextSibling.textContent=neg(y.toFixed(3));let s=`<rect width="${S}" height="${S}" x="30" fill="#f3f1f9"/><rect x="${30+i*c}" y="${S-(j+1)*c}" width="${c}" height="${c}" fill="#d92f40"/>`;
  for(let k=0;k<=n;k++)s+=`<path d="M${30+k*c} 0V${S}M30 ${k*c}H${S+30}" stroke="#fff" stroke-width="1.5"/>`;
  s+=`<circle cx="${30+(x+1.2)/1.8*S}" cy="${S-(y+.07)/.14*S}" r="5" fill="#2b2350"/>`+tx(180,325,'position','q','middle')+`<text class="q" text-anchor="middle" transform="translate(18 150) rotate(-90)">vitesse</text>`+tx(365,60,'La voiture est dans la case')+`<text x="365" y="112" style="font-size:46px;font-weight:700">(${i} ; ${j})</text>`+tx(365,175,`${n} × ${n} = ${int(n*n)} états`,'b')+tx(365,205,'× 3 actions')+tx(365,235,`= ${int(n*n*3)} nombres à apprendre`);
  $(r,'.g').innerHTML=svg(600,335,s)};p.oninput=v.oninput=draw;const N=[8,20,30,60];pick($(r,'.pick'),N.map(n=>n+' bins'),i=>{n=N[i];draw()},1)}},

{name:'Q-table',x:-1.1,kind:'memory',html:`<h2>La Q-table est la mémoire de l’agent</h2><p>Chaque colonne est une case de la grille. C’est la vraie table d’un de nos agents entraînés.</p><ul><li><b>Hauteur :</b> coût estimé restant avant le drapeau. Plus c’est bas, mieux c’est.</li><li><b>Couleur :</b> l’action qui a le meilleur score.</li><li><b>Cases pâles :</b> jamais visitées.</li></ul>${key}<p>Au début, elle est remplie de zéros. Les vrais scores sont tous négatifs, donc les actions jamais essayées semblent attirantes et l’agent explore.</p><p class="note">Faites glisser pour tourner. Pointez une colonne pour lire ses trois scores.</p>`},

{name:'Entraînement',short:'Entraîner',x:-.9,html:`<h2>Après chaque action, il corrige sa mémoire</h2><p class="eq">Q(s,a) += α [ r + γ max Q(s′,a′) − Q(s,a) ]</p><p>Ancien score : −50. La récompense est −1 et le meilleur score suivant est −40, donc la cible est −1 + 0,99 × (−40) = <b>−40,6</b>.</p><label>α, apprentissage<input id="al" type="range" min="0" max="1" step="0.05" value="0.1"><output></output></label><p class="big"></p><p>Au début, il explore beaucoup et fait de grandes corrections. Ensuite, les deux diminuent :</p><div class="g"></div><p class="note">L’article ne donne pas sa formule de décroissance. Cette formule logarithmique est notre hypothèse.</p>`,
 init(r){const a=$(r,'#al');(a.oninput=()=>{a.nextSibling.textContent=neg((+a.value).toFixed(2));$(r,'.big').textContent=`Nouveau score : ${neg((-50+a.value*9.4).toFixed(2))}`})();
  const X=e=>50+e*.43,Y=v=>150-v*135,s=(lo)=>Array.from({length:121},(_,i)=>{const e=i*10;return[X(e),Y(Math.max(lo,Math.min(1,1-Math.log10((e+1)/100))))]});
  $(r,'.g').innerHTML=svg(620,185,`<path d="M50 15V150H570" fill="none" stroke="#dcd8e8" stroke-width="2"/>`+line(s(.1),'#1240e0')+line(s(.01),'#d92f40')+tx(42,22,'1','q','end')+tx(42,155,'0','q','end')+[0,500,1000].map(e=>tx(X(e),174,e,'q','middle')).join('')+tx(300,45,'ε exploration, jusqu’à 0,01').replace('<text','<text fill="#d92f40" style="fill:#d92f40"')+tx(300,70,'α taux d’apprentissage, jusqu’à 0,1').replace('<text','<text style="fill:#1240e0"')+tx(570,174,'épisode','q','middle'))}},

{name:'Évaluation',short:'Examen',x:-.7,html:`<h2>L’examen : on n’apprend plus</h2><ul><li>L’apprentissage est arrêté.</li><li>Aucune exploration au hasard : toujours la meilleure action connue.</li><li>100 parties, avec les mêmes positions de départ pour chaque agent.</li></ul><p>Les scores d’entraînement sont irréguliers, car l’agent explore encore. L’examen mesure ce qu’il sait vraiment.</p><div class="row"><button class="main" data-run="trained">Voir un agent entraîné</button><button data-run="random">Comparer avec le hasard</button></div><p class="note">L’agent entraîné joue en direct avec sa vraie Q-table. Sa position de départ change à chaque fois.</p>`},

{name:'Pipeline',x:-.5,html:`<h2>Une seule recette, toujours les mêmes étapes</h2><ol class="flow"><li><b>Configurer</b><span>Tous les réglages sur une fiche, fixe pendant l’exécution</span></li><li><b>Construire</b><span>L’environnement, la grille et une Q-table vide</span></li><li><b>Entraîner</b><span>Des milliers de parties, une correction par pas</span></li><li><b>Évaluer</b><span>100 parties sans apprentissage</span></li><li><b>Enregistrer</b><span>Scores et réglages vont dans des fichiers de résultats</span></li></ol><p>Si deux résultats diffèrent, la cause est le réglage ou la graine, jamais une procédure différente.</p>`},

{name:'Architecture',short:'Archi.',kind:'page',at:-.4,html:`<h2>Un module par rôle, un seul pipeline pour tout</h2><div class="arch">${archi()}</div><div class="facts"><p><b>Outils</b>Python, Gymnasium, NumPy, pandas, Matplotlib. Notre propre code de Q-learning, sans bibliothèque toute faite.</p><p><b>28 tests automatiques</b>Avec pytest : grille, mise à jour de Bellman, examen sans apprentissage, résultats répétables.</p><p><b>Reproductible</b>Chaque agent a son propre générateur aléatoire. Mêmes réglages et même graine : même résultat.</p></div>`},

{name:'Graines',x:-.3,html:`<h2>Un seul essai peut être un coup de chance</h2><p>Une graine (<i>seed</i>) fixe le hasard, donc un essai peut être répété à l’identique. On entraîne plusieurs agents avec des graines différentes et on les compare.</p><div class="g"></div><p>Avec les mêmes réglages, les cinq agents de départ ont jusqu’à <b>55 points</b> d’écart. C’est pourquoi on donne des moyennes.</p><ul><li><b>Graines 0 à 4 :</b> choisir les réglages.</li><li><b>Graines 100 à 109 :</b> mesurer le score final.</li></ul>`,
 init(r){const b=D.baseline;$(r,'.g').innerHTML=svg(560,265,axis(5,225)+b.map((v,i)=>{const y=30+i*36;return tx(0,y+6,'Graine '+i,'q')+`<circle cx="${sx(v)}" cy="${y}" r="10" fill="#2b2350"/>`+tx(sx(v)+(v>-135?-18:18),y+6,f1(v),'b',v>-135?'end':'start')}).join('')+tx(-8,216,'Moyenne','b')+`<rect x="${sx(avg(b))-3}" y="197" width="7" height="26" fill="#d92f40"/>`+tx(sx(avg(b))+16,216,f1(avg(b)),'b'))}},

{name:'Réglages',x:-.1,html:`<h2>On change un seul réglage à la fois</h2><div class="row pick"></div><div class="g"></div><p class="big" style="font-size:22px"></p><p>Les traits fins montrent l’écart entre 5 graines. Beaucoup de différences sont plus petites que cet écart : ce sont donc les meilleures moyennes, pas des gagnants prouvés.</p>`,
 init(r){const P=[['gamma','γ futur','Avec un γ faible, un drapeau à plus de 100 pas ne compte presque pas.'],['alpha_min','α apprentissage','Trop faible, il apprend trop lentement. Trop fort, c’est instable.'],['eps_min','ε exploration','Pas de différence claire entre les valeurs testées.'],['decay','Décroissance','La plupart des différences sont dans le bruit.']];
  pick($(r,'.pick'),P.map(p=>p[1]),i=>{const R=D.settings[P[i][0]],m=Math.max(...R.map(a=>a[1]));$(r,'.g').innerHTML=svg(560,R.length*44+35,axis(0,R.length*44)+R.map(([v,s,d],k)=>{const y=k*44+8,on=s===m;return tx(56,y+20,neg(v),on?'b':'','end')+`<rect x="70" y="${y}" width="${sx(s)-70}" height="28" fill="${on?'#d92f40':'#b9b2d3'}"/><path d="M${sx(Math.max(-200,s-d))} ${y+14}H${sx(s+d)}" stroke="#2b2350" stroke-width="2"/>`+tx(560,y+20,f1(s),on?'b':'','end')}).join(''));$(r,'.big').textContent=P[i][2]})}},

{name:'Bins',x:.1,html:`<h2>La meilleure grille dépend du temps d’entraînement</h2><p class="note">Notre contribution originale. Score moyen, 5 graines. Un bin est un intervalle de la grille.</p><div class="g"></div><ul><li><b>Pas assez de bins :</b> des situations différentes se ressemblent. Avec 8 bins, le drapeau n’est jamais atteint.</li><li><b>Trop de bins :</b> chaque case reçoit trop peu de visites.</li><li><b>Plus d’entraînement</b> fait passer la meilleure grille de 20 à 30 bins.</li></ul>`,
 init(r){const X=n=>45+(n-8)*9.2,Y=v=>225-(v+200)*2.6,s=(e,c)=>{const R=D.bins.filter(b=>b[1]===e),m=Math.max(...R.map(b=>b[2]));return line(R.map(b=>[X(b[0]),Y(b[2])]),c)+R.map(b=>`<circle cx="${X(b[0])}" cy="${Y(b[2])}" r="${b[2]===m?10:6}" fill="${c}"/>`+(b[2]===m?tx(X(b[0])+(e>9e3?0:-14),Y(b[2])-(e>9e3?18:10),`${b[0]} bins : ${f1(b[2])}`,'b',e>9e3?'middle':'end'):'')).join('')};
  $(r,'.g').innerHTML=svg(620,275,[-200,-170,-140].map(v=>`<path d="M45 ${Y(v)}H560" stroke="#dcd8e8" stroke-width="2"/>`+tx(38,Y(v)+5,neg(v),'q','end')).join('')+s(5000,'#7b719f')+s(15000,'#d92f40')+[8,20,30,40,60].map(n=>tx(X(n),252,n,'q','middle')).join('')+tx(300,274,'bins par dimension','q','middle')+tx(415,60,'15 000 épisodes','b').replace('<text','<text style="fill:#d92f40"')+tx(380,192,'5 000 épisodes','b').replace('<text','<text style="fill:#7b719f"'))}},

{name:'Figures',x:.3,html:`<h2>D’abord il atteint le drapeau, puis il va plus vite</h2><p>Score moyen de 10 agents pendant l’entraînement.</p><div class="g"></div><ul><li><b>Plat au début :</b> aucun agent ne sait que le drapeau existe.</li><li><b>Puis ça monte :</b> une fois le drapeau trouvé, la bonne nouvelle se propage en arrière dans la table.</li><li><b>Nos réglages</b> apprennent plus lentement, puis vont plus loin.</li></ul>`,
 init(r){const X=e=>50+e*3.4,Y=v=>235-(v+200)*2.4,m=a=>a.map((v,i)=>[X(i+.5),Y(v)]);$(r,'.g').innerHTML=svg(620,280,[-200,-170,-140,-110].map(v=>`<path d="M50 ${Y(v)}H560" stroke="${v==-110?'#d92f40':'#dcd8e8'}" stroke-width="2" ${v==-110?'stroke-dasharray="6 5"':''}/>`+tx(43,Y(v)+5,neg(v),'q','end')).join('')+tx(55,Y(-110)-8,'seuil « résolu »','q')+line(m(D.curvePaper),'#7b719f')+line(m(D.curveFinal),'#d92f40')+tx(70,Y(-152),'Réglages proches de l’article','b').replace('<text','<text style="fill:#7b719f"')+tx(330,Y(-136),'Nos réglages','b').replace('<text','<text style="fill:#d92f40"')+[0,5000,10000,15000].map(e=>tx(X(e/100),258,int(e),'q','middle')).join('')+tx(305,278,'épisode','q','middle'))}},

{name:'Résultats finaux',short:'Final',x:.5,kind:'path',html:`<h2>Il atteint presque toujours le drapeau</h2><div class="nums"><div><b>98,9 %</b><span>drapeau atteint</span></div><div><b>−139,2</b><span>score moyen, ± 9,4</span></div></div><div class="g"></div><p>Ce sont 10 nouveaux agents, avec des graines qui n’ont pas servi à choisir les réglages. Le seuil « résolu » à −110 n’est <b>pas atteint</b>.</p><p>La ligne sombre est une partie qui traverse la mémoire de l’agent, de la vallée au drapeau, en <b data-steps></b> pas.</p><p class="note">* Réglages proches de ceux de l’article, pas son résultat publié.</p>`,
 init(r,c){$(r,'[data-steps]').textContent=c.steps;$(r,'.g').innerHTML=svg(560,150,axis(0,118)+[['Hasard',-200,'#7b719f'],['Article*',avg(D.paper),'#7b719f'],['Nous',avg(D.final),'#d92f40']].map(([n,v,c],i)=>{const y=6+i*38;return tx(-22,y+20,n,'b')+`<rect x="70" y="${y}" width="${Math.max(3,sx(v)-70)}" height="28" fill="${c}"/>`+tx(sx(v)+8,y+20,f1(v),'b')}).join(''),-28)}},

{name:'Discussion et conclusion',short:'Fin',kind:'end',html:`<h2>Ce que la voiture nous a appris</h2><h3>Discussion</h3><ul><li><b>Pourquoi pas −108 ?</b> L’article ne dit pas comment il calcule son score, ni combien de parties il joue.</li><li><b>Comparaison à nuancer :</b> nos agents ont joué 15 000 parties, contre 5 000 pour la version proche de l’article.</li><li><b>Limites :</b> réglages testés un par un, avec 5 graines, et une formule de décroissance supposée.</li></ul><h3>Conclusion</h3><ul><li>Une simple table suffit pour apprendre à se balancer.</li><li>La meilleure grille dépend du temps d’entraînement.</li><li>Un seul essai ne suffit pas pour conclure.</li></ul><p><b>Prochaine étape :</b> des grilles superposées (tile coding) pour essayer de dépasser −110.</p><p class="big">Merci. Des questions ?</p>`}
];
// French typography: no line break before : ; ? ! % »
STOPS.forEach(s=>s.html=s.html.replace(/ ([:;?!%»])/g,'\u00a0$1').replace(/« /g,'«\u00a0'));
let phase=0;STOPS.forEach(s=>{if(s.x!==undefined||s.kind==='memory'||s.kind==='path')s.num=++phase});
