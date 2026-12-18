function msg(){var v=function(i){return $(i).value.trim()};return 'Hola, soy '+(v('f-nom')||'(nombre)')+'.\n'+$('f-tipo').value+(v('f-eq')?': '+v('f-eq'):'')+'.\n'+(v('f-txt')?v('f-txt')+'\n':'')+'Mi teléfono: '+(v('f-tel')||'(teléfono)')+'.'}
$('fm').addEventListener('submit',function(e){e.preventDefault();if(!$('f-nom').value.trim()||!$('f-tel').value.trim()){$('msg').style.color='var(--er)';$('msg').textContent='Escribe tu nombre y un teléfono para poder responderte.';return}
  var m=msg();$('outt').textContent=m;$('out').className='out on';$('msg').textContent='';
  var n=String(NEGOCIO.whatsapp||'').replace(/\D/g,'');var wa=$('wa');if(n){wa.href='https://wa.me/'+n+'?text='+encodeURIComponent(m);wa.style.display=''}else wa.style.display='none'});
$('cp').addEventListener('click',function(){var m=$('outt').textContent,ok=function(){$('msg').style.color='var(--ok)';$('msg').textContent='Mensaje copiado. Pégalo en WhatsApp o en un correo.'};
  var fb=function(){var r=document.createRange();r.selectNodeContents($('outt'));var s=getSelection();s.removeAllRanges();s.addRange(r);$('msg').style.color='var(--mu)';$('msg').textContent='Selecciónalo y cópialo (Ctrl+C).'};
  try{navigator.clipboard.writeText(m).then(ok,fb)}catch(e){fb()}});
var ASU={movil:'Reparar un móvil',tablet:'Reparar una tablet',ordenador:'Reparar un ordenador',consola:'Reparar una consola',tienda:'Comprar material informático',pedido:'Comprar material informático',demo:'Quiero una demostración del TPV',precio:'Información y precio del TPV'};
(function(){var h=(location.hash||'').slice(1),s=ASU[h],o=$('f-tipo');
 if(s)for(var i=0;i<o.options.length;i++)if(o.options[i].text===s)o.selectedIndex=i;
 var ped=leer('hc_order',null);if(h==='pedido'&&ped&&!$('f-txt').value)$('f-txt').value=ped})();
$('info').innerHTML=[['Teléfono',NEGOCIO.telefono],['Correo',NEGOCIO.correo],['Dirección',NEGOCIO.direccion],['Horario',NEGOCIO.horario]].map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd></div>'}).join('');
