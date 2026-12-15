(() => {
const pages = [
 [
  "about",
  "About Us",
  "About Us "
 ],
 [
  "application",
  "Applications",
  "Applications "
 ],
 [
  "ar/about",
  "About Us",
  "About Us "
 ],
 [
  "ar/application",
  "Applications",
  "Applications "
 ],
 [
  "ar/cases",
  "Project cases",
  "Project cases "
 ],
 [
  "ar/choosing-a-bakery-display-cabinet",
  "Choosing a cake display cabinet for a bakery",
  "Choosing a cake display cabinet for a bakery "
 ],
 [
  "ar/contact",
  "Contact us",
  "Contact us "
 ],
 [
  "ar/fresh-food-counters-on-the-production-floor",
  "Red fresh-food display counters",
  "Red fresh-food display counters "
 ],
 [
  "ar/glass-door-cabinets-in-a-continuous-row",
  "Glass-door cabinets arranged in a continuous row",
  "Glass-door cabinets arranged in a continuous row "
 ],
 [
  "ar/island-freezers-in-a-supermarket",
  "Island freezers in a supermarket frozen-food aisle",
  "Island freezers in a supermarket frozen-food aisle "
 ],
 [
  "ar/lhd-factory-and-oem-odm-production",
  "Inside LHD: Factory and OEM/ODM production",
  "Inside LHD: Factory and OEM/ODM production "
 ],
 [
  "ar/news",
  "News",
  "News "
 ],
 [
  "ar/planning-a-supermarket-frozen-aisle",
  "Planning a supermarket frozen aisle",
  "Planning a supermarket frozen aisle "
 ],
 [
  "ar/privacy-policy",
  "Privacy Policy",
  "Privacy Policy "
 ],
 [
  "ar/products",
  "Products",
  "Products "
 ],
 [
  "ar/products/air-curtain-cabinet",
  "خزانة ستارة هوائية",
  "Air curtain cabinet ACC-1000 ACC-1500 ACC-2000 ACC-2500 ACC-3000"
 ],
 [
  "ar/products/beverage-cabinet",
  "خزانة مشروبات",
  "Beverage cabinet JC-600 JJ-1200 JJ-1800"
 ],
 [
  "ar/products/cake-a6",
  "عرض كعك قوسي A6",
  "Arc type cake display A6 "
 ],
 [
  "ar/products/cake-a7",
  "خزانة عرض الكعك A7",
  "Cake display cabinet A7 "
 ],
 [
  "ar/products/combination-island-freezer",
  "مجمد جزيري مركب",
  "Combination island freezer SD-1850A SD-2100A SD-2500A"
 ],
 [
  "ar/products/commercial-upright-freezer",
  "مجمد تجاري عمودي",
  "Commercial upright freezer ZMR-2100 ZMR-2500 ZM-2100 ZM-2500"
 ],
 [
  "ar/products/curved-cake-display-cabinet",
  "خزانة عرض كعك منحنية",
  "Curved cake display cabinet A1-900 A1-1200 A1-1500 A1-1800"
 ],
 [
  "ar/products/four-door-stainless-steel-cabinet",
  "خزانة فولاذية بأربعة أبواب",
  "Four-door stainless steel cabinet S-QBSL-900S S-QBSL-900D S-QBSL-900C"
 ],
 [
  "ar/products/fresh-meat-cabinet",
  "خزانة عرض اللحوم الطازجة",
  "Fresh meat cabinet SH-1600 SH-2000 SH-2500"
 ],
 [
  "ar/products/front-flip-meat-cooler",
  "ثلاجة لحوم بغطاء أمامي",
  "Front-flip meat cooler E906-18 E906-25 E906-29"
 ],
 [
  "ar/products/glass-door-air-curtain-cabinet",
  "خزانة ستارة هوائية بأبواب زجاجية",
  "Glass-door air curtain cabinet ACC-1000 ACC-1500 ACC-2000 ACC-2500 ACC-3000"
 ],
 [
  "ar/products/ice-cream-b1",
  "مجمد آيس كريم B1",
  "Ice cream freezer B1 "
 ],
 [
  "ar/products/ice-cream-b2",
  "مجمد آيس كريم B2",
  "Ice cream freezer B2 "
 ],
 [
  "ar/products/ice-cream-freezer",
  "مجمد آيس كريم",
  "Ice cream freezer ICE-910 ICE-1180 ICE-1450"
 ],
 [
  "ar/products/master-slave",
  "خزانة مزدوجة",
  "Master-slave cabinet "
 ],
 [
  "ar/products/meat-cabinet-with-upper-lid",
  "خزانة لحوم بغطاء علوي",
  "Meat cabinet with upper lid F1500H F-2000H F-2500H"
 ],
 [
  "ar/products/meat-freshness-cooler",
  "ثلاجة عرض اللحوم",
  "Meat freshness cooler SS-1500 SSA-2000 SS-2500"
 ],
 [
  "ar/products/right-angle-cake-display-cabinet",
  "خزانة عرض كعك بزوايا قائمة",
  "Right-angle cake display cabinet A2-900 A2-1200 A2-1500 A2-1800"
 ],
 [
  "ar/products/stainless-single-door",
  "خزانة فولاذية بباب واحد",
  "Single-door stainless steel cabinet "
 ],
 [
  "ar/products/stainless-six-door",
  "خزانة فولاذية بستة أبواب",
  "Six-door stainless steel cabinet "
 ],
 [
  "ar/products/stainless-workbench",
  "طاولة عمل فولاذية",
  "Stainless steel workbench "
 ],
 [
  "ar/products/two-door-stainless-steel-cabinet",
  "خزانة فولاذية ببابين",
  "Two-door stainless steel cabinet S-QBSL-450C S-QBSL-450D S-QBSL-450S"
 ],
 [
  "ar/products/vertical-display-freezer",
  "مجمد عرض عمودي",
  "Vertical display freezer XJ-388 FC-DT126F FC-DT188F"
 ],
 [
  "ar/products/wine-cabinet",
  "خزانة نبيذ",
  "Wine cabinet "
 ],
 [
  "ar/refrigerated-workbench-kitchen-layout",
  "Where a refrigerated workbench fits in a commercial kitchen",
  "Where a refrigerated workbench fits in a commercial kitchen "
 ],
 [
  "cases",
  "Project cases",
  "Project cases "
 ],
 [
  "choosing-a-bakery-display-cabinet",
  "Choosing a cake display cabinet for a bakery",
  "Choosing a cake display cabinet for a bakery "
 ],
 [
  "contact",
  "Contact us",
  "Contact us "
 ],
 [
  "fresh-food-counters-on-the-production-floor",
  "Red fresh-food display counters",
  "Red fresh-food display counters "
 ],
 [
  "glass-door-cabinets-in-a-continuous-row",
  "Glass-door cabinets arranged in a continuous row",
  "Glass-door cabinets arranged in a continuous row "
 ],
 [
  "island-freezers-in-a-supermarket",
  "Island freezers in a supermarket frozen-food aisle",
  "Island freezers in a supermarket frozen-food aisle "
 ],
 [
  "lhd-factory-and-oem-odm-production",
  "Inside LHD: Factory and OEM/ODM production",
  "Inside LHD: Factory and OEM/ODM production "
 ],
 [
  "news",
  "News",
  "News "
 ],
 [
  "planning-a-supermarket-frozen-aisle",
  "Planning a supermarket frozen aisle",
  "Planning a supermarket frozen aisle "
 ],
 [
  "privacy-policy",
  "Privacy Policy",
  "Privacy Policy "
 ],
 [
  "products",
  "Products",
  "Products "
 ],
 [
  "products/air-curtain-cabinet",
  "Air curtain cabinet",
  "Air curtain cabinet ACC-1000 ACC-1500 ACC-2000 ACC-2500 ACC-3000"
 ],
 [
  "products/beverage-cabinet",
  "Beverage cabinet",
  "Beverage cabinet JC-600 JJ-1200 JJ-1800"
 ],
 [
  "products/cake-a6",
  "Arc type cake display A6",
  "Arc type cake display A6 "
 ],
 [
  "products/cake-a7",
  "Cake display cabinet A7",
  "Cake display cabinet A7 "
 ],
 [
  "products/combination-island-freezer",
  "Combination island freezer",
  "Combination island freezer SD-1850A SD-2100A SD-2500A"
 ],
 [
  "products/commercial-upright-freezer",
  "Commercial upright freezer",
  "Commercial upright freezer ZMR-2100 ZMR-2500 ZM-2100 ZM-2500"
 ],
 [
  "products/curved-cake-display-cabinet",
  "Curved cake display cabinet",
  "Curved cake display cabinet A1-900 A1-1200 A1-1500 A1-1800"
 ],
 [
  "products/four-door-stainless-steel-cabinet",
  "Four-door stainless steel cabinet",
  "Four-door stainless steel cabinet S-QBSL-900S S-QBSL-900D S-QBSL-900C"
 ],
 [
  "products/fresh-meat-cabinet",
  "Fresh meat cabinet",
  "Fresh meat cabinet SH-1600 SH-2000 SH-2500"
 ],
 [
  "products/front-flip-meat-cooler",
  "Front-flip meat cooler",
  "Front-flip meat cooler E906-18 E906-25 E906-29"
 ],
 [
  "products/glass-door-air-curtain-cabinet",
  "Glass-door air curtain cabinet",
  "Glass-door air curtain cabinet ACC-1000 ACC-1500 ACC-2000 ACC-2500 ACC-3000"
 ],
 [
  "products/ice-cream-b1",
  "Ice cream freezer B1",
  "Ice cream freezer B1 "
 ],
 [
  "products/ice-cream-b2",
  "Ice cream freezer B2",
  "Ice cream freezer B2 "
 ],
 [
  "products/ice-cream-freezer",
  "Ice cream freezer",
  "Ice cream freezer ICE-910 ICE-1180 ICE-1450"
 ],
 [
  "products/master-slave",
  "Master-slave cabinet",
  "Master-slave cabinet "
 ],
 [
  "products/meat-cabinet-with-upper-lid",
  "Meat cabinet with upper lid",
  "Meat cabinet with upper lid F1500H F-2000H F-2500H"
 ],
 [
  "products/meat-freshness-cooler",
  "Meat freshness cooler",
  "Meat freshness cooler SS-1500 SSA-2000 SS-2500"
 ],
 [
  "products/right-angle-cake-display-cabinet",
  "Right-angle cake display cabinet",
  "Right-angle cake display cabinet A2-900 A2-1200 A2-1500 A2-1800"
 ],
 [
  "products/stainless-single-door",
  "Single-door stainless steel cabinet",
  "Single-door stainless steel cabinet "
 ],
 [
  "products/stainless-six-door",
  "Six-door stainless steel cabinet",
  "Six-door stainless steel cabinet "
 ],
 [
  "products/stainless-workbench",
  "Stainless steel workbench",
  "Stainless steel workbench "
 ],
 [
  "products/two-door-stainless-steel-cabinet",
  "Two-door stainless steel cabinet",
  "Two-door stainless steel cabinet S-QBSL-450C S-QBSL-450D S-QBSL-450S"
 ],
 [
  "products/vertical-display-freezer",
  "Vertical display freezer",
  "Vertical display freezer XJ-388 FC-DT126F FC-DT188F"
 ],
 [
  "products/wine-cabinet",
  "Wine cabinet",
  "Wine cabinet "
 ],
 [
  "refrigerated-workbench-kitchen-layout",
  "Where a refrigerated workbench fits in a commercial kitchen",
  "Where a refrigerated workbench fits in a commercial kitchen "
 ]
];
const base = new URL('.',document.currentScript.src);
const ar = location.pathname.startsWith(base.pathname+'ar/');
const normalize = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const dialog = document.createElement('dialog');
dialog.setAttribute('aria-label',ar?'نتائج البحث':'Search results');
dialog.dir = ar?'rtl':'ltr';
dialog.style.cssText='position:fixed;inset:0;margin:auto;width:min(92vw,650px);max-height:76vh;padding:24px;border:0;border-radius:12px;color:#20242d;background:white;box-shadow:0 16px 60px #0005;overflow:auto;overscroll-behavior:contain';
dialog.setAttribute('data-lenis-prevent','');
document.body.append(dialog);
dialog.addEventListener('click',e=>{
 if(e.target.closest('a'))dialog.close();
});
window.addEventListener('submit',e=>{
 const form=e.target;
 if(!form.matches('form.dt_search-form'))return;
 e.preventDefault();
 e.stopImmediatePropagation();
 const input=form.querySelector('[name=s]');
 const query=input.value.trim();
 if(!normalize(query)){input.focus();return}
 const words=normalize(query).split(' ');
 const matches=pages.filter(([path,name,keywords])=>{
  if(path.startsWith('ar/')!==ar)return false;
  const text=normalize(name+' '+keywords+' '+path.split('/').pop());
  return words.every(word=>text.includes(word));
 });
 dialog.replaceChildren();
 const close=document.createElement('button');
 close.type='button';
 close.textContent='×';
 close.setAttribute('aria-label',ar?'إغلاق':'Close');
 close.style.cssText='float:inline-end;background:#ff5e14;color:white;border:0;border-radius:6px;font:24px/34px sans-serif;width:36px;cursor:pointer';
 close.onclick=()=>dialog.close();
 const heading=document.createElement('h2');
 heading.style.cssText='font-size:20px;line-height:1.5;margin:0 0 16px;overflow-wrap:anywhere';
 heading.textContent=(ar?'نتائج البحث':'Search results')+' ('+matches.length+') · '+query;
 dialog.append(close,heading);
 if(!matches.length)dialog.append(ar?'لا توجد نتائج. جرّب كلمة أخرى.':'No results. Try another keyword.');
 for(const [path,name] of matches){
  const link=document.createElement('a');
  link.href=new URL(path+'/',base);
  link.style.cssText='display:block;padding:13px 0;border-top:1px solid #ddd;font-weight:600';
  link.textContent=name;
  dialog.append(link);
 }
 dialog.showModal();
 dialog.scrollTop=0;
},true);
})();
