// Dados e regras da loja: iguais nas quatro versões. Cada página define só T (os modelos de tela).
const APS=[
{id:1,n:'iPhone 15',m:'128 GB',p:4299,e:'novo',q:4,i:'4821',c:[['Azul','#a9bccb'],['Preto','#3a3b3e'],['Rosa','#e8c9cb']]},
{id:2,n:'Galaxy S24',m:'256 GB',p:3899,e:'novo',q:2,i:'7730',c:[['Violeta','#6f6680'],['Cinza','#a3a4a6'],['Amarelo','#e9d9a4']]},
{id:3,n:'Galaxy A55',m:'128 GB',p:1799,e:'novo',q:9,i:'1094',c:[['Azul-marinho','#2b3648'],['Lilás','#cdbfe0']]},
{id:4,n:'Moto G84',m:'256 GB',p:1399,e:'novo',q:6,i:'5562',c:[['Magenta','#a3214f'],['Grafite','#44474c']]},
{id:5,n:'Redmi Note 13',m:'128 GB',p:1099,e:'novo',q:1,i:'3308',c:[['Verde-água','#a7d3cb'],['Preto','#2d2f33']]},
{id:6,n:'iPhone 13',m:'128 GB',p:2499,e:'seminovo',q:3,i:'9017',c:[['Meia-noite','#262c36'],['Estelar','#e9e4da']]},
{id:7,n:'iPhone 12',m:'64 GB',p:1749,e:'seminovo',q:1,i:'6643',c:[['Verde','#c9dcc3'],['Branco','#ececec']]},
{id:8,n:'Galaxy S22',m:'128 GB',p:1599,e:'seminovo',q:0,i:'2275',c:[['Branco','#e7e6e3'],['Verde','#39443f']]}];
const ETAPAS=['Recebido','Em conserto','Pronto'];
const S={v:'hoje',busca:'',buscaE:'',sel:1,cor:0,carr:[],usado:0,parc:1,filtro:'todos',estoque:'carregando',recibo:null,vendido:8447,meta:15000,
 horas:[[9,1099],[10,0],[11,2499],[12,0],[13,1399],[14,3450],[15,0]],
 vendas:[['14:12','Galaxy A55 e iPhone 12','Lia',3450],['13:05','Moto G84','Davi',1399],['11:40','iPhone 13','Lia',2499],['09:22','Redmi Note 13','Davi',1099]],
 os:[{id:214,n:'Rute',a:'iPhone 11',d:'Tela quebrada',s:0,t:'há 20 min'},{id:213,n:'Caio',a:'Galaxy A32',d:'Não carrega',s:0,t:'há 2 h'},{id:211,n:'Nádia',a:'Moto G60',d:'Troca de bateria',s:1,t:'desde ontem'},{id:208,n:'Otto',a:'iPhone XR',d:'Alto-falante sem som',s:1,t:'há 3 dias'},{id:206,n:'Bia',a:'Galaxy S21',d:'Troca de tela',s:2,t:'avisar cliente'}]};
const brl=v=>'R$ '+Math.round(v).toLocaleString('pt-BR'),ap=id=>APS.find(a=>a.id==id),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const sub=()=>S.carr.reduce((s,c)=>s+ap(c.id).p,0),total=()=>Math.max(0,sub()-S.usado),norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const acha=()=>APS.filter(a=>norm(a.n+a.m).includes(norm(S.busca))),achaE=()=>APS.filter(a=>(S.filtro==='todos'||(S.filtro==='baixo'?a.q<2:a.e===S.filtro))&&norm(a.n+a.i).includes(norm(S.buscaE)));
const fone=(cor,cls='')=>`<svg class="fone ${cls}" viewBox="0 0 120 240" aria-hidden="true"><rect x="3" y="3" width="114" height="234" rx="24" fill="${cor}" stroke="rgb(0 0 0/.28)" stroke-width="2"/><path d="M27 6h30L20 234h-1A16 16 0 0 1 6 218V27A21 21 0 0 1 27 6z" fill="#fff" opacity=".14"/><rect x="14" y="16" width="30" height="64" rx="15" fill="rgb(0 0 0/.22)"/><circle cx="29" cy="32" r="10" fill="#15161a"/><circle cx="29" cy="62" r="10" fill="#15161a"/><circle cx="26" cy="29" r="2.500" fill="#7f8aa0"/><circle cx="26" cy="59" r="2.500" fill="#7f8aa0"/></svg>`;
const Q=(s,r=document)=>r.querySelector(s),QA=(s,r=document)=>[...r.querySelectorAll(s)];
function R(...ns){for(const n of ns)for(const el of QA(`[data-r="${n}"]`)){const k=el.contains(document.activeElement)&&document.activeElement.dataset.k;el.innerHTML=T[n](S);if(k)Q(`[data-k="${k}"]`,el)?.focus()}}
function aviso(txt,fn){const c=Q('#avisos'),d=document.createElement('div');d.className='aviso';const s=document.createElement('span');s.textContent=txt;d.append(s);let t;const sai=()=>{clearTimeout(t);d.classList.add('sai');setTimeout(()=>d.remove(),320)};
 if(fn){const b=document.createElement('button');b.textContent='Desfazer';b.onclick=()=>{fn();sai()};d.append(b)}const conta=()=>{clearTimeout(t);t=setTimeout(sai,5000)};d.onmouseenter=d.onfocusin=()=>clearTimeout(t);d.onmouseleave=d.onfocusout=conta;while(c.children.length>1)c.firstChild.remove();c.append(d);conta()}
