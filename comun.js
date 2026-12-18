/* Funciones comunes a todas las páginas */
var $=function(i){return document.getElementById(i)},esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var eur=function(n){return n.toLocaleString('es-ES',{style:'currency',currency:'EUR'})};
var MEM={};
function leer(k,def){try{var v=localStorage.getItem(k);return v?JSON.parse(v):def}catch(e){return MEM[k]!==undefined?MEM[k]:def}}
function guardar(k,v){MEM[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function borrar(k){delete MEM[k];try{localStorage.removeItem(k)}catch(e){}}
function cartN(){var c=leer('hc_cart',{}),n=0,t=0;for(var k in c){n+=c[k].q;t+=c[k].p*c[k].q}return{n:n,t:t}}
function badge(){var s=cartN(),a=$('navped');if(!a)return;a.className=s.n?'on':'';a.textContent='Pedido ('+s.n+')'}
Array.prototype.forEach.call(document.getElementsByClassName('v-tel'),function(e){e.textContent=NEGOCIO.telefono});
if($('pie'))$('pie').textContent='© '+new Date().getFullYear()+' '+NEGOCIO.nombre+' · '+NEGOCIO.nif;
badge();
