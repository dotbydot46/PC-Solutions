import test from 'node:test';
import assert from 'node:assert/strict';
import {priceRows,printCost,shipCost} from '../src/data.mjs';
const expected=[[785,1385,1595,1685,1985,2195,2395],[2695,3295,4095,4795,5795,6995,8195],[3195,3895,5495,6595,8795,11195,13995],[3395,3795,4695,5895,8295,11095,14595],[4295,4895,6195,7395,10395,14195,19095]];
test('all 35 shipping guide prices',()=>{for(let z=0;z<5;z++)for(let b=0;b<7;b++)assert.equal(shipCost(z,b),expected[z][b]);});
test('printing rates and quantities',()=>{for(let i=0;i<priceRows.length;i++)for(const n of [1,5,10000])assert.equal(printCost(i,n),priceRows[i][1]*n);});
test('invalid selections and quantities',()=>{for(const n of [0,-1,1.5,10001,NaN])assert.equal(printCost(0,n),null);assert.equal(printCost(6,1),null);assert.equal(shipCost(-1,0),null);assert.equal(shipCost(0,7),null);});
