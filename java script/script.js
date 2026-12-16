"use strict";
/* CarVilla marketplace app */
function fmtPKR(n){n=+n||0;if(n>=1e7)return"PKR "+(n/1e7).toFixed(2).replace(/\.?0+$/,"")+" Crore";if(n>=1e5)return"PKR "+(n/1e5).toFixed(2).replace(/\.?0+$/,"")+" Lakh";return"PKR "+n.toLocaleString("en-PK");}
function fmtFull(n){return"PKR "+(+n||0).toLocaleString("en-PK");}
function emiCalc(price,downPct,years,ratePct){var loan=price*(1-downPct/100),r=ratePct/1200,m=years*12;if(loan<=0||m<=0)return{monthly:0,loan:0,total:0};var monthly=r===0?loan/m:loan*r*Math.pow(1+r,m)/(Math.pow(1+r,m)-1);return{monthly:Math.round(monthly),loan:Math.round(loan),total:Math.round(monthly*m)};}
function carTitle(c){return c.make+" "+c.model+(c.variant?" "+c.variant:"")+" "+c.year;}
function filterCars(cars,f){return cars.filter(function(c){
  if(f.query){var q=f.query.toLowerCase(),hay=(c.make+" "+c.model+" "+(c.variant||"")+" "+c.city+" "+c.bodyType).toLowerCase();if(hay.indexOf(q)===-1)return false;}
  if(f.make&&c.make!==f.make)return false;
  if(f.city&&c.city!==f.city)return false;
  if(f.body&&c.bodyType!==f.body)return false;
  if(f.fuel&&c.fuel!==f.fuel)return false;
  if(f.trans&&c.transmission!==f.trans)return false;
  if(f.priceMin&&c.pricePKR<+f.priceMin)return false;
  if(f.priceMax&&c.pricePKR>+f.priceMax)return false;
  if(f.yearMin&&c.year<+f.yearMin)return false;
  if(f.yearMax&&c.year>+f.yearMax)return false;
  if(f.favOnly&&f.favs.indexOf(String(c.id))===-1)return false;
  return true;});}
function sortCars(cars,mode){var a=cars.slice();
  if(mode==="priceAsc")a.sort(function(x,y){return x.pricePKR-y.pricePKR;});
  else if(mode==="priceDesc")a.sort(function(x,y){return y.pricePKR-x.pricePKR;});
  else if(mode==="yearDesc")a.sort(function(x,y){return y.year-x.year;});
  else if(mode==="kmAsc")a.sort(function(x,y){return x.km-y.km;});
  return a;}
if(typeof module!=="undefined"&&module.exports){module.exports={fmtPKR:fmtPKR,emiCalc:emiCalc,filterCars:filterCars,sortCars:sortCars,carTitle:carTitle};}

