"use strict";
/* Carvilla — data + pure logic (Node-testable) + browser UI. No CDN, works on file:// */
const CARS = [
 {id:1,brand:"Toyota",model:"Corolla Altis 1.6",year:2023,price:6850000,fuel:"Petrol",transmission:"Automatic",mileage:18500,engine:"1598 cc",power:"121 hp",seats:5,body:"Sedan",color:"#2563eb",featured:true,condition:"Used",city:"Lahore",desc:"Pakistan's favourite family sedan — smooth CVT, cruise control and excellent resale value."},
 {id:2,brand:"Honda",model:"Civic Oriel 1.5 Turbo",year:2024,price:9299000,fuel:"Petrol",transmission:"Automatic",mileage:6200,engine:"1498 cc Turbo",power:"176 hp",seats:5,body:"Sedan",color:"#dc2626",featured:true,condition:"Used",city:"Karachi",desc:"Turbocharged performance with Honda Sensing safety suite and a premium cabin."},
 {id:3,brand:"Suzuki",model:"Alto VXL AGS",year:2024,price:3225000,fuel:"Petrol",transmission:"Automatic",mileage:9100,engine:"658 cc",power:"39 hp",seats:4,body:"Hatchback",color:"#f59e0b",featured:false,condition:"Used",city:"Islamabad",desc:"The most fuel-efficient city car in Pakistan — up to 22 km/l in daily traffic."},
 {id:4,brand:"Kia",model:"Sportage AWD",year:2023,price:10500000,fuel:"Petrol",transmission:"Automatic",mileage:21400,engine:"1999 cc",power:"155 hp",seats:5,body:"SUV",color:"#059669",featured:true,condition:"Used",city:"Lahore",desc:"All-wheel-drive family SUV with panoramic roof and a spacious, quiet cabin."},
 {id:5,brand:"Toyota",model:"Fortuner Sigma 4",year:2022,price:18500000,fuel:"Diesel",transmission:"Automatic",mileage:38900,engine:"2755 cc Diesel",power:"201 hp",seats:7,body:"SUV",color:"#374151",featured:true,condition:"Used",city:"Islamabad",desc:"Seven-seat 4x4 built for highways and mountains alike — commanding road presence."},
 {id:6,brand:"Honda",model:"City 1.5 Aspire",year:2023,price:5650000,fuel:"Petrol",transmission:"Automatic",mileage:15200,engine:"1497 cc",power:"118 hp",seats:5,body:"Sedan",color:"#7c3aed",featured:false,condition:"Used",city:"Faisalabad",desc:"Refined compact sedan with paddle shifters and best-in-class rear legroom."},
 {id:7,brand:"Suzuki",model:"Swift GLX CVT",year:2024,price:4849000,fuel:"Petrol",transmission:"Automatic",mileage:4800,engine:"1197 cc",power:"82 hp",seats:5,body:"Hatchback",color:"#0891b2",featured:false,condition:"Used",city:"Karachi",desc:"Sporty hatchback with cruise control, 6 airbags and a punchy 1.2L engine."},
 {id:8,brand:"Hyundai",model:"Tucson AWD Ultimate",year:2023,price:11200000,fuel:"Petrol",transmission:"Automatic",mileage:19750,engine:"1999 cc",power:"155 hp",seats:5,body:"SUV",color:"#0f766e",featured:false,condition:"Used",city:"Lahore",desc:"Feature-loaded crossover — ventilated seats, wireless charging, 360 camera."},
 {id:9,brand:"Kia",model:"Picanto AT",year:2022,price:3850000,fuel:"Petrol",transmission:"Automatic",mileage:26800,engine:"998 cc",power:"68 hp",seats:5,body:"Hatchback",color:"#db2777",featured:false,condition:"Used",city:"Rawalpindi",desc:"Easy-to-park automatic hatchback, ideal first car for city driving."},
 {id:10,brand:"Changan",model:"Alsvin 1.5 DCT Lumiere",year:2023,price:4399000,fuel:"Petrol",transmission:"Automatic",mileage:17300,engine:"1480 cc",power:"105 hp",seats:5,body:"Sedan",color:"#4f46e5",featured:false,condition:"Used",city:"Multan",desc:"Sunroof, dual-clutch gearbox and segment-best features at an honest price."},
 {id:11,brand:"MG",model:"HS 1.5 Turbo",year:2022,price:8200000,fuel:"Petrol",transmission:"Automatic",mileage:30100,engine:"1490 cc Turbo",power:"160 hp",seats:5,body:"SUV",color:"#b91c1c",featured:false,condition:"Used",city:"Karachi",desc:"British-badged SUV with ambient lighting and a trophy-grade interior."},
 {id:12,brand:"Haval",model:"H6 HEV",year:2024,price:11850000,fuel:"Hybrid",transmission:"Automatic",mileage:3900,engine:"1499 cc Hybrid",power:"240 hp",seats:5,body:"SUV",color:"#065f46",featured:true,condition:"Used",city:"Islamabad",desc:"Self-charging hybrid SUV — electric smoothness, petrol freedom, 18 km/l."},
 {id:13,brand:"Toyota",model:"Yaris ATIV X 1.5",year:2022,price:4950000,fuel:"Petrol",transmission:"Automatic",mileage:29400,engine:"1496 cc",power:"106 hp",seats:5,body:"Sedan",color:"#0369a1",featured:false,condition:"Used",city:"Peshawar",desc:"Dependable Toyota sedan with push-start and excellent fuel average."},
 {id:14,brand:"Suzuki",model:"Cultus VXL",year:2021,price:3650000,fuel:"Petrol",transmission:"Manual",mileage:41200,engine:"998 cc",power:"67 hp",seats:5,body:"Hatchback",color:"#ca8a04",featured:false,condition:"Used",city:"Lahore",desc:"Low-maintenance manual hatchback — cheap parts, easy on the pocket."},
 {id:15,brand:"Honda",model:"HR-V VTi-S",year:2023,price:7899000,fuel:"Petrol",transmission:"Automatic",mileage:12800,engine:"1497 cc",power:"118 hp",seats:5,body:"Crossover",color:"#6d28d9",featured:false,condition:"Used",city:"Karachi",desc:"Stylish crossover with Honda Sensing and a surprisingly roomy boot."},
 {id:16,brand:"Hyundai",model:"Elantra GLS",year:2022,price:6250000,fuel:"Petrol",transmission:"Automatic",mileage:24600,engine:"1999 cc",power:"152 hp",seats:5,body:"Sedan",color:"#1d4ed8",featured:false,condition:"Used",city:"Islamabad",desc:"2.0L sedan with heated seats and a quiet, executive ride."},
 {id:17,brand:"Toyota",model:"Hilux Revo V 2.8",year:2023,price:15200000,fuel:"Diesel",transmission:"Automatic",mileage:22100,engine:"2755 cc Diesel",power:"201 hp",seats:5,body:"Pickup",color:"#78350f",featured:false,condition:"Used",city:"Quetta",desc:"Double-cabin 4x4 pickup — workhorse by day, family truck by weekend."},
 {id:18,brand:"Kia",model:"EV6 GT-Line",year:2024,price:24500000,fuel:"Electric",transmission:"Automatic",mileage:2100,engine:"77.4 kWh Electric",power:"321 hp",seats:5,body:"Crossover",color:"#0e7490",featured:true,condition:"Used",city:"Lahore",desc:"Fully electric, 528 km range, 800V fast charging — the future, today."}
];
function formatPKR(n){ if(typeof n!=="number"||isNaN(n)) return "PKR —"; if(n>=10000000) return "PKR "+(n/10000000).toFixed(2).replace(/\.?0+$/,"")+" Crore"; if(n>=100000) return "PKR "+(n/100000).toFixed(2).replace(/\.?0+$/,"")+" Lakh"; return "PKR "+n.toLocaleString("en-PK"); }
function formatKm(n){ return Number(n).toLocaleString("en-PK")+" km"; }
function escapeHtml(s){ return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function filterCars(cars,f){ f=f||{}; const q=(f.query||"").trim().toLowerCase();
  return cars.filter(c=>{
    if(q && !(c.brand+" "+c.model+" "+c.body+" "+c.city).toLowerCase().includes(q)) return false;
    if(f.brand && f.brand!=="All" && c.brand!==f.brand) return false;
    if(f.fuel && f.fuel!=="All" && c.fuel!==f.fuel) return false;
    if(f.transmission && f.transmission!=="All" && c.transmission!==f.transmission) return false;
    if(f.body && f.body!=="All" && c.body!==f.body) return false;
    if(f.maxPrice && c.price>Number(f.maxPrice)) return false;
    if(f.minPrice && c.price<Number(f.minPrice)) return false;
    if(f.maxMileage && c.mileage>Number(f.maxMileage)) return false;
    return true; }); }
function sortCars(cars,by){ const a=cars.slice();
  switch(by){ case "price-asc": a.sort((x,y)=>x.price-y.price); break;
    case "price-desc": a.sort((x,y)=>y.price-x.price); break;
    case "year-desc": a.sort((x,y)=>y.year-x.year); break;
    case "mileage-asc": a.sort((x,y)=>x.mileage-y.mileage); break;
    case "featured": a.sort((x,y)=>(y.featured-x.featured)||(x.price-y.price)); break;
    default: break; } return a; }
function getFeatured(cars){ return cars.filter(c=>c.featured); }
function getCarById(cars,id){ return cars.find(c=>c.id===Number(id))||null; }
function uniqueValues(cars,key){ return [...new Set(cars.map(c=>c[key]))].sort(); }
function monthlyEMI(price,downPct,years,annualRate){ const principal=price*(1-(downPct||0)/100); const r=(annualRate||0)/100/12; const n=(years||1)*12; if(r===0) return Math.round(principal/n); return Math.round(principal*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1)); }
function validateContact(d){ const errors={};
  if(!d.name||d.name.trim().length<3) errors.name="Please enter your full name (at least 3 characters).";
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((d.email||"").trim())) errors.email="Please enter a valid email address.";
  if(d.phone && !/^(\+92|0)?3\d{9}$/.test(d.phone.replace(/[\s-]/g,""))) errors.phone="Enter a valid Pakistani mobile number, e.g. 0300 1234567.";
  if(!d.message||d.message.trim().length<10) errors.message="Please write a message of at least 10 characters.";
  return {valid:Object.keys(errors).length===0,errors}; }
