"use strict";
/* Run: node carvilla.test.js */
const assert = require("assert");
const { CARS, formatPKR, formatKm, escapeHtml, filterCars, sortCars, getFeatured, getCarById, uniqueValues, monthlyEMI, validateContact, carSVG } = require("./js/app.js");
let passed = 0;
function test(name, fn) { fn(); passed++; console.log("PASS", name); }

test("catalogue has 12+ complete cars", () => {
  assert.ok(CARS.length >= 12, "at least 12 cars");
  for (const c of CARS) for (const k of ["id","brand","model","year","price","fuel","transmission","mileage","engine","power","seats","body","color","city","desc"])
    assert.ok(c[k] !== undefined && c[k] !== "", `car ${c.id} missing ${k}`);
  assert.strictEqual(new Set(CARS.map(c => c.id)).size, CARS.length, "unique ids");
});
test("prices are realistic PKR (20 lakh – 3 crore)", () => {
  for (const c of CARS) assert.ok(c.price >= 2000000 && c.price <= 30000000, c.model);
});
test("formatPKR lakh/crore", () => {
  assert.strictEqual(formatPKR(6850000), "PKR 68.5 Lakh");
  assert.strictEqual(formatPKR(18500000), "PKR 1.85 Crore");
  assert.strictEqual(formatPKR(50000), "PKR 50,000");
  assert.strictEqual(formatPKR(NaN), "PKR —");
});
test("formatKm + escapeHtml", () => {
  assert.strictEqual(formatKm(18500), "18,500 km");
  assert.strictEqual(escapeHtml('<b>"x"</b>'), "&lt;b&gt;&quot;x&quot;&lt;/b&gt;");
});
test("search matches brand/model/city case-insensitively", () => {
  assert.ok(filterCars(CARS, { query: "corolla" }).some(c => c.model.includes("Corolla")));
  assert.ok(filterCars(CARS, { query: "LAHORE" }).length >= 3);
  assert.strictEqual(filterCars(CARS, { query: "zzzz" }).length, 0);
});
test("brand/fuel/transmission/body filters", () => {
  assert.ok(filterCars(CARS, { brand: "Toyota" }).every(c => c.brand === "Toyota"));
  assert.ok(filterCars(CARS, { fuel: "Diesel" }).every(c => c.fuel === "Diesel"));
  assert.ok(filterCars(CARS, { fuel: "Electric" }).length >= 1);
  assert.ok(filterCars(CARS, { transmission: "Manual" }).every(c => c.transmission === "Manual"));
  assert.ok(filterCars(CARS, { body: "SUV" }).every(c => c.body === "SUV"));
  assert.strictEqual(filterCars(CARS, { brand: "All" }).length, CARS.length);
});
test("price range filter", () => {
  assert.ok(filterCars(CARS, { maxPrice: 4000000 }).every(c => c.price <= 4000000));
  assert.ok(filterCars(CARS, { minPrice: 10000000 }).every(c => c.price >= 10000000));
  assert.ok(filterCars(CARS, { maxPrice: 4000000 }).length >= 1);
});
test("combined filters intersect", () => {
  const r = filterCars(CARS, { brand: "Toyota", fuel: "Diesel" });
  assert.ok(r.length >= 1 && r.every(c => c.brand === "Toyota" && c.fuel === "Diesel"));
});
test("sorting price/year/mileage/featured, original untouched", () => {
  const before = CARS.map(c => c.id).join();
  const asc = sortCars(CARS, "price-asc"); assert.ok(asc[0].price <= asc[asc.length - 1].price);
  const desc = sortCars(CARS, "price-desc"); assert.ok(desc[0].price >= desc[desc.length - 1].price);
  const yr = sortCars(CARS, "year-desc"); assert.ok(yr[0].year >= yr[yr.length - 1].year);
  const mi = sortCars(CARS, "mileage-asc"); assert.ok(mi[0].mileage <= mi[mi.length - 1].mileage);
  assert.strictEqual(sortCars(CARS, "featured")[0].featured, true);
  assert.strictEqual(CARS.map(c => c.id).join(), before);
});
test("featured + getCarById + uniqueValues", () => {
  assert.ok(getFeatured(CARS).length >= 4 && getFeatured(CARS).every(c => c.featured));
  assert.strictEqual(getCarById(CARS, "1").brand, "Toyota");
  assert.strictEqual(getCarById(CARS, 9999), null);
  assert.ok(uniqueValues(CARS, "brand").includes("Honda"));
});
test("monthlyEMI sane + zero-rate", () => {
  const emi = monthlyEMI(6850000, 30, 5, 18);
  assert.ok(emi > 100000 && emi < 140000, "EMI in range: " + emi);
  assert.strictEqual(monthlyEMI(1200000, 0, 1, 0), 100000);
  assert.ok(monthlyEMI(6850000, 50, 5, 18) < emi, "bigger down payment = smaller EMI");
});
test("validateContact accepts good, rejects bad", () => {
  assert.strictEqual(validateContact({ name: "Ahmad Raza", email: "a@b.com", phone: "0300 1234567", message: "I want the Corolla please" }).valid, true);
  const bad = validateContact({ name: "Al", email: "nope", phone: "123", message: "hi" });
  assert.strictEqual(bad.valid, false);
  assert.ok(bad.errors.name && bad.errors.email && bad.errors.phone && bad.errors.message);
  assert.strictEqual(validateContact({ name: "Ahmad Raza", email: "a@b.com", phone: "", message: "I want the Corolla please" }).valid, true, "phone optional");
});
test("carSVG renders inline illustration, no external URLs", () => {
  const svg = carSVG("#2563eb", "SUV");
  assert.ok(svg.startsWith("<svg") && svg.includes("#2563eb") && !svg.includes("http://") && !svg.includes("https://"));
});
console.log(`\nAll ${passed} tests passed.`);
