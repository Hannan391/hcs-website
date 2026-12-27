(function(){
"use strict";
const BACKEND="https://script.google.com/macros/s/AKfycby-ILsCMUcD4_25OSwKAnAG7ajyjXbKfFmFxAmXTDfzxS3bvyWaZN2cJYrDKK7JJD55/exec";
const params=new URLSearchParams(location.search),id=params.get("id")||params.get("product")||"";
const root=document.getElementById("product-content");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const name=p=>p.ItemName||p.Title||"HCS Product";
const money=n=>Number(n||0).toLocaleString("en-PK");
function meta(key,content){let el=document.querySelector('meta[name="'+key+'"]');if(!el){el=document.createElement("meta");el.name=key;document.head.appendChild(el)}el.content=content}
function render(p){
 const title=name(p),description=String(p.SEODescription||p.MetaDescription||p.ProductDetails||p.Specifications||("Buy "+title+" from Hannan Computers & Printers, Bangla Chowk Mamukanjan. Check price, specifications and availability.")).replace(/\s+/g," ").slice(0,300);
 const slug=String(p.Slug||p.ProductSlug||"").trim();
 const canonical=location.origin+location.pathname+"?id="+encodeURIComponent(p.ID||id);
 document.title=(p.SEOTitle||p.MetaTitle||title+" Price in Pakistan | Hannan Computers & Printers").slice(0,65);
 meta("description",description);meta("robots","index,follow,max-image-preview:large");
 let link=document.querySelector('link[rel="canonical"]');if(!link){link=document.createElement("link");link.rel="canonical";document.head.appendChild(link)}link.href=canonical;
 const image=String(p.ImageURL||"").trim(),details=String(p.ProductDetails||p.Specifications||p.Description||"").split(/\n|•/).map(x=>x.trim()).filter(Boolean);
 const stock=String(p.StockStatus||"").toLowerCase(),available=!/out|sold|unavailable/.test(stock)&&Number(p.Quantity)!==0;
 root.innerHTML='<div>'+ (image?'<img class="product-seo-image" src="'+esc(image)+'" alt="'+esc(p.ImageAltText||("Product image of "+title))+'" loading="eager" decoding="async">':'<div class="product-seo-image"></div>')+'</div><section class="product-seo-copy"><span class="eyebrow">'+esc(p.Category||"HCS Product")+'</span><h1>'+esc(title)+'</h1><p class="product-seo-muted">Product Code: '+esc(p.ID||id)+' · Brand: '+esc(p.Brand||"HCS")+'</p><div class="product-seo-price">Rs '+money(p.Price)+'</div><p class="product-seo-status">'+(available?"In Stock":"Out of Stock")+'</p><h2>Product Description & Specifications</h2>'+(details.length?'<ul class="product-seo-specs">'+details.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>':'<p>Contact Hannan Computers & Printers for product specifications and availability.</p>')+'<div class="product-seo-actions"><a class="button primary" href="https://wa.me/923346395391?text='+encodeURIComponent("Assalam-o-Alaikum, I want details about "+title+" (Product Code: "+(p.ID||id)+").")+'" target="_blank" rel="noopener">WhatsApp Inquiry</a><a class="button" href="catalog.html">Back to Shop</a></div></section>';
 const schema={"@context":"https://schema.org/","@type":"Product",name:title,description:description,sku:String(p.ID||id),brand:{"@type":"Brand",name:String(p.Brand||"HCS")},image:image?[image]:undefined,offers:{"@type":"Offer",url:canonical,priceCurrency:"PKR",price:String(Number(p.Price||0)),availability:available?"https://schema.org/InStock":"https://schema.org/OutOfStock",seller:{"@type":"Organization",name:"Hannan Computers & Printers"}}};
 let script=document.getElementById("product-jsonld");if(!script){script=document.createElement("script");script.id="product-jsonld";script.type="application/ld+json";document.head.appendChild(script)}script.textContent=JSON.stringify(schema);
}
function find(data){const list=data&&data.products||[];const p=list.find(x=>String(x.ID)===String(id));if(p)render(p);else root.innerHTML='<div class="product-seo-status">Product not found. Please return to the <a href="catalog.html">Shop</a>.</div>'}
if(!id){root.innerHTML='<div class="product-seo-status">No product selected. Please browse the <a href="catalog.html">Shop</a>.</div>';return}
if(window.HCS_INLINE_DATA)find(window.HCS_INLINE_DATA);
window.hcsProductCallback=data=>{if(data&&!data.error)find(data)};
const s=document.createElement("script");s.src=BACKEND+"?api=public&callback=hcsProductCallback&_="+Date.now();s.onerror=()=>{if(!window.HCS_INLINE_DATA)root.innerHTML='<div class="product-seo-status">Product details could not be loaded. Please try again or contact us on WhatsApp.</div>'};document.body.appendChild(s);
})();