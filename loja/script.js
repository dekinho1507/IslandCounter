// Para acrescentar uma peça, junta uma linha à lista P: ['Nome', preço, 'imagens/foto.jpg']
const P=[['Blusa',13.5,'imagens/blusa.jpg'],['Casaco',15,'imagens/casaco.jpg'],['Calça / Calções',13,'imagens/calcas.jpg'],['Acessórios selecionados',12,'imagens/acessorios.jpg']];
const K=[['Sem kit',0],['Membros + Elite',30],['Membros + Elite + Liderança',45],['Membros + Elite + Gerentes + Liderança',60],['Membros + Recrutadores + Elite + Gerentes + Liderança',75]];
const $=i=>document.getElementById(i),eur=v=>v.toLocaleString('pt-PT',{style:'currency',currency:'EUR'});
$('pecas').innerHTML=P.map((p,i)=>`<div class="row"><img class="foto" src="${p[2]}" alt="" onerror="this.remove()"><label for="p${i}">${p[0]}</label><span class="price">${eur(p[1])}</span><span class="qt"><button type="button" data-d="-1" aria-label="Tirar ${p[0]}">−</button><input type="number" id="p${i}" min="0" max="99" value="0" inputmode="numeric"><button type="button" data-d="1" aria-label="Juntar ${p[0]}">+</button></span></div>`).join('');
$('pecas').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;const n=b.parentNode.querySelector('input');n.value=Math.min(99,Math.max(0,(+n.value||0)+ +b.dataset.d));up()};
$('kits').innerHTML=K.map((k,i)=>`<div class="row"><input type="radio" name="kit" id="k${i}" value="${i}" ${i?'':'checked'}><label for="k${i}">${k[0]}</label>${k[1]?`<span class="price">${eur(k[1])}</span>`:''}</div>`).join('');
function up(){let t=0,l=[];P.forEach((p,i)=>{const n=Math.max(0,Math.floor(+$('p'+i).value||0));if(n){t+=n*p[1];l.push(`${n}x ${p[0]} (${eur(n*p[1])})`)}});
const k=K[document.querySelector('[name=kit]:checked').value];if(k[1]){t+=k[1];l.push(`Kit FAC: ${k[0]} (${eur(k[1])})`)}
if($('total').textContent!=='Total: '+eur(t)){$('total').textContent='Total: '+eur(t);$('total').classList.remove('bump');void $('total').offsetWidth;$('total').classList.add('bump')}$('ok').textContent='';
const u=$('nome').value.trim(),o=$('notas').value.trim(),id=$('did').value.trim();
$('txt').value=[u&&'Cliente: '+u,/^\d{17,20}$/.test(id)&&'ID Discord: '+id+' (<@'+id+'>)',l.length?l.join('\n')+'\nTotal: '+eur(t):'Pedido de orçamento',o&&'Detalhes: '+o].filter(Boolean).join('\n')}
document.addEventListener('input',up);up();
// Cola aqui o URL do webhook do canal de encomendas (vazio = o cliente copia o texto)
const WEBHOOK='https://bitter-rain-5198.islandcounter.workers.dev/';
// Anti-spam: um envio por visita e confirmação se houve outro há menos de 24 horas
const CHAVE='ultimaEncomenda';let confirmado=false,feito=false;
const recente=()=>{try{return Date.now()-Number(localStorage.getItem(CHAVE))<864e5}catch(e){return false}};
const bloquear=()=>{feito=true;$('copy').disabled=true;$('copy').textContent='Encomenda submetida';try{localStorage.setItem(CHAVE,Date.now())}catch(e){}};
const mostrar=t=>{$('num').textContent=t.split('\n')[0];$('resumo').value=t;$('aviso').textContent='';const c=$('caixa');c.showModal?c.showModal():c.setAttribute('open','')};
$('copiar').onclick=async()=>{try{await navigator.clipboard.writeText($('resumo').value);$('aviso').textContent='Copiado!'}catch(e){$('resumo').select();$('aviso').textContent='Texto selecionado: copia-o manualmente.'}};
$('fechar').onclick=()=>{const c=$('caixa');c.close?c.close():c.removeAttribute('open')};
$('sim').onclick=()=>{confirmado=true;$('conf').hidden=true;$('copy').click()};
$('nao').onclick=()=>{$('conf').hidden=true};
$('copy').onclick=async()=>{const m=x=>$('ok').textContent=x;if(feito||$('copy').disabled)return;
if(!$('nome').value.trim())return m('Escreve o teu nome do Discord.'),$('nome').focus();
if($('txt').value.includes('Pedido de orçamento')&&!$('notas').value.trim())return m('Escolhe uma peça ou descreve o que queres.');
const num=$('did').value.trim();
if(num&&!/^\d{17,20}$/.test(num))return m('O ID do Discord só tem números (17 a 20). Corrige ou deixa vazio.'),$('did').focus();
if(!confirmado&&recente()){$('conf').hidden=false;return}
$('copy').disabled=true;
const texto='Encomenda #'+Date.now().toString(36).toUpperCase()+'\n'+$('txt').value;
if(WEBHOOK){m('A enviar…');
try{const r=await fetch(WEBHOOK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({content:texto,allowed_mentions:{parse:[]}})});if(!r.ok)throw 0;m('Enviada! Abre um ticket para tratar do pagamento.');bloquear();mostrar(texto);return}catch(e){}}
try{await navigator.clipboard.writeText(texto);m('Copiada. Agora abre um ticket e cola-a lá.')}catch(e){$('txt').value=texto;$('txt').select();m('Texto selecionado: copia-o e cola-o no ticket.')}
bloquear();mostrar(texto)};
if('IntersectionObserver'in window){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}));document.querySelectorAll('main h2,.row').forEach(e=>{e.classList.add('rv');o.observe(e)})}
const L=[...document.querySelectorAll('nav a')];
function spy(){let c=L[0];L.forEach(a=>{if($(a.hash.slice(1)).getBoundingClientRect().top<160)c=a});if(innerHeight+scrollY>=document.body.scrollHeight-4)c=L[L.length-1];L.forEach(a=>a.classList.toggle('on',a===c))}
addEventListener('scroll',spy,{passive:true});spy();
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const d=document.createElement('div');d.id='intro';d.setAttribute('aria-hidden','true');let h='<b>Veste a tua fac</b><u></u>';
for(let i=0;i<90;i++){const a=Math.random()*6.283,r=120+Math.random()*520;h+=`<i style="--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r}px;background:${['#ff9f1c','#ffd23f','#3d8bff','#22d3ee','#fff'][i%5]}"></i>`}
d.innerHTML=h;document.body.appendChild(d);const fim=()=>{d.classList.add('out');setTimeout(()=>d.remove(),500)};d.onclick=fim;setTimeout(fim,1750)}
