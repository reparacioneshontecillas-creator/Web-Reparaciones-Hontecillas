var tk=[];
$('prods').innerHTML=PRODS.map(function(p,i){return '<button type="button" class="p" data-i="'+i+'">'+esc(p[0])+'<strong>'+eur(p[1])+'</strong></button>'}).join('');
function drawTk(){var l=$('tkl');if(!tk.length){l.innerHTML='<p class="empty">Ticket vacío.</p>';$('tkt').textContent=eur(0);return}
  var t=0;l.innerHTML=tk.map(function(x){t+=x[1]*x[2];return '<div class="l"><span>'+x[2]+'× '+esc(x[0])+'</span><span>'+eur(x[1]*x[2])+'</span></div>'}).join('');$('tkt').textContent=eur(t)}
drawTk();
$('prods').addEventListener('click',function(e){var b=e.target.closest('.p');if(!b)return;var p=PRODS[+b.dataset.i],f=tk.filter(function(x){return x[0]===p[0]})[0];if(f)f[2]++;else tk.push([p[0],p[1],1]);drawTk()});
$('tkb').addEventListener('click',function(){if(!tk.length)return;$('tkl').innerHTML='<p class="empty">Cobrado. Ticket emitido (ejemplo).</p>';tk=[];setTimeout(drawTk,1800)});

