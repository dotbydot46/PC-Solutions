import {useState} from 'react';
import {paymentDetails,paymentReference} from './bank-payment.mjs';
import {whatsappHref,whatsappDisplay,phoneHref,phoneDisplay} from './data.mjs';
export function BankTransfer({reference=''}:{reference?:string}){
 const details=paymentDetails(),ref=paymentReference(reference);
 const [status,setStatus]=useState('');
 const rows=[['Bank',details.bankName],['Account holder',details.accountHolder],['Sort code',details.sortCode],['Account number',details.accountNumber]];
 const message='Hello P C Solutions, please confirm the final printing price and bank-transfer arrangements'+(ref?' for request '+ref:'')+'. Thank you.';
 async function copy(label:string,value:string){try{await navigator.clipboard.writeText(value);setStatus(label+' copied.');}catch{setStatus('Copy unavailable. Please select the text manually.');}}
 return <section className="shell payment-section" id="bank-transfer" aria-labelledby="bank-heading">
  <div className="payment-intro"><p className="eyebrow">PAYMENT / PRINT &amp; COLLECT</p><h2 id="bank-heading">{details.enabled?'Pay by bank transfer':'Bank transfer information'}<span>.</span></h2><p>Send your documents first. Once the shop confirms your final price and collection time, ask for the verified bank details.</p><ol className="payment-steps"><li>Use only the final price agreed with the shop, not the website estimate.</li><li>Check the recipient name in your banking app and use your request reference.</li><li>Wait for staff to confirm the funds have arrived and your printing is ready.</li></ol><a className="text-link" href="#print-collect">Start or review your print request ↑</a></div>
  <div className="panel bank-card" data-testid="bank-card" data-mode={details.enabled?'verified':'demo'}>
   <div className="bank-card-head"><h3>Bank details</h3><span className={details.enabled?'bank-mode':'bank-mode demo'}>{details.enabled?'Bank transfer':'DEMO · NOT PAYABLE'}</span></div>
   {!details.enabled?<p className="bank-warning" role="note"><strong>Demo only — do not transfer money using these details.</strong> The shop has not yet published its verified receiving account. Contact the shop for current payment instructions.</p>:<p className="bank-warning">Pay only after the shop confirms your order and final amount. Stop if your banking app reports a recipient-name mismatch; contact us using the published shop number.</p>}
   <dl className="bank-details">{rows.map(([label,value])=><div key={label}><dt>{label}</dt><dd><span>{value}</span>{details.enabled&&<button type="button" className="bank-copy" aria-label={'Copy '+label.toLowerCase()} onClick={()=>copy(label,value)}>Copy</button>}</dd></div>)}<div><dt>Payment reference</dt><dd><span data-testid="bank-reference">{ref||'Your PCS request reference'}</span>{ref&&<button type="button" className="bank-copy" onClick={()=>copy('Request reference',ref)}>Copy</button>}</dd></div><div><dt>Amount</dt><dd>Final amount confirmed by staff</dd></div></dl>
   <p role="status" className="note">{status}</p>
   <p className="note">No payment is made on this website. The shop verifies transfers manually; a screenshot is not proof of cleared funds. No payment QR code is available yet.</p>
   <div className="collect-send"><a className="button whatsapp" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">Ask about payment on WhatsApp</a><a className="text-link" href={phoneHref}>Call {phoneDisplay}</a><p className="note">WhatsApp: {whatsappDisplay}</p></div>
  </div>
 </section>
}
