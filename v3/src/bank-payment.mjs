// Owner-authorised receiving account only. Never store banking credentials here.
// Public GitHub source and built website are visible to everyone.
// Keep enabled false until verified by the owner and tested with the shop.
export const bankPayment=Object.freeze({
 enabled:false,
 bankName:'',
 accountHolder:'',
 sortCode:'',
 accountNumber:'',
});
export function paymentDetails(config=bankPayment){
 const valid=config.enabled===true&&typeof config.bankName==='string'&&config.bankName.trim().length>0&&typeof config.accountHolder==='string'&&config.accountHolder.trim().length>0&&/^\d{2}-\d{2}-\d{2}$/.test(config.sortCode)&&/^\d{8}$/.test(config.accountNumber)&&config.sortCode!=='00-00-00'&&config.accountNumber!=='00000000';
 return valid?{enabled:true,bankName:config.bankName.trim(),accountHolder:config.accountHolder.trim(),sortCode:config.sortCode,accountNumber:config.accountNumber}:{enabled:false,bankName:'Demo bank',accountHolder:'P C Solutions — example only',sortCode:'XX-XX-XX',accountNumber:'XXXXXXXX'};
}
export function paymentReference(value){
 return typeof value==='string'&&/^PCS-[A-Z0-9]{12}$/.test(value)?value:'';
}
