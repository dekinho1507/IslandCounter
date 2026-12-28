// Para acrescentar uma peça, junta uma linha à lista P: ['Nome', preço, 'imagens/foto.jpg']
const P=[['Blusa',13.5,'imagens/blusa.jpg'],['Casaco',15,'imagens/casaco.jpg'],['Calça / Calções',13,'imagens/calcas.jpg'],['Acessórios selecionados',12,'imagens/acessorios.jpg']];
const K=[['Sem kit',0],['Membros + Elite',30],['Membros + Elite + Liderança',45],['Membros + Elite + Gerentes + Liderança',60],['Membros + Recrutadores + Elite + Gerentes + Liderança',75]];
const $=i=>document.getElementById(i),eur=v=>v.toLocaleString('pt-PT',{style:'currency',currency:'EUR'});
$('pecas').innerHTML=P.map((p,i)=>`<div class="row"><img class="foto" src="${p[2]}" alt="" onerror="this.remove()"><label for="p${i}">${p[0]}</label><span class="price">${eur(p[1])}</span><span class="qt"><button type="button" data-d="-1" aria-label="Tirar ${p[0]}">−</button><input type="number" id="p${i}" min="0" max="99" value="0" inputmode="numeric"><button type="button" data-d="1" aria-label="Juntar ${p[0]}">+</button></span></div>`).join('');
$('pecas').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;const n=b.parentNode.querySelector('input');n.value=Math.min(99,Math.max(0,(+n.value||0)+ +b.dataset.d));up()};
$('kits').innerHTML=K.map((k,i)=>`<div class="row"><input type="radio" name="kit" id="k${i}" value="${i}" ${i?'':'checked'}><label for="k${i}">${k[0]}</label>${k[1]?`<span class="price">${eur(k[1])}</span>`:''}</div>`).join('');
function up(){let t=0,l=[];P.forEach((p,i)=>{const n=Math.max(0,Math.floor(+$('p'+i).value||0));if(n){t+=n*p[1];l.push(`${n}x ${p[0]} (${eur(n*p[1])})`)}});
const k=K[document.querySelector('[name=kit]:checked').value];if(k[1]){t+=k[1];l.push(`Kit FAC: ${k[0]} (${eur(k[1])})`)}
$('total').textContent='Total: '+eur(t);$('total').classList.remove('bump');void $('total').offsetWidth;$('total').classList.add('bump');$('ok').textContent='';
$('txt').value=l.length?`Olá! Quero encomendar:\n${l.join('\n')}\nTotal: ${eur(t)}`:'Olá! Quero pedir um orçamento para: '}
document.addEventListener('input',up);up();
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('txt').value);$('ok').textContent='Copiada. Agora cola-a no ticket.'}catch(e){$('txt').select();$('ok').textContent='Texto selecionado: copia-o manualmente.'}};
if('IntersectionObserver'in window){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}));document.querySelectorAll('main h2,.row').forEach(e=>{e.classList.add('rv');o.observe(e)})}
const L=[...document.querySelectorAll('nav a')];
function spy(){let c=L[0];L.forEach(a=>{if($(a.hash.slice(1)).getBoundingClientRect().top<160)c=a});if(innerHeight+scrollY>=document.body.scrollHeight-4)c=L[L.length-1];L.forEach(a=>a.classList.toggle('on',a===c))}
addEventListener('scroll',spy,{passive:true});spy();
