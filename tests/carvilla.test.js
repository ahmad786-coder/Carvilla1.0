const test=require('node:test');const assert=require('node:assert');
const fs=require('fs');const path=require('path');
const app=require('../java script/script.js');
global.window={};eval(fs.readFileSync(path.join(__dirname,'../data/cars.js'),'utf8'));
const cars=window.CARVILLA_CARS;
test('31 listings, sahi data',()=>{assert.strictEqual(cars.length,31);cars.forEach(c=>{assert.ok(c.make&&c.model&&c.pricePKR>0&&c.year>=2010&&c.imageUrl)});});
test('multi-word search Corolla Lahore + year/fuel/colour',()=>{
  assert.ok(app.filterCars(cars,{query:'Corolla Lahore',favs:[]}).every(c=>c.model==='Corolla'&&c.city==='Lahore'));
  assert.ok(app.filterCars(cars,{query:'2019 petrol',favs:[]}).length>0);
  assert.ok(app.filterCars(cars,{query:'white automatic',favs:[]}).length>0);});
test('filters combination',()=>{const r=app.filterCars(cars,{make:'Suzuki',priceMax:3000000,favs:[]});assert.ok(r.length&&r.every(c=>c.make==='Suzuki'&&c.pricePKR<=3000000));});
test('sort mukammal',()=>{
  assert.ok(app.sortCars(cars,'yearAsc')[0].year<=app.sortCars(cars,'yearAsc').at(-1).year);
  assert.ok(app.sortCars(cars,'kmDesc')[0].km>=app.sortCars(cars,'kmDesc').at(-1).km);
  assert.ok(app.sortCars(cars,'priceAsc')[0].pricePKR<app.sortCars(cars,'priceDesc')[0].pricePKR);});
test('EMI sahi + ajeeb values',()=>{
  assert.strictEqual(app.emiCalc(4500000,30,3,18).monthly,113880);
  assert.ok(app.emiCalc(-5,30,3,18).invalid);assert.ok(app.emiCalc(4500000,30,3,-1).invalid);
  assert.ok(app.emiCalc('',30,3,18).invalid);assert.ok(app.emiCalc(4500000,100,3,18).invalid);});
test('price format crore qareeb',()=>{assert.match(app.fmtPKR(9999999),/1 Crore/);assert.match(app.fmtPKR(1050000),/10\.5 Lakh/);});
test('Pakistani phone',()=>{assert.ok(app.validPkPhone('0300-1234567'));assert.ok(app.validPkPhone('+92 300 1234567'));assert.ok(!app.validPkPhone('12345'));assert.ok(!app.validPkPhone('0400-1234567'));});
test('titleCase normalize',()=>{assert.strictEqual(app.titleCase('  tOYOTA '),'Toyota');assert.strictEqual(app.titleCase('rahim yar khan'),'Rahim Yar Khan');});
test('hidden rule + sort options + filterError approved preview mein',()=>{
  const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
  assert.match(html,/\[hidden\]\{display:none!important\}/);
  assert.match(html,/yearAsc/);assert.match(html,/kmDesc/);assert.match(html,/filterError/);
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.strictEqual(ids.length,new Set(ids).size,'duplicate IDs');
  assert.ok(!/href="#"/.test(html)&&!/href=""/.test(html),'dead links');
  assert.ok(!new RegExp('#'+'524'+'bfc','i').test(html),'old purple colour removed');});
