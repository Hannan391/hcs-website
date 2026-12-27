(()=>{"use strict";
const search=document.getElementById("tools-search");
const cards=[...document.querySelectorAll(".tools-card")];
const tabs=[...document.querySelectorAll("[data-tool-category]")];
let category="all";
function filter(){const q=(search?.value||"").trim().toLowerCase();cards.forEach(card=>{const text=(card.dataset.search||card.innerText).toLowerCase();const cat=card.dataset.category||"";card.hidden=!(text.includes(q)&&(category==="all"||cat===category));});}
search?.addEventListener("input",filter);
tabs.forEach(tab=>tab.addEventListener("click",()=>{category=tab.dataset.toolCategory||"all";tabs.forEach(t=>t.classList.toggle("active",t===tab));filter();}));
filter();
})();