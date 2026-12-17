import {useState,useRef,type FormEvent} from 'react';
import {BankTransfer} from './BankTransfer';
import {priceRows,money,printOrderEstimate,printOrderMessage,collectionOptions,whatsappHref,phoneHref} from './data.mjs';
type Order={service:number;pages:number;copies:number;collection:string;payment:string;notes:string;reference:string};
const email='pcsolutionsuk1@yahoo.com';
function reference(){
 const bytes=new Uint8Array(6);window.crypto.getRandomValues(bytes);
 return 'PCS-'+Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
}
export function PrintCollect(){
 const [service,setService]=useState(0),[pages,setPages]=useState('1'),[copies,setCopies]=useState('1');
 const [collection,setCollection]=useState(collectionOptions[0]),[payment,setPayment]=useState('advance'),[notes,setNotes]=useState('');
 const [order,setOrder]=useState<Order|null>(null),[copyStatus,setCopyStatus]=useState(''),[error,setError]=useState('');
 const [requestRef,setRequestRef]=useState('');
 const heading=useRef<HTMLHeadingElement>(null);
 const total=printOrderEstimate(service,Number(pages),Number(copies));
 const message=order?printOrderMessage(order):'';
 function review(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(total===null)return;
  try{
   const ref=requestRef||reference();setRequestRef(ref);
   setOrder({service,pages:Number(pages),copies:Number(copies),collection,payment,notes,reference:ref});
   setError('');setCopyStatus('');requestAnimationFrame(()=>heading.current?.focus());
  }catch{setError('Could not prepare a reference. Please contact the shop directly.');}
 }
 function edit(){setOrder(null);setCopyStatus('');requestAnimationFrame(()=>heading.current?.focus());}
 function reset(){setOrder(null);setRequestRef('');setService(0);setPages('1');setCopies('1');setCollection(collectionOptions[0]);setPayment('advance');setNotes('');setError('');setCopyStatus('');requestAnimationFrame(()=>heading.current?.focus());}
 return <><section className="shell print-collect" id="print-collect" aria-labelledby="collect-title">
 <div className="collect-intro">
 <p className="eyebrow">ORDER AHEAD / COLLECT IN STORE</p>
 <h2 id="collect-title">Print it.<br/>Collect it<span>.</span></h2>
 <p>Send your documents before you visit. We’ll check your request, confirm the price and let you know when your printing is ready.</p>
 <ol className="collect-steps"><li><strong>Configure &amp; send</strong><span>Choose your options, then attach files in WhatsApp or email.</span></li><li><strong>Confirm &amp; arrange payment</strong><span>Staff check the files and agree the price and collection time. Arrange bank transfer after confirmation.</span></li><li><strong>Collect when ready</strong><span>Wait for confirmation from the shop, then bring your request reference.</span></li></ol>
 <div className="collect-links"><a className="text-link" href="#prices">View in-store price guide ↓</a><a className="text-link" href="#bank-transfer">Bank transfer information ↓</a></div>
 </div>
 <div className="panel collect-panel">
 {order?<div className="collect-review"><p className="eyebrow">STEP 2 / REVIEW &amp; SEND</p><h3 ref={heading} tabIndex={-1}>Review your print request</h3><div className="request-ref-row"><p className="request-ref">{order.reference}</p><button type="button" className="bank-copy" onClick={async()=>{try{await navigator.clipboard.writeText(order.reference);setCopyStatus('Reference copied.')}catch{setCopyStatus('Copy unavailable. Select your reference manually.')}}}>Copy reference</button></div><p className="note">Keep this reference. This is a request, not a confirmed order or proof of payment.</p>
 <dl className="collect-summary"><div><dt>Printing</dt><dd>{priceRows[order.service][0]}</dd></div><div><dt>Pages × copies</dt><dd>{order.pages} × {order.copies}</dd></div><div><dt>Preferred collection</dt><dd>{order.collection}</dd></div><div><dt>Payment preference</dt><dd>{order.payment==='advance'?'Bank transfer after confirmation':'Pay at collection'}</dd></div></dl>
 <div className="total"><span>Estimated total</span><strong className="collect-amount">{money(printOrderEstimate(order.service,order.pages,order.copies))}</strong></div>
 {order.notes.trim()&&<p className="collect-notes"><strong>Instructions:</strong> {order.notes}</p>}
 <div className="attach-notice"><strong>Attach your documents before sending.</strong><p>Open WhatsApp or email, attach your files to the prepared message and send it. Nothing has been sent yet. Keep this page open for your request reference and wait for staff confirmation before paying or visiting.</p></div>
 <div className="collect-send"><a className="button whatsapp" href={whatsappHref(message)} target="_blank" rel="noopener noreferrer">Send via WhatsApp ↗</a><a className="button light" href={'mailto:'+email+'?subject='+encodeURIComponent('Print & Collect — '+order.reference)+'&body='+encodeURIComponent(message)}>Send via email ↗</a></div>
 <div className="collect-minor"><button type="button" className="text-link" onClick={edit}>Edit request</button><button type="button" className="text-link" onClick={async()=>{try{await navigator.clipboard.writeText(message);setCopyStatus('Request copied.')}catch{setCopyStatus('Copy unavailable. Select the message below.')}}}>Copy request</button><button type="button" className="text-link" onClick={reset}>New request</button></div>
 <p role="status" className="note">{copyStatus}</p><a className="text-link" href="#bank-transfer">Bank transfer information ↓</a><details className="collect-draft"><summary>View complete message</summary><pre className="draft">{message}</pre></details>
 </div>:<form onSubmit={review} className="collect-form"><p className="eyebrow">STEP 1 / PRINT OPTIONS</p><h3 ref={heading} tabIndex={-1}>Prepare your request</h3>
 <label htmlFor="collect-service">Paper size &amp; colour (per printed page)</label><select id="collect-service" value={service} onChange={e=>setService(Number(e.target.value))}>{priceRows.slice(0,4).map(([name,cost],i)=><option key={i} value={i}>{name} — {money(cost)}</option>)}</select>
 <div className="collect-fields"><div><label htmlFor="collect-pages">Pages per copy</label><input id="collect-pages" type="number" min="1" max="10000" step="1" inputMode="numeric" required aria-invalid={total===null} value={pages} onChange={e=>setPages(e.target.value)} aria-describedby="collect-quantity-note"/></div><div><label htmlFor="collect-copies">Number of copies</label><input id="collect-copies" type="number" min="1" max="10000" step="1" inputMode="numeric" required aria-invalid={total===null} value={copies} onChange={e=>setCopies(e.target.value)} aria-describedby="collect-quantity-note"/></div></div>
 <p id="collect-quantity-note" className={total===null?'note collect-error':'note'}>{total===null?'Enter whole positive numbers, up to 10,000 printed pages in total.':'Count each printed side as a page. For mixed colour or special jobs, ask the shop for a quote.'}</p>
 <label htmlFor="collect-time">Preferred collection</label><select id="collect-time" value={collection} onChange={e=>setCollection(e.target.value)}>{collectionOptions.map(c=><option key={c}>{c}</option>)}</select>
 <fieldset className="collect-payment"><legend>Payment preference</legend><label><input type="radio" name="collect-payment" value="advance" checked={payment==='advance'} onChange={()=>setPayment('advance')}/> Bank transfer after confirmation</label><label><input type="radio" name="collect-payment" value="collection" checked={payment==='collection'} onChange={()=>setPayment('collection')}/> Pay at collection — if agreed by the shop</label></fieldset>
 <label htmlFor="collect-notes">Printing instructions (optional)</label><textarea id="collect-notes" rows={2} maxLength={300} placeholder="e.g. double-sided, stapling, requested time" value={notes} onChange={e=>setNotes(e.target.value)}/>
 <p className="note">Extras or double-sided pricing must be confirmed by staff. Do not include passwords, payment details or sensitive personal information.</p>
 <div className="total collect-total"><div><span>Estimated total</span><small>{total===null?'Check your page and copy counts':Number(pages)*Number(copies)+' printed page'+(Number(pages)*Number(copies)===1?'':'s')}</small></div><strong className="collect-amount" aria-live="polite" data-testid="collect-estimate">{money(total)}</strong></div>
 <p className="note">Collection is during shop opening hours, subject to confirmation. Estimate only. No payment is taken here. Staff confirm the final price, availability, payment options and collection time.</p>
 {error&&<p role="alert" className="collect-error">{error}</p>}
 <button type="submit" className="button dark full" disabled={total===null}>Review print request →</button>
 <p className="note">For sensitive documents, contact us first or print in person. <a href="./privacy.html">Website privacy</a>.</p>
 </form>}
 <div className="collect-help">Need help with your files? <a href={phoneHref}>Call the shop</a>. <a href="#faq">Printing questions</a>.</div>
 </div></section><BankTransfer reference={order?.reference||requestRef}/></>
}
