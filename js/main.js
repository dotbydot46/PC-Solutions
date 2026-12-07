'use strict';
const $=id=>document.getElementById(id);
const menu=$('menu'),nav=$('navigation'),media=matchMedia('(max-width:960px)');
function setMenu(open){nav.hidden=!open;menu.setAttribute('aria-expanded',String(open));}
function sync(){menu.hidden=!media.matches;setMenu(!media.matches);}
menu.addEventListener('click',()=>setMenu(nav.hidden));
media.addEventListener('change',sync);sync();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&media.matches&&!nav.hidden){setMenu(false);menu.focus();}});
const gbp=new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'});
if($('print-type')){
 const calc=()=>{const n=Number($('pages').value);$('print-total').textContent=Number.isInteger(n)&&n>=1&&n<=10000?gbp.format(n*Number($('print-type').value)/100):'Enter 1–10,000';};
 $('pages').addEventListener('input',calc);$('print-type').addEventListener('change',calc);calc();
}
if($('destination')){
 const rates=[[785,1385,1595,1685,1985,2195,2395],[2695,3295,4095,4795,5795,6995,8195],[3195,3895,5495,6595,8795,11195,13995],[3395,3795,4695,5895,8295,11095,14595],[4295,4895,6195,7395,10395,14195,19095]];
 const calc=()=>{const p=rates[Number($('destination').value)]?.[Number($('package').value)];$('shipping-total').textContent=Number.isInteger(p)?gbp.format(p/100):'Ask in store';};
 $('destination').addEventListener('change',calc);$('package').addEventListener('change',calc);calc();
}
/* Prefer the approved raster artwork when present; keep the SVG fallback until uploaded. */
const brandImage=document.querySelector('img[data-full-logo]');
if(brandImage){const fullLogo=new Image();fullLogo.onload=()=>{brandImage.src=fullLogo.src;};fullLogo.src=brandImage.dataset.fullLogo;}
if($('package')){
 const choices=[...document.querySelectorAll('[data-package]')];
 const markSelection=()=>choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.package===$('package').value)));
 choices.forEach(b=>b.addEventListener('click',()=>{$('package').value=b.dataset.package;$('package').dispatchEvent(new Event('change'));}));
 $('package').addEventListener('change',markSelection);markSelection();
}
