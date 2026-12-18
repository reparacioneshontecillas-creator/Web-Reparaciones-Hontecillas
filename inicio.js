var ICO=function(k){return '<svg viewBox="0 0 32 32" aria-hidden="true">'+IC[k]+'</svg>'};
var SL={'Móviles':'moviles','Tablets':'tablets','Ordenadores':'ordenadores','Consolas':'consolas'};
$('pick').innerHTML=Object.keys(DISP).map(function(n){return '<a href="reparaciones.html#'+SL[n]+'">'+ICO(DISP[n].ic)+'<span>'+esc(n)+'<small>'+DISP[n].l.length+' averías habituales</small></span></a>'}).join('');
$('pasos').innerHTML=PASOS.map(function(p){return '<li><b>'+esc(p[0])+'</b><span>'+esc(p[1])+'</span></li>'}).join('');
