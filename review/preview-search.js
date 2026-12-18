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
  "ar/products/bar-counter-cabinet",
  "خزانة البار",
  "Bar Counter Cabinet MF-2 MF-3"
 ],
 [
  "ar/products/beverage-cabinet",
  "خزانة مشروبات",
  "Beverage cabinet JC-600 JJ-1200 JJ-1800"
 ],
 [
  "ar/products/cake-a6",
  "عرض كعك قوسي A6",
  "Arc type cake display A6 A6 A6"
 ],
 [
  "ar/products/cake-a7",
  "خزانة عرض الكعك A7",
  "Cake display cabinet A7 A7 A7"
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
  "ar/products/economic-display-cabinet-a",
  "خزانة عرض اقتصادية A",
  "Economic Display Cabinet A LC-290A LC-660A LC-1010A"
 ],
 [
  "ar/products/economic-display-cabinet-b",
  "خزانة عرض اقتصادية B",
  "Economic Display Cabinet B LC-290B LC-660B LC-1010B"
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
  "Ice cream freezer B1 0.9M 1.16M 1.45M 1.69M 2.0M 2.3M"
 ],
 [
  "ar/products/ice-cream-b2",
  "مجمد آيس كريم B2",
  "Ice cream freezer B2 1.0M 1.16M 1.32M"
 ],
 [
  "ar/products/ice-cream-freezer",
  "مجمد آيس كريم",
  "Ice cream freezer ICE-910 ICE-1180 ICE-1450"
 ],
 [
  "ar/products/marble-pizza-workbench",
  "طاولة بيتزا رخامية",
  "Marble Pizza Workbench Series PZ900/380"
 ],
 [
  "ar/products/master-slave",
  "خزانة مزدوجة",
  "Master-slave cabinet ZMR-2100 ZMR-2500 ZM-2100 ZM-2500 DCG-1200 DCG-1500 DCG-1800 DCG-2000"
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
  "ar/products/salad-330-glass",
  "طاولة سلطات 330 بغطاء زجاجي",
  "330 Series Glass Cover Tabletop Salad Cabinet VRX 900/330"
 ],
 [
  "ar/products/salad-330-steel",
  "طاولة سلطات 330 بغطاء فولاذي",
  "330 Series Steel Cover Tabletop Salad Cabinet VRX 900/330LID"
 ],
 [
  "ar/products/salad-380-glass",
  "طاولة سلطات 380 بغطاء زجاجي",
  "380 Series Glass Cover Tabletop Salad Cabinet VRX 900/380"
 ],
 [
  "ar/products/salad-380-steel",
  "طاولة سلطات 380 بغطاء فولاذي",
  "380 Series Steel Cover Tabletop Salad Cabinet VRX 900/380LID"
 ],
 [
  "ar/products/salad-bar",
  "طاولة السلطات",
  "Salad Bar S900 STD"
 ],
 [
  "ar/products/stainless-single-door",
  "خزانة فولاذية بباب واحد",
  "Single-door stainless steel cabinet S-QBSl-450CD S-QBSl-450DD S-QBSl-450SD"
 ],
 [
  "ar/products/stainless-six-door",
  "خزانة فولاذية بستة أبواب",
  "Six-door stainless steel cabinet S-QBSL-1350SD S-QBSL-1350DD S-QBSL-1350CD"
 ],
 [
  "ar/products/stainless-workbench",
  "طاولة عمل فولاذية",
  "Stainless steel workbench S-QBST-360SS S-QBST-360DD S-QBST-470SS S-QBST-470DD"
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
  "Wine cabinet JC-600 JJ-1200 JJ-1800 JCL-600 JJL-1200"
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
  "products/bar-counter-cabinet",
  "Bar Counter Cabinet",
  "Bar Counter Cabinet MF-2 MF-3"
 ],
 [
  "products/beverage-cabinet",
  "Beverage cabinet",
  "Beverage cabinet JC-600 JJ-1200 JJ-1800"
 ],
 [
  "products/cake-a6",
  "Arc type cake display A6",
  "Arc type cake display A6 A6 A6"
 ],
 [
  "products/cake-a7",
  "Cake display cabinet A7",
  "Cake display cabinet A7 A7 A7"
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
  "products/economic-display-cabinet-a",
  "Economic Display Cabinet A",
  "Economic Display Cabinet A LC-290A LC-660A LC-1010A"
 ],
 [
  "products/economic-display-cabinet-b",
  "Economic Display Cabinet B",
  "Economic Display Cabinet B LC-290B LC-660B LC-1010B"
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
  "Ice cream freezer B1 0.9M 1.16M 1.45M 1.69M 2.0M 2.3M"
 ],
 [
  "products/ice-cream-b2",
  "Ice cream freezer B2",
  "Ice cream freezer B2 1.0M 1.16M 1.32M"
 ],
 [
  "products/ice-cream-freezer",
  "Ice cream freezer",
  "Ice cream freezer ICE-910 ICE-1180 ICE-1450"
 ],
 [
  "products/marble-pizza-workbench",
  "Marble Pizza Workbench Series",
  "Marble Pizza Workbench Series PZ900/380"
 ],
 [
  "products/master-slave",
  "Master-slave cabinet",
  "Master-slave cabinet ZMR-2100 ZMR-2500 ZM-2100 ZM-2500 DCG-1200 DCG-1500 DCG-1800 DCG-2000"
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
  "products/salad-330-glass",
  "330 Series Glass Cover Tabletop Salad Cabinet",
  "330 Series Glass Cover Tabletop Salad Cabinet VRX 900/330"
 ],
 [
  "products/salad-330-steel",
  "330 Series Steel Cover Tabletop Salad Cabinet",
  "330 Series Steel Cover Tabletop Salad Cabinet VRX 900/330LID"
 ],
 [
  "products/salad-380-glass",
  "380 Series Glass Cover Tabletop Salad Cabinet",
  "380 Series Glass Cover Tabletop Salad Cabinet VRX 900/380"
 ],
 [
  "products/salad-380-steel",
  "380 Series Steel Cover Tabletop Salad Cabinet",
  "380 Series Steel Cover Tabletop Salad Cabinet VRX 900/380LID"
 ],
 [
  "products/salad-bar",
  "Salad Bar",
  "Salad Bar S900 STD"
 ],
 [
  "products/stainless-single-door",
  "Single-door stainless steel cabinet",
  "Single-door stainless steel cabinet S-QBSl-450CD S-QBSl-450DD S-QBSl-450SD"
 ],
 [
  "products/stainless-six-door",
  "Six-door stainless steel cabinet",
  "Six-door stainless steel cabinet S-QBSL-1350SD S-QBSL-1350DD S-QBSL-1350CD"
 ],
 [
  "products/stainless-workbench",
  "Stainless steel workbench",
  "Stainless steel workbench S-QBST-360SS S-QBST-360DD S-QBST-470SS S-QBST-470DD"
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
  "Wine cabinet JC-600 JJ-1200 JJ-1800 JCL-600 JJL-1200"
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
document.querySelectorAll('.dt_search-form').forEach(form=>{
 const panel=document.createElement('div');
 panel.className='preview-results';
 panel.setAttribute('aria-live','polite');
 panel.setAttribute('data-lenis-prevent','');
 panel.dir=ar?'rtl':'ltr';
 panel.style.cssText='position:absolute;inset-inline:1.5rem;top:calc(50% + 4rem);max-width:70rem;margin:auto;max-height:calc(50% - 5rem);padding:14px 20px;border-radius:6px;color:#20242d;background:white;overflow:auto;overscroll-behavior:contain;text-align:start;line-height:1.5;font-size:16px';
 panel.hidden=true;
 form.after(panel);
 form.addEventListener('input',()=>{panel.hidden=true});
 form.parentElement.querySelector('.dt_search-close')?.addEventListener('click',()=>{panel.hidden=true});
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
 const panel=form.nextElementSibling;
 panel.replaceChildren();
 const heading=document.createElement('div');
 heading.style.cssText='font-size:14px;color:#526072;font-weight:600;overflow-wrap:anywhere;margin-bottom:8px';
 heading.textContent=(ar?'نتائج البحث':'Search results')+' ('+matches.length+') · '+query;
 panel.append(heading);
 if(!matches.length)panel.append(ar?'لا توجد نتائج. جرّب كلمة أخرى.':'No results. Try another keyword.');
 for(const [path,name] of matches){
  const link=document.createElement('a');
  link.href=new URL(path+'/',base);
  link.style.cssText='display:block!important;position:static!important;width:auto!important;height:auto!important;line-height:1.5!important;white-space:normal!important;text-transform:none!important;color:#20242d;text-decoration:underline;text-decoration-color:#ff5e14;text-underline-offset:4px;padding:12px 0;border-top:1px solid #ddd;font-weight:600';
  link.textContent=name;
  panel.append(link);
 }
 panel.hidden=false;
 panel.scrollTop=0;
},true);
})();
