'use strict';
const byId = id => document.getElementById(id);
const menu = byId('menu'), nav = byId('navigation'), mobile = window.matchMedia('(max-width:850px)');
function setMenu(open){menu.setAttribute('aria-expanded',String(open));nav.hidden=!open;}
function syncMenu(){menu.hidden=!mobile.matches;setMenu(!mobile.matches);}
menu.addEventListener('click',()=>setMenu(nav.hidden));
nav.addEventListener('click',e=>{if(mobile.matches && e.target.closest('a'))setMenu(false);});
mobile.addEventListener('change',syncMenu);syncMenu();
const money = new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'});
function printEstimate(){const qty=Number(byId('pages').value);const valid=Number.isInteger(qty)&&qty>=1&&qty<=10000;byId('print-total').textContent=valid?money.format(qty*Number(byId('print-type').value)):'Enter valid pages';}
byId('pages').addEventListener('input',printEstimate);byId('print-type').addEventListener('change',printEstimate);printEstimate();
const rates=[[7.85,13.85,15.95,16.85,19.85,21.95,23.95],[26.95,32.95,40.95,47.95,57.95,69.95,81.95],[31.95,38.95,54.95,65.95,87.95,111.95,139.95],[33.95,37.95,46.95,58.95,82.95,110.95,145.95],[42.95,48.95,61.95,73.95,103.95,141.95,190.95]];
function shippingEstimate(){const price=rates[Number(byId('destination').value)]?.[Number(byId('package').value)];byId('shipping-total').textContent=Number.isFinite(price)?money.format(price):'Ask in store';}
byId('destination').addEventListener('change',shippingEstimate);byId('package').addEventListener('change',shippingEstimate);shippingEstimate();