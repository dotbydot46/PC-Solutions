import { chromium, firefox, webkit } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('dist');
const prefix='/PC-Solutions/';
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
 try{
  const pathname=new URL(req.url,'http://localhost').pathname;
  if(!pathname.startsWith(prefix)){res.writeHead(404).end();return;}
  const relative=decodeURIComponent(pathname.slice(prefix.length))||'index.html';
  const path=resolve(root,relative);
  if(!path.startsWith(root+sep)){res.writeHead(403).end();return;}
  const data=await readFile(path);res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'}).end(data);
 }catch{res.writeHead(404).end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port+prefix;
const routes=['index','printing','shipping','digital','packaging','contact','privacy'];
const engines={chromium,firefox,webkit};
const selected=process.env.QA_ENGINE?[process.env.QA_ENGINE]:Object.keys(engines);
let cases=0;
try{
 for(const name of selected){
  const browser=await engines[name].launch({headless:true});
  try{
   for(const width of [320,375,390,768,1024,1440,1920]){
    const page=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1});
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    for(const route of routes){
     const response=await page.goto(origin+route+'.html',{waitUntil:'networkidle'});
     assert.equal(response.status(),200,name+' '+width+' '+route);
     assert.equal(await page.locator('main h1').count(),1);
     assert.equal(await page.locator('html').getAttribute('lang'),'en-GB');
     assert.ok((await page.title()).includes('P C Solutions'));
     assert.ok((await page.locator('meta[name="description"]').getAttribute('content')).length>20);
     assert.equal(await page.locator('link[rel="canonical"]').count(),1);
     assert.ok(await page.locator('footer').getByRole('link',{name:'Printing',exact:true}).isVisible());
     await page.locator('header img').evaluate(img=>img.decode());
     const img=await page.locator('header img').evaluate(i=>({width:i.naturalWidth,src:i.getAttribute('src')}));
     assert.equal(img.width,400);assert.ok(img.src.includes('logo-v3.webp'));
     const layout=await page.evaluate(()=>({width:window.innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('main *')].filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&(r.right>window.innerWidth+1||r.left< -1)&&!el.closest('.table-scroll')}).slice(0,12).map(el=>({tag:el.tagName,id:el.id,cls:typeof el.className==='string'?el.className:'',right:Math.round(el.getBoundingClientRect().right)}))}));
     assert.ok(layout.scroll<=layout.width+1,name+' '+width+' '+route+' horizontal overflow '+JSON.stringify(layout));
     assert.ok(await page.locator('.top-contact a').filter({hasText:'07438 451107'}).isVisible(),'WhatsApp number visible');
     assert.ok(await page.locator('.top-contact a').filter({hasText:'020 3302 3547'}).isVisible(),'telephone number visible');
     assert.ok(await page.locator('a[href="tel:+442033023547"]').count());
     assert.ok(await page.locator('a[href="https://wa.me/447438451107"]').count());
     const links=await page.evaluate(()=>Array.from(document.querySelectorAll('a[href]'),a=>a.getAttribute('href')).filter(h=>h&&(/^(\.\/)?[a-z]+\.html(#.*)?$/.test(h)||h.startsWith('#'))));
     for(const href of new Set(links)){const resolved=new URL(href,origin+route+'.html');if(resolved.pathname===new URL(origin+route+'.html').pathname&&resolved.hash){assert.ok(await page.locator('[id="'+resolved.hash.slice(1)+'"]').count(),route+' missing anchor '+href);}else if(resolved.pathname!==new URL(origin+route+'.html').pathname){assert.equal((await page.request.get(resolved.href.split('#')[0])).status(),200,route+' broken local link '+href);}}
     if(route==='index'){
      const retail=page.locator('.retail-notice');
      assert.equal(await retail.count(),1);
      assert.ok(await retail.getByRole('heading',{name:'Vapes — in-store only'}).isVisible());
      assert.ok((await retail.textContent()).includes('18 and over'));
      assert.equal(await retail.locator('a,button,img').count(),0);
      assert.ok((await page.locator('a.home-print-link').getAttribute('href')).includes('#print-collect'));
     }else if(route!=='privacy'){
      const faq=page.locator('#faq');
      assert.equal(await faq.count(),1);
      assert.ok(await faq.locator('details').count()>=2);
      const first=faq.locator('summary').first();
      await first.focus();await page.keyboard.press('Enter');
      assert.equal(await faq.locator('details').first().getAttribute('open'),'');
      assert.ok(await faq.locator('.faq-answer').first().isVisible());
      await first.focus();await page.keyboard.press('Enter');
      assert.equal(await faq.locator('details').first().getAttribute('open'),null);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),name+' '+width+' '+route+' FAQ overflow');
     }
     cases++;
    }
    await page.goto(origin+'index.html',{waitUntil:'networkidle'});
    const menu=page.getByRole('button',{name:'Open menu'});
    if(width<=1100){await menu.click();assert.equal(await page.locator('.menu').getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await page.locator('.menu').getAttribute('aria-expanded'),'false');await menu.click();await page.locator('main h1').dispatchEvent('pointerdown',{bubbles:true});assert.equal(await page.locator('.menu').getAttribute('aria-expanded'),'false');}
    await page.locator('header .ask').click();assert.ok(await page.getByRole('dialog').isVisible());
    await page.locator('#ask-service').selectOption('DHL & parcel shipping');await page.locator('#ask-message').fill('Test & £10');
    await page.getByRole('button',{name:'Review enquiry'}).click();
    const draft=await page.getByRole('link',{name:'Continue in WhatsApp'}).getAttribute('href');
    assert.ok(new URL(draft).searchParams.get('text').includes('Test & £10'));
    await page.keyboard.press('Escape');assert.equal(await page.getByRole('dialog').isVisible(),false);
    await page.goto(origin+'printing.html',{waitUntil:'networkidle'});
    assert.equal(await page.getByRole('navigation',{name:'Printing page sections'}).locator('a').count(),4);
    await page.locator('#print-service').selectOption('1');await page.locator('#quantity').fill('5');
    assert.equal(await page.locator('output').textContent(),'£10.00');
    await page.getByRole('button',{name:'Increase pages'}).click();assert.equal(await page.locator('output').textContent(),'£12.00');
    await page.locator('#quantity').fill('0');assert.equal(await page.locator('#quantity').getAttribute('aria-invalid'),'true');
    await page.locator('#collect-service').selectOption('1');
    await page.locator('#collect-pages').fill('5');await page.locator('#collect-copies').fill('2');
    assert.equal(await page.getByTestId('collect-estimate').textContent(),'£20.00');
    await page.locator('#collect-copies').fill('0');assert.equal(await page.getByRole('button',{name:'Review print request'}).isDisabled(),true);
    await page.locator('#collect-copies').fill('2');
    await page.locator('#collect-notes').fill('Test & £20');
    await page.getByRole('button',{name:'Review print request'}).click();
    const printDraft=await page.getByRole('link',{name:'Send via WhatsApp'}).getAttribute('href');
    const msg=new URL(printDraft).searchParams.get('text');
    assert.equal(await page.getByRole('link',{name:'Send via WhatsApp'}).getAttribute('target'),'_blank');
    assert.ok(await page.getByRole('button',{name:'Copy reference',exact:true}).isVisible());
    assert.ok(msg.includes('Estimated price: £20.00'));assert.ok(msg.includes('Test & £20'));assert.ok(/PCS-[A-Z0-9]{12}/.test(msg));
    const emailDraft=await page.getByRole('link',{name:'Send via email'}).getAttribute('href');
    assert.ok(emailDraft.startsWith('mailto:pcsolutionsuk1@yahoo.com?'));assert.ok(decodeURIComponent(emailDraft).includes('Estimated price: £20.00'));
    const bank=page.getByTestId('bank-card');
    assert.equal(await bank.getAttribute('data-mode'),'demo');
    assert.ok((await bank.textContent()).includes('DEMO · NOT PAYABLE'));
    assert.ok((await bank.textContent()).includes('XX-XX-XX'));
    assert.ok((await bank.textContent()).includes('XXXXXXXX'));
    assert.equal(await bank.getByRole('button',{name:'Copy account number'}).count(),0);
    const bankRef=await page.getByTestId('bank-reference').textContent();
    assert.ok(/^PCS-[A-Z0-9]{12}$/.test(bankRef));assert.ok(msg.includes(bankRef));
    assert.ok(new URL(await bank.getByRole('link',{name:'Ask about payment on WhatsApp'}).getAttribute('href')).searchParams.get('text').includes(bankRef));
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),name+' '+width+' reviewed payment layout overflow');
    await page.getByRole('button',{name:'Edit request'}).click();assert.equal(await page.locator('#collect-copies').inputValue(),'2');
    await page.getByRole('button',{name:'Review print request'}).click();
    assert.equal(await page.getByRole('link',{name:'Send via WhatsApp'}).getAttribute('href'),printDraft);
    await page.getByRole('button',{name:'New request'}).click();assert.equal(await page.locator('#collect-pages').inputValue(),'1');assert.equal(await page.getByTestId('bank-reference').textContent(),'Your PCS request reference');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),name+' '+width+' print request overflow');
    await page.goto(origin+'shipping.html',{waitUntil:'networkidle'});
    await page.locator('#destination').selectOption('4');await page.locator('#box').selectOption('6');
    assert.equal(await page.locator('output').textContent(),'£190.95');
    await page.getByRole('button',{name:'Box 2',exact:true}).click();assert.equal(await page.locator('output').textContent(),'£48.95');
    assert.deepEqual(errors,[],name+' '+width+' runtime errors');
    await page.close();
   }
  }finally{await browser.close();}
 }
 console.log('Browser QA passed: '+cases+' page/viewport/engine combinations plus interactive tests.');
}finally{await new Promise(resolve=>server.close(resolve));}
