import test from 'node:test';
import assert from 'node:assert/strict';
import {phoneHref,phoneDisplay,whatsappDisplay,whatsappHref,makeEnquiry,adjustQuantity} from '../src/data.mjs';
test('confirmed shop contact details',()=>{assert.equal(phoneDisplay,'020 3302 3547');assert.equal(phoneHref,'tel:+442033023547');assert.equal(whatsappDisplay,'07438 451107');assert.equal(whatsappHref(),'https://wa.me/447438451107');});
test('WhatsApp draft preserves special characters and recipient',()=>{const draft=makeEnquiry('Printing & scanning','A4, 10 pages? £10 + VAT');const url=new URL(whatsappHref(draft));assert.equal(url.pathname,'/447438451107');assert.equal(url.searchParams.get('text'),draft);assert.ok(draft.includes('A4, 10 pages? £10 + VAT'));});
test('quantity stays within allowed range',()=>{for(const n of [0,-1,NaN,10001,1.5,Infinity]){assert.ok(adjustQuantity(n,1)>=1&&adjustQuantity(n,1)<=10000);assert.ok(adjustQuantity(n,-1)>=1&&adjustQuantity(n,-1)<=10000);}assert.equal(adjustQuantity(1,-1),1);assert.equal(adjustQuantity(10000,1),10000);assert.equal(adjustQuantity(5,1),6);assert.equal(adjustQuantity(5,-1),4);});