function carSVG(color,body){ const suv=(body==="SUV"||body==="Pickup"||body==="Crossover");
  const roof=suv?"M70 62 L95 34 Q98 28 108 28 L185 28 Q196 28 202 38 L218 62":"M78 62 L108 40 Q114 35 126 35 L172 35 Q184 35 194 46 L210 62";
  return `<svg viewBox="0 0 300 130" role="img" aria-label="Car illustration"><defs><linearGradient id="g${color.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="#0b1220" stop-opacity=".55"/></linearGradient></defs><ellipse cx="150" cy="112" rx="118" ry="9" fill="#000" opacity=".25"/><path d="${roof} L248 68 Q266 72 268 84 L268 94 Q268 100 260 100 L238 100 A24 24 0 0 0 190 100 L112 100 A24 24 0 0 0 64 100 L42 100 Q34 100 34 92 L36 78 Q38 68 54 65 Z" fill="url(#g${color.slice(1)})"/><path d="M112 44 L104 60 L146 60 L146 42 Z M156 42 L156 60 L198 60 L184 44 Z" fill="#dbeafe" opacity=".9"/><circle cx="88" cy="100" r="17" fill="#111827"/><circle cx="88" cy="100" r="8" fill="#d1d5db"/><circle cx="214" cy="100" r="17" fill="#111827"/><circle cx="214" cy="100" r="8" fill="#d1d5db"/><rect x="248" y="76" width="16" height="6" rx="3" fill="#fde68a"/><rect x="38" y="76" width="12" height="6" rx="3" fill="#fca5a5"/></svg>`; }
