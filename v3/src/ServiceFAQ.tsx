import type {ReactNode} from 'react';

type FAQItem={question:string;answer:ReactNode};
export function ServiceFAQ({items,title='Frequently asked questions'}:{items:FAQItem[];title?:string}){
 return <section className="shell service-faq" id="faq" aria-labelledby="faq-heading">
  <div className="faq-intro"><p className="eyebrow">GOOD TO KNOW</p><h2 id="faq-heading">{title}</h2></div>
  <div className="faq-list">{items.map(({question,answer})=><details key={question}><summary>{question}<span aria-hidden="true" className="faq-plus"/></summary><div className="faq-answer">{answer}</div></details>)}</div>
 </section>
}
