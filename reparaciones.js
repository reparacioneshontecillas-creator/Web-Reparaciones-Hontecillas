var CHK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
var SL={moviles:'Móviles',tablets:'Tablets',ordenadores:'Ordenadores',consolas:'Consolas'};
var dsel=SL[(location.hash||'').slice(1)]||'Móviles';
var ASU={'Móviles':'movil','Tablets':'tablet','Ordenadores':'ordenador','Consolas':'consola'};
function pinta(){var d=DISP[dsel];
 $('tabs').innerHTML=Object.keys(DISP).map(function(n){return '<button type="button" role="tab" aria-selected="'+(n===dsel)+'" data-d="'+esc(n)+'">'+esc(n)+'</button>'}).join('');
 $('panel').innerHTML=d.l.map(function(r){return '<li>'+CHK+'<div><b>'+esc(r[0])+'</b><span>'+esc(r[1])+'</span></div></li>'}).join('');
 $('sideT').textContent='Presupuesto para '+dsel.toLowerCase();$('sideA').href='contacto.html#'+ASU[dsel]}
$('tabs').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;dsel=b.dataset.d;pinta()});
addEventListener('hashchange',function(){var n=SL[location.hash.slice(1)];if(n){dsel=n;pinta()}});
$('pasos').innerHTML=PASOS.map(function(p){return '<li><b>'+esc(p[0])+'</b><span>'+esc(p[1])+'</span></li>'}).join('');
$('faq').innerHTML=FAQ.map(function(f){return '<details><summary>'+esc(f[0])+'</summary><p>'+esc(f[1])+'</p></details>'}).join('');
pinta();
