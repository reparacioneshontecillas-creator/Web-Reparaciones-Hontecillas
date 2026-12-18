var cat='Ordenadores',sub='Portátiles',cart=leer('hc_cart',{}),CLS=Object.keys(CAT);
function eurp(n){return n?eur(n):'Consultar'}
function tienda(){var cs=CAT[cat],ss=Object.keys(cs);if(!cs[sub])sub=ss[0];
 $('cats').innerHTML=CLS.map(function(n){return '<button type="button" role="tab" aria-selected="'+(n===cat)+'" data-c="'+esc(n)+'">'+esc(n)+'</button>'}).join('');
 $('chips').innerHTML=ss.map(function(n){return '<button type="button" aria-pressed="'+(n===sub)+'" data-s="'+esc(n)+'">'+esc(n)+'</button>'}).join('');
 $('pg').innerHTML=cs[sub].map(function(p,i){var im=p[4]?'<img src="'+esc(p[4])+'" alt="'+esc(p[1])+'">':ART[p[0]];
  return '<article class="pc"><div class="im">'+im+'</div><div class="bd"><h3>'+esc(p[1])+'</h3><p>'+esc(p[2])+'</p><div class="pr"><b>'+eurp(p[3])+'</b><button type="button" class="btn p" data-i="'+i+'">'+(p[3]?'Comprar':'Consultar')+'</button></div></div></article>'}).join('')}
function pedido(){guardar('hc_cart',cart);badge();var k=Object.keys(cart),t=0,n=0;$('ord').className='ord'+(k.length?' on':'');$('bolsa').className='btn p bolsa'+(k.length?' on':'');
 $('ol').innerHTML=k.map(function(x){var c=cart[x];t+=c.p*c.q;n+=c.q;return '<div class="ol"><span>'+esc(x)+'</span><span class="q"><button type="button" data-m="-" data-n="'+esc(x)+'" aria-label="Quitar uno">−</button><b>'+c.q+'</b><button type="button" data-m="+" data-n="'+esc(x)+'" aria-label="Añadir uno">+</button></span><span class="x">'+(c.p?eur(c.p*c.q):'Consultar')+'</span></div>'}).join('');
 $('ot').textContent=eur(t);$('bolsa').textContent='Ver pedido ('+n+') · '+eur(t)}
$('cats').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cat=b.dataset.c;sub='';tienda()});
$('chips').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;sub=b.dataset.s;tienda()});
$('pg').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var p=CAT[cat][sub][+b.dataset.i];cart[p[1]]=cart[p[1]]||{p:p[3],q:0};cart[p[1]].q++;pedido()});
$('ol').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var c=cart[b.dataset.n];if(!c)return;c.q+=b.dataset.m==='+'?1:-1;if(c.q<1)delete cart[b.dataset.n];pedido()});
$('ord-go').addEventListener('click',function(){var k=Object.keys(cart),t=0;
 var txt='Quiero reservar este pedido para recoger en tienda:\n'+k.map(function(x){t+=cart[x].p*cart[x].q;return '- '+cart[x].q+' × '+x+(cart[x].p?' ('+eur(cart[x].p*cart[x].q)+')':' (consultar precio)')}).join('\n')+'\nTotal aproximado: '+eur(t);
 guardar('hc_order',txt)});
var SLC={ordenadores:'Ordenadores',impresoras:'Impresoras',componentes:'Componentes',perifericos:'Periféricos',moviles:'Móviles y tablets',redes:'Redes'};
if(SLC[(location.hash||'').slice(1)]){cat=SLC[location.hash.slice(1)];sub=''}
tienda();pedido();