if(typeof module!=="undefined"&&module.exports){ module.exports={CARS,formatPKR,formatKm,escapeHtml,filterCars,sortCars,getFeatured,getCarById,uniqueValues,monthlyEMI,validateContact,carSVG}; }

/* ---------------- Browser UI ---------------- */
if(typeof document!=="undefined"){
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 let favs=[]; try{ favs=JSON.parse(localStorage.getItem("carvilla-favs")||"[]"); }catch(e){}
 const saveFavs=()=>{ try{localStorage.setItem("carvilla-favs",JSON.stringify(favs));}catch(e){} };
 function card(c){ const fav=favs.includes(c.id);
  return `<article class="card"><div class="card-media" style="background:linear-gradient(135deg,${c.color}22,#0b1220)">${carSVG(c.color,c.body)}<span class="badge">${c.year}</span>${c.featured?'<span class="badge gold">Featured</span>':""}<button class="fav ${fav?"on":""}" data-fav="${c.id}" aria-label="Save ${escapeHtml(c.brand+" "+c.model)} to favourites">${fav?"♥":"♡"}</button></div>
  <div class="card-body"><p class="muted small">${escapeHtml(c.brand)} · ${escapeHtml(c.body)} · ${escapeHtml(c.city)}</p><h3>${escapeHtml(c.brand+" "+c.model)}</h3>
  <ul class="specs"><li>⛽ ${c.fuel}</li><li>⚙ ${c.transmission}</li><li>🛣 ${formatKm(c.mileage)}</li><li>👥 ${c.seats} seats</li></ul>
  <div class="card-foot"><strong class="price">${formatPKR(c.price)}</strong><button class="btn small" data-view="${c.id}">View Details</button></div></div></article>`; }
 function renderFeatured(){ $("#featuredGrid").innerHTML=getFeatured(CARS).map(card).join(""); }
 function currentFilters(){ return {query:$("#searchInput").value,brand:$("#brandFilter").value,fuel:$("#fuelFilter").value,transmission:$("#transFilter").value,body:$("#bodyFilter").value,maxPrice:$("#priceFilter").value||null}; }
 function renderList(){ const list=sortCars(filterCars(CARS,currentFilters()),$("#sortSelect").value);
   $("#resultsCount").textContent=list.length+" car"+(list.length===1?"":"s")+" found";
   $("#carsGrid").innerHTML=list.length?list.map(card).join(""):`<div class="empty"><h3>No cars match your search</h3><p>Try widening the price range or clearing a filter.</p><button class="btn" id="emptyReset">Reset all filters</button></div>`;
   const r=$("#emptyReset"); if(r) r.onclick=resetFilters; }
 function resetFilters(){ ["searchInput"].forEach(id=>$("#"+id).value=""); ["brandFilter","fuelFilter","transFilter","bodyFilter"].forEach(id=>$("#"+id).value="All"); $("#priceFilter").value=""; $("#sortSelect").value="featured"; renderList(); }
 function openModal(id){ const c=getCarById(CARS,id); if(!c) return;
   $("#modalContent").innerHTML=`<div class="modal-media" style="background:linear-gradient(135deg,${c.color}33,#0b1220)">${carSVG(c.color,c.body)}</div>
   <p class="muted small">${c.brand} · ${c.body} · ${c.condition} · ${c.city}</p><h2>${escapeHtml(c.brand+" "+c.model)} (${c.year})</h2><p>${escapeHtml(c.desc)}</p>
   <table class="spec-table"><tr><th>Price</th><td>${formatPKR(c.price)} (${c.price.toLocaleString("en-PK")} PKR)</td></tr><tr><th>Engine</th><td>${c.engine}</td></tr><tr><th>Power</th><td>${c.power}</td></tr><tr><th>Fuel</th><td>${c.fuel}</td></tr><tr><th>Transmission</th><td>${c.transmission}</td></tr><tr><th>Mileage</th><td>${formatKm(c.mileage)}</td></tr><tr><th>Seats</th><td>${c.seats}</td></tr><tr><th>Year</th><td>${c.year}</td></tr></table>
   <div class="emi"><h3>Finance estimate</h3><label>Down payment <output id="downOut">30%</output><input type="range" id="downRange" min="10" max="80" value="30"></label>
   <label>Term <select id="termSelect"><option value="3">3 years</option><option value="5" selected>5 years</option><option value="7">7 years</option></select></label>
   <p>Estimated monthly instalment (18% p.a.): <strong id="emiOut"></strong></p></div>
   <div class="modal-actions"><a class="btn" href="#contact" id="enquireBtn">Enquire about this car</a><button class="btn ghost" data-fav="${c.id}">${favs.includes(c.id)?"♥ Saved":"♡ Save to favourites"}</button></div>`;
   const upd=()=>{ const d=+$("#downRange").value; $("#downOut").textContent=d+"%"; $("#emiOut").textContent=formatPKR(monthlyEMI(c.price,d,+$("#termSelect").value,18))+" / month"; };
   $("#downRange").oninput=upd; $("#termSelect").onchange=upd; upd();
   $("#enquireBtn").onclick=()=>{ closeModal(); const m=$("#message"); if(m) m.value=`Assalam-o-Alaikum, I am interested in the ${c.year} ${c.brand} ${c.model} listed at ${formatPKR(c.price)}. Please share more details.`; };
   $("#modal").hidden=false; document.body.style.overflow="hidden"; $("#modalClose").focus(); }
 function closeModal(){ $("#modal").hidden=true; document.body.style.overflow=""; }
 function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),3200); }
 document.addEventListener("DOMContentLoaded",()=>{
   const fill=(id,vals)=>{ $("#"+id).innerHTML='<option>All</option>'+vals.map(v=>`<option>${escapeHtml(v)}</option>`).join(""); };
   fill("brandFilter",uniqueValues(CARS,"brand")); fill("fuelFilter",uniqueValues(CARS,"fuel")); fill("transFilter",uniqueValues(CARS,"transmission")); fill("bodyFilter",uniqueValues(CARS,"body"));
   renderFeatured(); renderList();
   ["searchInput","brandFilter","fuelFilter","transFilter","bodyFilter","priceFilter","sortSelect"].forEach(id=>{ $("#"+id).addEventListener("input",renderList); $("#"+id).addEventListener("change",renderList); });
   $("#heroSearchBtn").onclick=()=>{ $("#searchInput").value=$("#heroSearch").value; renderList(); document.getElementById("cars").scrollIntoView({behavior:"smooth"}); };
   $("#heroSearch").addEventListener("keydown",e=>{ if(e.key==="Enter") $("#heroSearchBtn").click(); });
   $("#resetBtn").onclick=resetFilters;
   document.body.addEventListener("click",e=>{
     const v=e.target.closest("[data-view]"); if(v) openModal(v.dataset.view);
     const f=e.target.closest("[data-fav]"); if(f){ const id=+f.dataset.fav; favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id]; saveFavs(); renderFeatured(); renderList(); toast(favs.includes(id)?"Saved to favourites":"Removed from favourites"); }
   });
   $("#modalClose").onclick=closeModal; $("#modal").addEventListener("click",e=>{ if(e.target.id==="modal") closeModal(); });
   document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeModal(); });
   const nav=$("#navLinks"); $("#menuBtn").onclick=()=>nav.classList.toggle("open");
   nav.addEventListener("click",()=>nav.classList.remove("open"));
   $("#contactForm").addEventListener("submit",e=>{ e.preventDefault();
     const data={name:$("#name").value,email:$("#email").value,phone:$("#phone").value,message:$("#message").value};
     const {valid,errors}=validateContact(data);
     ["name","email","phone","message"].forEach(k=>{ const el=$("#err-"+k); if(el) el.textContent=errors[k]||""; $("#"+k).classList.toggle("invalid",!!errors[k]); });
     if(!valid){ toast("Please fix the highlighted fields."); return; }
     $("#formSuccess").hidden=false; $("#formSuccess").textContent=`Thank you, ${data.name.trim()}! Your enquiry has been received. Our team will contact you within one working day. (Demo form — no data leaves your browser.)`;
     e.target.reset(); toast("Enquiry sent successfully"); });
   $("#newsForm").addEventListener("submit",e=>{ e.preventDefault(); const em=$("#newsEmail").value.trim();
     if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){ toast("Please enter a valid email for the newsletter."); return; }
     toast("Subscribed! New arrivals will land in your inbox."); e.target.reset(); });
   const top=$("#toTop"); window.addEventListener("scroll",()=>top.classList.toggle("show",scrollY>600)); top.onclick=()=>scrollTo({top:0,behavior:"smooth"});
   $("#year").textContent=new Date().getFullYear();
 });
}
