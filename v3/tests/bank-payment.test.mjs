import test from 'node:test';
import assert from 'node:assert/strict';
import {bankPayment,paymentDetails,paymentReference} from '../src/bank-payment.mjs';
test('public demo account cannot be used as payment instructions',()=>{const d=paymentDetails();assert.equal(bankPayment.enabled,false);assert.equal(d.enabled,false);assert.equal(d.sortCode,'XX-XX-XX');assert.equal(d.accountNumber,'XXXXXXXX');});
test('incomplete, disabled or placeholder account fails closed',()=>{for(const c of [{enabled:true},{...bankPayment,enabled:true,bankName:'Test',accountHolder:'Test',sortCode:'00-00-00',accountNumber:'00000000'},{...bankPayment,enabled:false,bankName:'Test',accountHolder:'Test',sortCode:'12-34-56',accountNumber:'12345678'}])assert.equal(paymentDetails(c).enabled,false);});
test('reference only accepts expected format and fits UK bank reference fields',()=>{assert.equal(paymentReference('PCS-ABCDEF123456'),'PCS-ABCDEF123456');assert.equal(paymentReference('invalid'),'');assert.ok(paymentReference('PCS-ABCDEF123456').length<=18);});
