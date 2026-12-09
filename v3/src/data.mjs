export const priceRows=[["A4 black & white",100],["A4 colour",200],["A3 black & white",200],["A3 colour",300],["Scanning",200],["A4 laminating",400]];
export const boxes=[["Envelope 1","27 × 35 × 2","0.5"],["Box 2","34 × 18 × 8","1.9"],["Box 3","34 × 32 × 9","3.5"],["Box 4","34 × 32 × 18","7"],["Box 5","34 × 32 × 34","12"],["Box 6","42 × 36 × 37","18"],["Box 7","48 × 40 × 39","25"]];
export const rates=[[785,1385,1595,1685,1985,2195,2395],[2695,3295,4095,4795,5795,6995,8195],[3195,3895,5495,6595,8795,11195,13995],[3395,3795,4695,5895,8295,11095,14595],[4295,4895,6195,7395,10395,14195,19095]];
export const zones=['United Kingdom','Europe — EU','Europe — Non-EU','USA / Canada / Mexico','Rest of world'];
function printCost(index,quantity){return Number.isInteger(index)&&index>=0&&index<priceRows.length&&Number.isInteger(quantity)&&quantity>=1&&quantity<=10000?priceRows[index][1]*quantity:null;}
function shipCost(zone,box){return Number.isInteger(zone)&&Number.isInteger(box)&&zone>=0&&zone<rates.length&&box>=0&&box<rates[zone].length?rates[zone][box]:null;}
export {printCost,shipCost};
export const money=n=>n===null?'—':new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'}).format(n/100);

export const phoneDisplay='020 3302 3547';
export const phoneHref='tel:+442033023547';
export const whatsappDisplay='07438 451107';
function whatsappHref(message=''){return 'https://wa.me/447438451107'+(message?'?text='+encodeURIComponent(message):'');}
function makeEnquiry(choice,message){return 'Hello P C Solutions,\n\nI would like to enquire about '+choice+'.\n'+message.trim()+'\n\nThank you.';}
function adjustQuantity(n,step){const safe=Number.isInteger(n)&&n>=1&&n<=10000?n:1;return Math.max(1,Math.min(10000,safe+step));}
export {whatsappHref,makeEnquiry,adjustQuantity};
