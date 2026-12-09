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

export const collectionOptions=['As soon as possible during opening hours','Later today, if available','Next opening day','Arrange another time'];
export function printOrderEstimate(service,pages,copies){
 if(!Number.isInteger(service)||service<0||service>3||!Number.isInteger(pages)||!Number.isInteger(copies)||pages<1||copies<1||pages>10000||copies>10000||pages*copies>10000)return null;
 return printCost(service,pages*copies);
}
export function printOrderMessage(order){
 const total=printOrderEstimate(order.service,order.pages,order.copies);
 if(total===null||!collectionOptions.includes(order.collection)||!/^PCS-[A-Z0-9]{12}$/.test(order.reference))throw new Error('Invalid print request');
 return [
 'Hello P C Solutions,',
 '',
 'PRINT & COLLECT REQUEST — '+order.reference,
 'Printing: '+priceRows[order.service][0],
 'Pages per copy: '+order.pages,
 'Copies: '+order.copies,
 'Total printed pages: '+order.pages*order.copies,
 'Estimated price: '+money(total),
 'Preferred collection: '+order.collection,
 'Preferred payment: '+(order.payment==='advance'?'Secure payment link if available':'Pay at collection, subject to agreement'),
 ...(order.notes.trim()?['Printing instructions: '+order.notes.trim()]:[]),
 '',
 'I will attach my document(s) separately. Please confirm receipt, the final price, payment arrangements and collection time before printing.',
 'Thank you.'
 ].join('\n');
}