if(typeof document!=="undefined"){
var $=function(id){return document.getElementById(id);};
var store={get:function(k,d){try{return JSON.parse(localStorage.getItem(k))||d;}catch(e){return d;}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
var favs=store.get("carvilla_favs",[]),compare=[],userCars=store.get("carvilla_my_ads",[]);
function allCars(){return userCars.concat(window.CARVILLA_CARS||[]);}
function toast(msg){var t=$("toast");t.textContent=msg;t.hidden=false;setTimeout(function(){t.hidden=true;},3200);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(ch){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];});}
function uniq(key){var seen={},out=[];allCars().forEach(function(c){if(c[key]&&!seen[c[key]]){seen[c[key]]=1;out.push(c[key]);}});return out.sort();}
function fillSelect(id,vals){var s=$(id);vals.forEach(function(v){var o=document.createElement("option");o.value=v;o.textContent=v;s.appendChild(o);});}

function cardHTML(c){
  var fav=favs.indexOf(String(c.id))>-1, cmp=compare.indexOf(String(c.id))>-1;
  return '<article class="car-card"><div class="car-photo"><img loading="lazy" src="'+esc(c.imageUrl)+'" alt="'+esc(carTitle(c))+'">'
  +'<button class="fav-heart'+(fav?" active":"")+'" data-fav="'+c.id+'" aria-label="Favourite">♥</button>'
  +'<span class="seller-tag">'+esc(c.sellerType||"Individual")+'</span></div>'
  +'<div class="car-body"><h3>'+esc(carTitle(c))+'</h3>'
  +'<div class="car-price">'+fmtPKR(c.pricePKR)+' <small>'+fmtFull(c.pricePKR)+'</small></div>'
  +'<div class="spec-row"><span>📅 '+c.year+'</span><span>🛣 '+Number(c.km).toLocaleString("en-PK")+' km</span><span>⛽ '+esc(c.fuel)+'</span><span>⚙ '+esc(c.transmission)+'</span><span>'+c.engineCC+' cc</span></div>'
  +'<div class="car-city">📍 '+esc(c.city)+' · '+esc(c.bodyType)+'</div>'
  +'<div class="card-actions"><button class="primary-btn" data-detail="'+c.id+'">View Details</button>'
  +'<label class="compare-check"><input type="checkbox" data-compare="'+c.id+'"'+(cmp?" checked":"")+'> Compare</label></div></div></article>';
}
function currentFilters(){return{query:$("fQuery").value.trim(),make:$("fMake").value,city:$("fCity").value,body:$("fBody").value,fuel:$("fFuel").value,trans:$("fTrans").value,priceMin:$("fPriceMin").value,priceMax:$("fPriceMax").value,yearMin:$("fYearMin").value,yearMax:$("fYearMax").value,favOnly:$("fFavOnly").checked,favs:favs};}
function render(){
  var list=sortCars(filterCars(allCars(),currentFilters()),$("sortSelect").value);
  $("carGrid").innerHTML=list.map(cardHTML).join("");
  $("emptyState").hidden=list.length>0;
  $("resultsCount").textContent=list.length+" car"+(list.length===1?"":"s")+" found";
  $("favCount").textContent=favs.length;
}
function renderBrands(){
  var counts={};allCars().forEach(function(c){counts[c.make]=(counts[c.make]||0)+1;});
  $("brandGrid").innerHTML=Object.keys(counts).sort().map(function(m){
    return '<button type="button" class="brand-card" data-brand="'+esc(m)+'"><span class="mono">'+esc(m[0])+'</span>'+esc(m)+'<small>'+counts[m]+' cars</small></button>';}).join("");
  var cars=allCars(),cities=uniq("city").length;
  $("heroStats").innerHTML="<div><strong>"+cars.length+"</strong><span>Cars Listed</span></div><div><strong>"+Object.keys(counts).length+"</strong><span>Brands</span></div><div><strong>"+cities+"</strong><span>Cities</span></div><div><strong>"+fmtPKR(Math.min.apply(null,cars.map(function(c){return c.pricePKR;})))+"</strong><span>Starting Price</span></div>";
}
function findCar(id){return allCars().filter(function(c){return String(c.id)===String(id);})[0];}
function openDetail(id){
  var c=findCar(id);if(!c)return;
  var e=emiCalc(c.pricePKR,30,3,18);
  var similar=allCars().filter(function(x){return x.id!==c.id&&(x.make===c.make||x.bodyType===c.bodyType);}).slice(0,3);
  var specs=[["Make",c.make],["Model",c.model],["Variant",c.variant||"—"],["Model Year",c.year],["Engine",c.engineCC+" cc"],["Fuel Type",c.fuel],["Transmission",c.transmission],["Body Type",c.bodyType],["Driven",Number(c.km).toLocaleString("en-PK")+" km"],["Colour",c.color||"—"],["Assembly",c.assembly||"Local"],["Registered In",c.registeredCity||c.city],["City",c.city],["Seller",c.sellerType||"Individual"]];
  $("detailContent").innerHTML='<div class="detail-grid"><div><div class="detail-photo"><img src="'+esc(c.imageUrl)+'" alt="'+esc(carTitle(c))+'"></div>'
  +'<p class="photo-credit">Photo: '+esc(c.imageCredit||"Wikimedia Commons")+' (representative photo of this model)</p>'
  +'<h3 style="margin-top:16px">Features</h3><ul class="feature-list">'+(c.features||[]).map(function(f){return"<li>"+esc(f)+"</li>";}).join("")+"</ul></div>"
  +'<div><h2>'+esc(carTitle(c))+'</h2><div class="detail-price">'+fmtPKR(c.pricePKR)+'</div><p>'+fmtFull(c.pricePKR)+' · 📍 '+esc(c.city)+'</p>'
  +'<p style="margin-top:10px">'+esc(c.description||"")+'</p>'
  +'<div class="seller-card"><strong>'+esc(c.sellerName||(c.sellerType==="Dealer"?"CarVilla Verified Dealer":"Private Seller"))+'</strong>'
  +'<span>Monthly installment from <b>'+fmtFull(e.monthly)+'</b> (30% down, 3 years)</span>'
  +'<a class="call" href="tel:'+esc((c.phone||"03001234567").replace(/[^0-9+]/g,""))+'">📞 Call Seller: '+esc(c.phone||"0300-1234567")+'</a>'
  +'<button type="button" class="ghost-btn" data-emi="'+c.pricePKR+'">Calculate EMI for this car</button></div></div></div>'
  +'<table class="specs-table">'+specs.map(function(s){return"<tr><th>"+s[0]+"</th><td>"+esc(s[1])+"</td></tr>";}).join("")+"</table>"
  +(similar.length?'<h3 style="margin-top:22px">Similar Cars</h3><div class="similar-grid">'+similar.map(cardHTML).join("")+"</div>":"");
  $("detailModal").hidden=false;document.body.style.overflow="hidden";
}
function closeModals(){$("detailModal").hidden=true;$("compareModal").hidden=true;document.body.style.overflow="";}
function renderCompareTray(){
  $("compareTray").hidden=compare.length===0;
  $("compareText").textContent=compare.length+" car"+(compare.length>1?"s":"")+" selected for compare";
}
function openCompare(){
  if(compare.length<2){toast("Select at least 2 cars to compare");return;}
  var cars=compare.map(findCar).filter(Boolean);
  var minPrice=Math.min.apply(null,cars.map(function(c){return c.pricePKR;}));
  var minKm=Math.min.apply(null,cars.map(function(c){return c.km;}));
  var rows=[["Price",function(c){return fmtPKR(c.pricePKR);},function(c){return c.pricePKR===minPrice;}],
    ["Year",function(c){return c.year;},null],["Driven",function(c){return Number(c.km).toLocaleString("en-PK")+" km";},function(c){return c.km===minKm;}],
    ["Engine",function(c){return c.engineCC+" cc";},null],["Fuel",function(c){return c.fuel;},null],
    ["Transmission",function(c){return c.transmission;},null],["Body Type",function(c){return c.bodyType;},null],
    ["City",function(c){return c.city;},null],["Features",function(c){return (c.features||[]).join(", ");},null]];
  $("compareContent").innerHTML='<div class="compare-scroll"><table class="compare-table"><tr><th></th>'
   +cars.map(function(c){return"<th><img src=\""+esc(c.imageUrl)+"\" alt=\""+esc(carTitle(c))+"\"><br>"+esc(carTitle(c))+"</th>";}).join("")+"</tr>"
   +rows.map(function(r){return"<tr><th>"+r[0]+"</th>"+cars.map(function(c){return'<td class="'+(r[2]&&r[2](c)?"best":"")+'">'+esc(r[1](c))+"</td>";}).join("")+"</tr>";}).join("")
   +"</table></div>";
  $("compareModal").hidden=false;document.body.style.overflow="hidden";
}
function updateEMI(){
  var price=+$("emiPrice").value||0,down=+$("emiDown").value,years=+$("emiYears").value,rate=+$("emiRate").value||0;
  $("emiDownOut").textContent=down+"%";
  var e=emiCalc(price,down,years,rate);
  $("emiMonthly").textContent=e.monthly?fmtFull(e.monthly):"—";
  $("emiDetail").textContent="Down payment "+fmtFull(price*down/100)+" · Loan "+fmtFull(e.loan)+" · "+years+" years @ "+rate+"%";
}
function renderMyAds(){
  $("myAds").innerHTML=userCars.length?("<h3>My Ads ("+userCars.length+")</h3>"+userCars.map(function(c){
    return '<div class="my-ad"><span>'+esc(carTitle(c))+"<br>"+fmtPKR(c.pricePKR)+'</span><button type="button" data-del-ad="'+c.id+'">Delete</button></div>';}).join("")):"";
}
function clearFilters(){["fQuery","fPriceMin","fPriceMax","fYearMin","fYearMax"].forEach(function(id){$(id).value="";});
  ["fMake","fCity","fBody","fFuel","fTrans"].forEach(function(id){$(id).value="";});$("fFavOnly").checked=false;render();}

document.addEventListener("DOMContentLoaded",function(){
  fillSelect("fMake",uniq("make"));fillSelect("fCity",uniq("city"));fillSelect("heroCity",uniq("city"));
  fillSelect("fBody",uniq("bodyType"));fillSelect("fFuel",uniq("fuel"));fillSelect("fTrans",uniq("transmission"));
  renderBrands();render();renderMyAds();updateEMI();
  ["fQuery","fMake","fCity","fBody","fFuel","fTrans","fPriceMin","fPriceMax","fYearMin","fYearMax","fFavOnly","sortSelect"].forEach(function(id){
    $(id).addEventListener("input",render);$(id).addEventListener("change",render);});
  $("clearFilters").addEventListener("click",clearFilters);
  $("emptyClear").addEventListener("click",clearFilters);
  $("heroSearch").addEventListener("submit",function(ev){ev.preventDefault();
    $("fQuery").value=$("heroQuery").value;$("fCity").value=$("heroCity").value;
    var b=+$("heroBudget").value;$("fPriceMax").value=b&&b<9e7?b:"";$("fPriceMin").value=b>=9e7?8500000:"";
    render();document.getElementById("listings").scrollIntoView({behavior:"smooth"});});
  $("navToggle").addEventListener("click",function(){var n=$("mainNav");n.classList.toggle("open");this.setAttribute("aria-expanded",n.classList.contains("open"));});
  $("favBtn").addEventListener("click",function(){$("fFavOnly").checked=true;render();document.getElementById("listings").scrollIntoView({behavior:"smooth"});});
  ["emiPrice","emiDown","emiYears","emiRate"].forEach(function(id){$(id).addEventListener("input",updateEMI);});
  $("compareOpen").addEventListener("click",openCompare);
  $("compareClear").addEventListener("click",function(){compare=[];renderCompareTray();render();});
  document.addEventListener("click",function(ev){
    var t=ev.target;
    var fav=t.closest("[data-fav]"),det=t.closest("[data-detail]"),brand=t.closest("[data-brand]"),
        search=t.closest("[data-search]"),emi=t.closest("[data-emi]"),del=t.closest("[data-del-ad]");
    if(t.closest("[data-close]"))closeModals();
    if(fav){var id=String(fav.getAttribute("data-fav")),i=favs.indexOf(id);
      if(i>-1)favs.splice(i,1);else{favs.push(id);toast("Added to favourites ♥");}
      store.set("carvilla_favs",favs);render();}
    if(det)openDetail(det.getAttribute("data-detail"));
    if(brand){clearFilters();$("fMake").value=brand.getAttribute("data-brand");render();document.getElementById("listings").scrollIntoView({behavior:"smooth"});}
    if(search){clearFilters();$("fQuery").value=search.getAttribute("data-search");render();}
    if(emi){$("emiPrice").value=emi.getAttribute("data-emi");updateEMI();closeModals();document.getElementById("finance").scrollIntoView({behavior:"smooth"});}
    if(del){userCars=userCars.filter(function(c){return String(c.id)!==del.getAttribute("data-del-ad");});
      store.set("carvilla_my_ads",userCars);renderMyAds();renderBrands();render();toast("Ad deleted");}
  });
  document.addEventListener("change",function(ev){
    var cb=ev.target.closest("[data-compare]");if(!cb)return;
    var id=String(cb.getAttribute("data-compare"));
    if(cb.checked){if(compare.length>=3){cb.checked=false;toast("You can compare up to 3 cars");return;}compare.push(id);}
    else compare=compare.filter(function(x){return x!==id;});
    renderCompareTray();
  });
  document.addEventListener("keydown",function(ev){if(ev.key==="Escape")closeModals();});
  $("sellForm").addEventListener("submit",function(ev){
    ev.preventDefault();
    var fd=new FormData(this),g=function(k){return String(fd.get(k)||"").trim();};
    var phone=g("phone").replace(/[^0-9]/g,"");
    var err="";
    if(!g("make")||!g("model"))err="Make and model are required.";
    else if(!g("year")||+g("year")<1980||+g("year")>2026)err="Enter a valid model year.";
    else if(!g("price")||+g("price")<50000)err="Enter a valid price in PKR.";
    else if(g("km")===""||+g("km")<0)err="Enter driven kilometres.";
    else if(!g("city"))err="City is required.";
    else if(!g("sellerName"))err="Your name is required.";
    else if(phone.length<10||phone.length>13)err="Enter a valid mobile number.";
    $("sellError").textContent=err;if(err)return;
    var same=allCars().filter(function(c){return c.make.toLowerCase()===g("make").toLowerCase()&&c.model.toLowerCase()===g("model").toLowerCase();})[0];
    var car={id:"u"+Date.now(),make:g("make"),model:g("model"),variant:g("variant"),year:+g("year"),pricePKR:+g("price"),km:+g("km"),
      fuel:g("fuel"),transmission:g("transmission"),engineCC:+g("engineCC")||0,bodyType:g("bodyType"),city:g("city"),
      color:g("color"),assembly:"Local",registeredCity:g("city"),features:["Seller listed"],description:g("description")||"Seller listed car. Contact for details.",
      sellerType:"Individual",sellerName:g("sellerName"),phone:g("phone"),
      imageUrl:same?same.imageUrl:"Assets/welcome/carvilla88bg.png",imageCredit:same?same.imageCredit:"CarVilla"};
    userCars.unshift(car);store.set("carvilla_my_ads",userCars);
    this.reset();renderMyAds();renderBrands();clearFilters();
    toast("Your ad is live in the listings 🎉");
    document.getElementById("listings").scrollIntoView({behavior:"smooth"});
  });
});
}