const A={
 ir(v){S.v=v;QA('[data-v]').forEach(e=>e.hidden=e.dataset.v!==v);QA('[data-a="ir"]').forEach(e=>e.dataset.x===v?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current'));scrollTo(0,0);if(v==='estoque'&&S.estoque==='carregando')A.recarregar()},
 recarregar(){S.estoque='carregando';R('estoque');setTimeout(()=>{S.estoque='ok';R('estoque')},1500)},falha(){S.estoque='erro';R('estoque')},
 sel(id){S.sel=+id;S.cor=0;S.recibo=null;R('lista','palco')},vender(id){A.sel(id);A.ir('venda')},cor(i){S.cor=+i;R('palco')},
 add(){const a=ap(S.sel);if(S.carr.filter(c=>c.id===a.id).length>=a.q)return aviso(a.q?`Só há ${a.q} no estoque`:'Sem unidade no estoque');S.recibo=null;S.carr.push({id:a.id,cor:S.cor});R('carr','resumo')},
 tira(i){const c=S.carr.splice(+i,1)[0];R('carr','resumo');aviso(ap(c.id).n+' saiu do carrinho',()=>{S.carr.splice(+i,0,c);R('carr','resumo')})},
 finalizar(){if(!S.carr.length)return aviso('Coloque um aparelho no carrinho');const v=total(),n=S.carr.map(c=>ap(c.id).n);S.carr.forEach(c=>ap(c.id).q--);S.vendido+=v;S.horas.at(-1)[1]+=v;S.vendas.unshift(['15:03',n.join(' e '),'Lia',v]);S.recibo={v,p:S.parc,n:n.length};S.carr=[];S.usado=0;S.parc=1;QA('[data-i="usado"]').forEach(e=>e.value='');QA('[data-i="parc"]').forEach(e=>e.value=1);R('carr','resumo','hoje','lista','palco','estoque')},
 filtro(f){S.filtro=f;R('estoque')},limpar(){S.filtro='todos';S.buscaE='';S.busca='';QA('[data-i^="busca"]').forEach(e=>e.value='');R('estoque','lista')},
 avanca(id){const o=S.os.find(o=>o.id==id);o.s++;R('os','hoje');aviso(`Ordem ${o.id}: ${ETAPAS[o.s].toLowerCase()}`,()=>{o.s--;A._f=T.antes?.('avanca');R('os','hoje');T.apos?.('avanca',id,A._f)})},
 abrir(){const d=Q('#nova');d.showModal?d.showModal():d.open=true},fechar(){Q('#nova').close()}};
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a,x=b.dataset.x,f=T.antes?.(a,x,b);A[a](x);T.apos?.(a,x,f,b)});
addEventListener('input',e=>{const i=e.target.dataset?.i;if(!i)return;if(i==='usado'){const n=Math.min(9999,+e.target.value.replace(/\D/g,'')||0);S.usado=n;e.target.value=n?n.toLocaleString('pt-BR'):'';R('resumo')}else if(i==='parc'){S.parc=+e.target.value;R('resumo')}else{S[i]=e.target.value;R(i==='busca'?'lista':'estoque')}T.apos?.('input',i,null,e.target)});
addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();if(S.v!=='estoque')A.ir('venda');Q(S.v==='estoque'?'[data-i="buscaE"]':'[data-i="busca"]').focus()}});
const REG={nome:v=>v.trim()?'':'Digite o nome do cliente',tel:v=>v.replace(/\D/g,'').length>=10?'':'Inclua o DDD e o número',apar:v=>v.trim()?'':'Digite o modelo do aparelho',def:v=>v.trim()?'':'Conte o que está acontecendo'};
function inicia(){const f=Q('#nova form');const ve=k=>{const el=f.elements[k],m=REG[k](el.value),n=Q(`[data-e="${k}"]`);n.textContent=m;n.id='e-'+k;el.setAttribute('aria-describedby','e-'+k);el.ariaInvalid=!!m;return !m};
 for(const k in REG){f.elements[k].addEventListener('blur',()=>f.elements[k].value&&ve(k));f.elements[k].addEventListener('input',()=>f.elements[k].ariaInvalid==='true'&&ve(k))}
 f.elements.tel.addEventListener('input',e=>{const el=e.target;if(el.selectionStart<el.value.length)return;let d=el.value.replace(/\D/g,'').slice(0,11);el.value=d.length<3?d:`(${d.slice(0,2)}) `+(d.length<7?d.slice(2):d.slice(2,d.length>10?7:6)+'-'+d.slice(d.length>10?7:6))});
 f.onsubmit=e=>{e.preventDefault();const r=Object.keys(REG).filter(k=>!ve(k));if(r[0])return f.elements[r[0]].focus();const id=Math.max(...S.os.map(o=>o.id))+1;S.os.unshift({id,n:f.elements.nome.value,a:f.elements.apar.value,d:f.elements.def.value,s:0,t:'agora'});f.reset();A.fechar();R('os','hoje');T.apos?.('nova',id);aviso(`Ordem ${id} criada`)};
 R('hoje','lista','palco','carr','resumo','os','estoque');const h=location.hash.slice(1);A.ir(['hoje','venda','estoque','os'].includes(h)?h:'hoje')}
const CAMPOS=[['nome','Nome','name','text'],['tel','Telefone com DDD','tel-national','tel'],['apar','Aparelho','off','text']];
