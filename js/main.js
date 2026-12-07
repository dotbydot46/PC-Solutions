'use strict';
const shippingRates = [[785,1385,1595,1685,1985,2195,2395],[2695,3295,4095,4795,5795,6995,8195],[3195,3895,5495,6595,8795,11195,13995],[3395,3795,4695,5895,8295,11095,14595],[4295,4895,6195,7395,10395,14195,19095]];
function initialise(doc,media,rates){
 const $=id=>doc.getElementById(id),menu=$('menu'),nav=$('navigation');
 const gbp=new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'});
 if(menu&&nav){
  function setMenu(open){nav.hidden=!open;menu.setAttribute('aria-expanded',String(open));}
  function sync(){menu.hidden=!media.matches;setMenu(!media.matches);}
  menu.addEventListener('click',()=>setMenu(nav.hidden));
  if(media.addEventListener)media.addEventListener('change',sync);else if(media.addListener)media.addListener(sync);
  sync();
  doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&media.matches&&!nav.hidden){setMenu(false);menu.focus();}});
 }
 const print=$('print-type'),input=$('pages'),printTotal=$('print-total');
 if(print&&input&&printTotal){
  const buttons=Array.from(doc.querySelectorAll('[data-step]'));
  const valid=n=>Number.isInteger(n)&&n>=1&&n<=10000;
  const calc=()=>{const n=Number(input.value),price=Number(print.value),ok=valid(n)&&[100,200,300,400].includes(price);printTotal.textContent=ok?gbp.format(n*price/100):'Enter 1–10,000 pages';input.setAttribute('aria-invalid',String(!valid(n)));buttons.forEach(b=>{b.disabled=valid(n)&&(Number(b.dataset.step)<0?n<=1:n>=10000);});};
  buttons.forEach(b=>b.addEventListener('click',()=>{const n=Number(input.value);input.value=String(Math.min(10000,Math.max(1,(valid(n)?n:1)+Number(b.dataset.step))));calc();}));
  input.addEventListener('input',calc);print.addEventListener('change',calc);calc();
 }
 const destination=$('destination'),pkg=$('package'),shippingTotal=$('shipping-total');
 if(destination&&pkg&&shippingTotal){
  const choices=Array.from(doc.querySelectorAll('[data-package]'));
  const calc=()=>{const row=rates[Number(destination.value)];const p=row&&row[Number(pkg.value)];shippingTotal.textContent=Number.isInteger(p)?gbp.format(p/100):'Ask in store';choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.package===pkg.value)));};
  choices.forEach(b=>b.addEventListener('click',()=>{pkg.value=b.dataset.package;calc();}));
  destination.addEventListener('change',calc);pkg.addEventListener('change',calc);calc();
 }
}
initialise(document,window.matchMedia('(max-width: 1080px)'),shippingRates);
