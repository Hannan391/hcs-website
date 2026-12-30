const CFG = {
  SELF_CONTAINED: true,
  BACKEND_URL: "https://script.google.com/macros/s/AKfycby-ILsCMUcD4_25OSwKAnAG7ajyjXbKfFmFxAmXTDfzxS3bvyWaZN2cJYrDKK7JJD55/exec",
  CONTACT_EMAIL: "hannancsofficial@gmail.com",
  WHATSAPP_NUMBER: "923346395391",
  SOCIAL_LINKS: {
    youtube: "https://www.youtube.com/@hannancs021",
    facebook: "https://web.facebook.com/hannancs",
    instagram: "https://www.instagram.com/hannancomputers",
    whatsapp: "https://whatsapp.com/channel/0029VaFbzpy2UPBMgZqZUQ1L",
    tiktok: "https://www.tiktok.com/@hannan_computers"
  }
};

(function(){
  "use strict";

  const PAGE=document.body.dataset.page||"home";
  let DATA={settings:{},services:[],jobs:[],downloads:[],products:[],schemes:[],education:[],knowledge:[]};
  let favourites=new Set(JSON.parse(localStorage.getItem("hcs-favourites")||"[]"));
  let cart=JSON.parse(localStorage.getItem("hcs-cart")||"[]");
  const catalogState={search:"",brand:"",stock:"",category:"",sort:"newest",view:localStorage.getItem("hcs-catalog-view")||"grid",savedOnly:false};
  const jobSearchState={query:"",department:"",category:"",location:""};

  const esc=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const cleanId=value=>String(value||"").replace(/[^a-zA-Z0-9_-]/g,"");
  const productName=p=>p?.ItemName||p?.Title||"HCS Product";
  const money=value=>Number(value||0).toLocaleString("en-PK");
  const postTime=item=>{
    const value=item.CreatedAt||item.AdDate||item.UploadedAt||item.Date||item.LastDate||item.PublishDate||0;
    const time=new Date(value).getTime();
    return Number.isFinite(time)&&time?time:idTimestamp(item.ID);
  };
  const idTimestamp=id=>{const text=String(id||""),epoch=text.match(/(?:^|\D)(1\d{12})(?:\D|$)/);if(epoch){const value=Number(epoch[1]);if(value>=946684800000&&value<=4102444800000)return value}const match=text.match(/(?:^|\D)((?:19|20)\d{6})(\d{6})?(?:\D|$)/);if(!match)return 0;const date=match[1],time=match[2]||"000000",hour=Number(time.slice(0,2)),minute=Number(time.slice(2,4)),second=Number(time.slice(4,6));if(hour>23||minute>59||second>59)return 0;const value=Date.UTC(Number(date.slice(0,4)),Number(date.slice(4,6))-1,Number(date.slice(6,8)),hour,minute,second),parsed=new Date(value);return parsed.getUTCFullYear()===Number(date.slice(0,4))&&parsed.getUTCMonth()===Number(date.slice(4,6))-1&&parsed.getUTCDate()===Number(date.slice(6,8))?value:0};
  const newestFirst=(a,b)=>postTime(b)-postTime(a);
  const currentData=data=>{const copy={...(data||{})};copy.jobs=[...(copy.jobs||[])].filter(job=>{const hasEpoch=Object.prototype.hasOwnProperty.call(job,"PublicHiddenFrom"),epoch=Number(job.PublicHiddenFrom);if(!hasEpoch||!Number.isFinite(epoch)||epoch<0)return !(job.LastDate||job.ExtendedDate);return epoch===0||Date.now()<epoch});return copy};
  const highlight=(value,query)=>{
    const tokens=String(query||"").trim().split(/\s+/).filter(Boolean).map(token=>token.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));
    if(!tokens.length)return esc(value);
    const pattern=new RegExp(`(${tokens.join("|")})`,"ig");
    return String(value||"").split(pattern).map((part,index)=>index%2?`<mark>${esc(part)}</mark>`:esc(part)).join("");
  };
  const socialMeta={
    youtube:{label:"YouTube",icon:"bi-youtube"},
    facebook:{label:"Facebook",icon:"bi-facebook"},
    instagram:{label:"Instagram",icon:"bi-instagram"},
    whatsapp:{label:"WhatsApp",icon:"bi-whatsapp"},
    tiktok:{label:"TikTok",icon:"bi-tiktok"}
  };

  function navLink(file,label,key){return `<a href="${file}" class="${PAGE===key?"active":""}">${label}</a>`}

  function renderLayout(){
    const header=document.getElementById("site-header");
    const footer=document.getElementById("site-footer");
    if(header)header.innerHTML=`
      <div class="top-strip"><div class="shell"><span>Hannan Computers & Printers - Bangla Chowk Mamukanjan</span><span><i class="bi bi-whatsapp"></i> 0334-6395391</span></div></div>
      <header class="site-header">
        <div class="shell nav-wrap">
          <a class="brand" href="index.html" aria-label="HCS home"><span class="brand-mark">HCS</span><span class="brand-copy"><b>Hannan Computers</b><small>& Printers</small></span></a>
          <nav class="desktop-nav" aria-label="Main navigation">${navLink("index.html","Home","home")}${navLink("services.html","Services","services")}${navLink("jobs.html","Jobs","jobs")}${navLink("downloads.html","Downloads","downloads")}${navLink("tools.html","Tools","tools")}${navLink("catalog.html","Shop","catalog")}${navLink("track-order.html","Track Order","track")}${navLink("contact.html","Contact","contact")}</nav>
          <div class="header-actions"><a class="saved-link" href="catalog.html?saved=1"><i class="bi bi-heart"></i> Saved <span data-saved-count>${favourites.size}</span></a><button class="menu-toggle" type="button" aria-expanded="false" aria-label="Open menu"><i class="bi bi-list"></i></button></div>
        </div>
        <nav class="mobile-nav" aria-label="Mobile navigation">${navLink("index.html","Home","home")}${navLink("services.html","Services","services")}${navLink("jobs.html","Jobs","jobs")}${navLink("downloads.html","Downloads","downloads")}${navLink("tools.html","Tools","tools")}${navLink("catalog.html","Shop","catalog")}${navLink("track-order.html","Track Order","track")}${navLink("contact.html","Contact","contact")}</nav>
      </header>`;
    if(footer)footer.innerHTML=`
      <footer class="site-footer">
        <div class="shell footer-main">
          <div class="footer-info">
            <a class="brand" href="index.html"><span class="brand-mark">HCS</span><span class="brand-copy"><b>Hannan Computers & Printers</b><small>Professional local services</small></span></a>
            <p>Printing, online applications, computer services, job information and quality products - managed professionally in Mamukanjan.</p>
            <div class="social-links" data-social-links></div>
            <div class="footer-links"><div><h3>Quick Links</h3><a href="services.html">Services</a><a href="jobs.html">Latest Jobs</a><a href="catalog.html">Product Catalog</a></div><div><h3>Contact</h3><span data-setting="address">Bangla Chowk Mamukanjan</span><span data-setting="phone">0334-6395391</span><a href="mailto:${esc(CFG.CONTACT_EMAIL||"hannancsofficial@gmail.com")}">${esc(CFG.CONTACT_EMAIL||"hannancsofficial@gmail.com")}</a></div></div>
          </div>
          <div class="footer-form-wrap">
            <h2>Contact Us</h2><p>This form sends your message directly to our email inbox.</p>
            <form class="contact-form" data-contact-form>
              <div class="form-row"><label>Name<input name="name" required maxlength="80" autocomplete="name" placeholder="Your name"></label><label>Phone<input name="phone" required maxlength="30" inputmode="tel" autocomplete="tel" placeholder="03xx xxxxxxx"></label></div>
              <label>Message<textarea name="message" required maxlength="2000" rows="4" placeholder="How can we help?"></textarea></label>
              <input type="hidden" name="subject" value="Website footer contact message"><input class="hp-field" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
              <button class="button gold" type="submit"><i class="bi bi-envelope"></i> Send to Email</button><p class="form-status" role="status"></p>
            </form>
          </div>
        </div>
        <div class="footer-bottom"><div class="shell"><span>© ${new Date().getFullYear()} HCS - Hannan Computers & Printers</span><span style="display:inline-flex;gap:12px;align-items:center;font-size:12px;font-weight:400"><a href="${esc(CFG.BACKEND_URL||"#")}" target="_blank" rel="noopener" style="font-size:12px;font-weight:400">Admin</a><a href="https://script.google.com/macros/s/AKfycbxsoXldiq5DZ1mmC0ivnKfj0-GVaSp9JRV3iyccYlBzBPR36STJJHq6qOUlnwJAeC8-LA/exec" target="_blank" rel="noopener noreferrer" style="font-size:12px;font-weight:400">POS</a></span></div></div>
      </footer>`;

    const toggle=document.querySelector(".menu-toggle");
    const mobile=document.querySelector(".mobile-nav");
    toggle?.addEventListener("click",()=>{const open=mobile.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.innerHTML=`<i class="bi ${open?"bi-x-lg":"bi-list"}"></i>`});
    document.querySelectorAll("[data-contact-form]").forEach(bindContactForm);
    renderSocialLinks();
  }

  function mergedSocialLinks(){
    const s=DATA.settings||{};
    const configured=CFG.SOCIAL_LINKS||{};
    return {
      youtube:s.YouTube||s.youtube||configured.youtube||"",
      facebook:s.Facebook||s.facebook||configured.facebook||"",
      instagram:s.Instagram||s.instagram||configured.instagram||"",
      whatsapp:s.WhatsAppChannel||s.whatsapp||configured.whatsapp||"",
      tiktok:s.TikTok||s.tiktok||configured.tiktok||""
    };
  }

  function safeSocialUrl(value){
    const text=String(value||"").trim();
    if(!text)return "";
    if(/^https?:\/\//i.test(text))return text;
    if(/^wa\.me\//i.test(text))return `https://${text}`;
    return `https://${text.replace(/^\/+/,"")}`;
  }

  function renderSocialLinks(){
    const links=mergedSocialLinks();
    document.querySelectorAll("[data-social-links]").forEach(container=>{
      container.innerHTML=Object.entries(socialMeta).map(([key,meta])=>{
        const url=safeSocialUrl(links[key]);
        return `<a class="social-link social-${key} ${url?"":"disabled"}" href="${esc(url||"#")}" ${url?'target="_blank" rel="noopener"':'aria-disabled="true" data-empty-social="true"'} title="${url?meta.label:meta.label+" link will be added soon"}"><i class="bi ${meta.icon}"></i><span>${meta.label}</span></a>`;
      }).join("");
    });
  }

  function bindContactForm(form){
    form.addEventListener("submit",async event=>{
      event.preventDefault();
      const status=form.querySelector(".form-status");
      const button=form.querySelector("button[type=submit]");
      const payload=new URLSearchParams(new FormData(form));
      payload.set("action","contact");payload.set("page",location.href);payload.set("recipient",CFG.CONTACT_EMAIL||"hannancsofficial@gmail.com");
      if(payload.get("company"))return;
      if(!CFG.BACKEND_URL||!CFG.BACKEND_URL.startsWith("http")){status.className="form-status error";status.textContent="Email service is not configured yet.";return}
      button.disabled=true;status.className="form-status";status.textContent="Sending your message...";
      try{
        await fetch(CFG.BACKEND_URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"application/x-www-form-urlencoded;charset=UTF-8"},body:payload.toString()});
        form.reset();status.className="form-status success";status.textContent="Message sent successfully by email. Thank you!";
      }catch(error){status.className="form-status error";status.textContent="Message could not be sent. Please try again."}
      finally{button.disabled=false}
    });
  }

  function remoteImage(url,size=640){
    const text=String(url||"").trim();
    const match=text.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/)||text.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    return match?`https://drive.google.com/thumbnail?id=${match[1]}&sz=w${size}`:text;
  }

  function localImage(item,group,field="ImageURL",size=640){
    if(CFG.SELF_CONTAINED)return remoteImage(item[field],size);
    const id=cleanId(item.ID);if(!id)return remoteImage(item[field],size);
    if(group==="services")return `assets/services/${id}-ImageURL.jpg`;
    if(group==="products")return `assets/products/${id}-ImageURL.jpg`;
    if(group==="jobs"&&field==="BannerURL")return `assets/jobs/${id}-BannerURL.jpg`;
    return remoteImage(item[field],size);
  }

  function imageButton(item,group,title,field="ImageURL",className="image-button"){
    const thumbnailSize=group==="jobs"?640:480;
    const thumbnail=localImage(item,group,field,thumbnailSize),fallback=remoteImage(item[field],thumbnailSize),fullImage=remoteImage(item[field],1600);
    if(!thumbnail)return `<div class="${className} placeholder-image"><span>HCS</span></div>`;
    return `<button class="${className}" type="button" data-lightbox-src="${esc(fullImage||thumbnail)}" data-lightbox-title="${esc(title)}" aria-label="Open complete image of ${esc(title)}"><img src="${esc(thumbnail)}" data-fallback="${esc(fallback)}" alt="${esc(title)}" loading="lazy" decoding="async" fetchpriority="low" width="640" height="420"><span class="image-hint"><i class="bi bi-arrows-fullscreen"></i> View & zoom</span></button>`;
  }

  const SAFE_BANNER_TAGS=["div","section","span","p","h1","h2","h3","strong","em","a","button","ul","ol","li","br"];
  const BLOCKED_BANNER_CONTAINERS=["script","style","iframe","form","object","svg","math","template","picture","video","audio","canvas","noscript","xmp","plaintext","textarea","title"];
  const BLOCKED_BANNER_VOID_TAGS=["base","embed","img","link","meta","source"];
  const SAFE_BANNER_CSS=["color","background","background-color","padding","margin","border","border-radius","text-align","font-size","font-weight","line-height","width","max-width","height","min-height","display","gap","justify-content","align-items"];
  const SAFE_BANNER_CSS_FUNCTIONS=["rgb","rgba","hsl","hsla","linear-gradient","radial-gradient","repeating-linear-gradient","repeating-radial-gradient","calc","min","max","clamp"];

  function decodeBannerEntities(value){
    return String(value||"").replace(/&#(?:x([0-9a-f]+)|(\d+));?/gi,(match,hex,decimal)=>{
      const code=parseInt(hex||decimal,hex?16:10);
      return isNaN(code)||code<1||code>1114111?"":String.fromCodePoint(code);
    }).replace(/&(amp|quot|apos|lt|gt|colon|tab|newline);/gi,(match,name)=>({amp:"&",quot:'"',apos:"'",lt:"<",gt:">",colon:":",tab:"\t",newline:"\n"})[name.toLowerCase()]);
  }

  function safeBannerUrl(value){
    const text=decodeBannerEntities(value).trim();
    if(!text)return "";
    if(text.length>1000)return "";
    return /^https?:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::\d{1,5})?(?:[/?#]|$)/i.test(text)&&!/[\s\\]/.test(text)?text:"";
  }

  function sanitizeBannerClass_(value){
    return String(value||"").split(/\s+/).filter(token=>/^[a-z0-9_-]{1,80}$/i.test(token)).slice(0,20).join(" ");
  }

  function safeBannerCssValue_(value){
    if(!value||value.length>300||/url|expression|javascript|@import|[\\\u0000-\u001f\u007f]|\/\*|\*\//i.test(value))return false;
    const functions=String(value).match(/[a-z_-][a-z0-9_-]*\s*\(/gi)||[];
    return functions.every(name=>SAFE_BANNER_CSS_FUNCTIONS.indexOf(name.replace(/\s*\($/,"").toLowerCase())>=0);
  }

  function sanitizeBannerStyle_(value){
    const declarations=[];
    String(value||"").split(";").forEach(declaration=>{
      const colon=declaration.indexOf(":");
      if(colon<1)return;
      const property=declaration.slice(0,colon).trim().toLowerCase(),cssValue=decodeBannerEntities(declaration.slice(colon+1)).trim();
      if(SAFE_BANNER_CSS.indexOf(property)<0||!safeBannerCssValue_(cssValue))return;
      declarations.push(property+": "+cssValue);
    });
    return declarations.join("; ");
  }

  function bannerTagEnd_(source,start){
    let quote="";
    for(let index=start;index<source.length;index++){
      const character=source.charAt(index);
      if(quote){if(character===quote)quote="";continue}
      if(character==='"'||character==="'"){quote=character;continue}
      if(character===">")return index;
    }
    return -1;
  }

  function removeBlockedBannerElements_(value){
    const containers=BLOCKED_BANNER_CONTAINERS.join("|");
    const paired=new RegExp("<\\s*("+containers+")\\b[^>]*>[\\s\\S]*?(?:<\\s*\\/\\s*\\1\\s*>|$)","gi");
    let previous;
    do{previous=value;value=value.replace(paired,"")}while(value!==previous);
    const blocked=containers+"|"+BLOCKED_BANNER_VOID_TAGS.join("|");
    return value.replace(new RegExp("<\\s*\\/?\\s*(?:"+blocked+")\\b[^>]*>","gi"),"");
  }

  function bannerAttributes_(source){
    const attributes={},pattern=/([^\s=\/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let match;
    while((match=pattern.exec(source))){
      const name=String(match[1]||"").toLowerCase();
      if(["class","style","href","target","rel"].indexOf(name)<0||attributes[name]!==undefined)continue;
      attributes[name]=decodeBannerEntities(match[2]!==undefined?match[2]:match[3]!==undefined?match[3]:match[4]!==undefined?match[4]:"");
    }
    return attributes;
  }

  function sanitizeBannerTag_(source){
    const closing=source.match(/^\s*\/\s*([a-z][a-z0-9]*)\s*$/i);
    if(closing){const tag=closing[1].toLowerCase();return SAFE_BANNER_TAGS.indexOf(tag)>=0&&tag!=="br"?"</"+tag+">":""}
    const opening=source.match(/^\s*([a-z][a-z0-9]*)([\s\S]*?)\/?\s*$/i);
    if(!opening)return "";
    const tag=opening[1].toLowerCase();
    if(SAFE_BANNER_TAGS.indexOf(tag)<0)return "";
    const attributes=bannerAttributes_(opening[2]),rendered=[];
    if(attributes["class"]){
      const className=sanitizeBannerClass_(attributes["class"]);
      if(className)rendered.push('class="'+esc(className)+'"');
    }
    if(attributes.style){
      const style=sanitizeBannerStyle_(attributes.style);
      if(style)rendered.push('style="'+esc(style)+'"');
    }
    if(tag==="a"){
      const href=safeBannerUrl(attributes.href||"");
      if(href)rendered.push('href="'+esc(href)+'"');
      rendered.push('target="_blank"','rel="noopener noreferrer"');
    }
    return "<"+tag+(rendered.length?" "+rendered.join(" "):"")+">";
  }

  function sanitizeBannerHtml(html){
    const original=String(html||"").trim();
    if(!original)return "";
    let source=original.slice(0,12000).replace(/<!--[\s\S]*?(?:-->|$)/g,"");
    source=removeBlockedBannerElements_(source);
    let output="",index=0;
    while(index<source.length){
      const open=source.indexOf("<",index);
      if(open<0){output+=source.slice(index);break}
      output+=source.slice(index,open);
      const end=bannerTagEnd_(source,open+1);
      if(end<0){output+="&lt;"+source.slice(open+1);break}
      output+=sanitizeBannerTag_(source.slice(open+1,end));
      index=end+1;
    }
    return output.trim();
  }

  function safeBannerDocument(html){
    const body=sanitizeBannerHtml(html);
    return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-src 'none'; connect-src 'none'"><style>html,body{margin:0;padding:0;height:100%;background:#edf3f9;color:#0b223d;font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}body{overflow:auto}.banner-shell{box-sizing:border-box;min-height:100%;padding:14px}</style></head><body><div class="banner-shell">${body}</div></body></html>`;
  }

  function xmlSafeBannerHtml_(html){
    const sanitized=sanitizeBannerHtml(html),stack=[];
    return (sanitized.match(/<[^>]*>|[^<]+/g)||[]).map(part=>{
      if(part.charAt(0)!=="<"){
        const entities={nbsp:"&#160;",copy:"©",reg:"®",trade:"™",ndash:"–",mdash:"—",hellip:"…",bull:"•",middot:"·",laquo:"«",raquo:"»",euro:"€",pound:"£",yen:"¥",cent:"¢"};
        return part.replace(/&([a-z]+);/gi,(match,name)=>entities[name.toLowerCase()]||match).replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/gi,"&amp;");
      }
      const closing=part.match(/^<\/([a-z0-9]+)>$/i);
      if(closing){
        const tag=closing[1].toLowerCase(),position=stack.lastIndexOf(tag);
        if(position<0)return "";
        return stack.splice(position).reverse().map(open=>`</${open}>`).join("");
      }
      const opening=part.match(/^<([a-z0-9]+)/i),tag=opening?opening[1].toLowerCase():"";
      if(!tag)return "";
      if(tag==="br")return "<br/>";
      stack.push(tag);
      return part;
    }).join("")+stack.reverse().map(tag=>`</${tag}>`).join("");
  }

  function bannerSvgDataUrl(html,title){
    const body=xmlSafeBannerHtml_(html);
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1576" viewBox="0 0 1200 788"><title>${esc(title||"HCS Banner")}</title><foreignObject width="1200" height="788"><div xmlns="http://www.w3.org/1999/xhtml" style="box-sizing:border-box;width:1200px;height:788px;overflow:hidden;background:#edf3f9;color:#0b223d;font-family:Arial,sans-serif">${body}</div></foreignObject></svg>`;
    return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
  }

  function visualMedia(item,group,title,imageField="ImageURL",htmlField="ImageHTML",className="image-button"){
    const image=String(item?.[imageField]||"").trim();
    const html=String(item?.[htmlField]||"").trim();
    if(image)return imageButton(item,group,title,imageField,className);
    if(!html)return imageButton(item,group,title,imageField,className);
    const fileName=(String(title||"hcs-banner").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"hcs-banner")+"-hd.svg";
    return `<div class="html-media"><iframe class="html-visual ${esc(className)}" sandbox="allow-popups" loading="lazy" title="${esc(title)}" srcdoc="${esc(safeBannerDocument(html))}"></iframe><a class="html-download" href="${esc(bannerSvgDataUrl(html,title))}" download="${esc(fileName)}"><i class="bi bi-download"></i> Download HD</a></div>`;
  }

  function serviceCard(item){
    const title=item.Title||"HCS Service";
    const group=serviceGroup(title);
    return `<article class="content-card service-card compact-service-card" data-service-group="${group}">${serviceIconVisual(title)}<div class="card-body"><h3>${esc(title)}</h3><p>${esc(item.Description||"Professional service by HCS.")}</p><a class="service-explore" href="${waUrl(item.WhatsAppText||`Mujhe ${title} ki details chahiye.`)}" target="_blank" rel="noopener">Explore <i class="bi bi-arrow-right"></i></a></div><a class="service-arrow" href="${waUrl(item.WhatsAppText||`Mujhe ${title} ki details chahiye.`)}" target="_blank" rel="noopener" aria-label="Explore ${esc(title)}"><i class="bi bi-chevron-right"></i></a></article>`;
  }

  function serviceGroup(title){
    const text=String(title||"").toLowerCase();
    if(/job|education|student|staff/.test(text))return "education";
    if(/computer|software|windows|hardware|development|marketing/.test(text))return "computer";
    if(/fbr|tax|govt|scheme|online|excise|token/.test(text))return "government";
    return "printing";
  }

  function serviceIconVisual(title){
    const text=String(title||"").toLowerCase();
    const rules=[[/photo studio|studio/,"camera"],[/computer/,"pc-display"],[/software|windows|hardware/,"windows"],[/job|educational/,"briefcase"],[/fbr|tax/,"calculator"],[/govt|scheme/,"bank"],[/online apply/,"send-check"],[/online/,"globe"],[/panaflex/,"easel"],[/wedding/,"envelope-heart"],[/visiting/,"person-vcard"],[/stamp/,"patch-check"],[/brochure/,"file-earmark-richtext"],[/sticker/,"sticky"],[/staff/,"person-badge"],[/student/,"mortarboard"],[/pvc|fee card/,"credit-card"],[/scanning/,"upc-scan"],[/toner/,"printer-fill"],[/excise/,"car-front"],[/token/,"receipt"],[/binding/,"journal-bookmark"],[/cv/,"file-person"],[/composing/,"keyboard"],[/development/,"code-square"],[/marketing/,"megaphone"],[/print|photocop/,"printer"]];
    const icon=(rules.find(([pattern])=>pattern.test(text))||[,"gear-wide-connected"])[1];
    return `<div class="service-icon-visual" aria-hidden="true"><span class="service-icon-orbit"></span><i class="bi bi-${icon}"></i></div>`;
  }

  function waUrl(message){return `https://wa.me/${encodeURIComponent(String(CFG.WHATSAPP_NUMBER||"923346395391").replace(/\D/g,""))}?text=${encodeURIComponent(message||"")}`}

  function jobShareUrl(job){
    const id=String(job?.ID||"");
    if(CFG.BACKEND_URL&&CFG.BACKEND_URL.startsWith("http"))return `${CFG.BACKEND_URL}${CFG.BACKEND_URL.includes("?")?"&":"?"}share=job&id=${encodeURIComponent(id)}`;
    return new URL(`jobs.html?job=${encodeURIComponent(id)}#job-${cleanId(id)}`,location.href).href;
  }

  function jobShareText(job){
    const title=job.Title||"Job Opportunity",lastDate=job.ExtendedDate||job.LastDate||"Not specified";
    return `*${title}*\n${job.Department?`Department: ${job.Department}\n`:""}${job.Location?`Location: ${job.Location}\n`:""}Last Date: ${lastDate}\n\nComplete job details:`;
  }

  function shareJobWhatsApp(id){
    const job=(DATA.jobs||[]).find(item=>String(item.ID)===String(id));if(!job)return;
    window.open(`https://wa.me/?text=${encodeURIComponent(`${jobShareText(job)}\n${jobShareUrl(job)}`)}`,"_blank","noopener");
  }

  async function shareJob(id){
    const job=(DATA.jobs||[]).find(item=>String(item.ID)===String(id));if(!job)return;
    const url=jobShareUrl(job),text=jobShareText(job);
    if(navigator.share){try{await navigator.share({title:job.Title||"HCS Job Opportunity",text,url});return}catch(error){if(error?.name==="AbortError")return}}
    try{await navigator.clipboard.writeText(`${text}\n${url}`);toast("Job details and link copied. You can share them anywhere.")}
    catch(error){window.prompt("Copy this job link:",url)}
  }

  function productCard(item){
    const title=productName(item),saved=favourites.has(String(item.ID)),stock=isInStock(item),isNew=isNewArrival(item);
    return `<article class="product-card" data-product-id="${esc(item.ID)}">
      <button class="favourite-button ${saved?"saved":""}" type="button" data-favourite="${esc(item.ID)}" aria-label="${saved?"Remove from":"Save to"} favourites"><i class="bi ${saved?"bi-heart-fill":"bi-heart"}"></i></button>
      <div class="product-badges">${isNew?'<span class="badge new">New Arrival</span>':""}<span class="badge">${esc(item.Category||"Product")}</span></div>
      ${visualMedia(item,"products",title,"ImageURL","ImageHTML","product-image")}
      <div class="product-body"><span class="product-code">Product Code: ${esc(item.ID||"N/A")}</span><h3>${esc(title)}</h3><a class="product-seo-link" href="product.html?id=${encodeURIComponent(item.ID||"")}" aria-label="View ${esc(title)} product page">View product page <i class="bi bi-arrow-up-right"></i></a><div class="product-brand"><i class="bi bi-award"></i> ${esc(item.Brand||"HCS")} <span class="product-separator">·</span> ${esc(item.Category||"Product")}</div><div class="price-row"><span class="price">Rs ${money(item.Price)}</span><span class="stock ${stock?"":"out"}">${stock?"In Stock":"Out of Stock"}</span></div>
      <div class="product-actions"><button class="button primary small" type="button" data-details="${esc(item.ID)}"><i class="bi bi-eye"></i><span>View Details</span></button><button class="button small" type="button" data-add-cart="${esc(item.ID)}"><i class="bi bi-cart-plus"></i><span>Add to Cart</span></button><button class="button small" type="button" data-order-now="${esc(item.ID)}"><i class="bi bi-bag-check"></i><span>Order Now</span></button><button class="icon-button" type="button" data-share-product="${esc(item.ID)}" aria-label="Share product"><i class="bi bi-share"></i><span>Share</span></button></div></div>
    </article>`;
  }

  function isInStock(item){
    const status=String(item.StockStatus||"").toLowerCase();
    if(/out|unavailable|sold/.test(status)||Number(item.Quantity)===0)return false;
    return true;
  }

  function isNewArrival(item){
    if(!item.CreatedAt)return false;
    const created=new Date(item.CreatedAt);if(Number.isNaN(created.getTime()))return false;
    return (Date.now()-created.getTime())/(86400000)<=60;
  }

  async function loadData(){
    // The Shop must never display an old browser snapshot while waiting for live stock.
    // Other pages may still use the cache for a faster first paint.
    if(PAGE==="catalog"){
      DATA={settings:{},services:[],jobs:[],downloads:[],products:[],schemes:[],education:[],knowledge:[]};
      const grid=document.getElementById("products-grid");
      const count=document.getElementById("product-count");
      if(grid)grid.innerHTML='<div class="hcs-shop-loader" role="status" aria-live="polite"><span class="hcs-loader-ring" aria-hidden="true"></span><strong>Getting the latest products</strong><span class="hcs-loader-sub">Please wait while we update the shop...</span><span class="hcs-loader-track" aria-hidden="true"><span></span></span><span class="hcs-loader-dots" aria-hidden="true"><i></i><i></i><i></i></span></div>';
      if(count)count.textContent="Loading products...";
      if(CFG.BACKEND_URL&&CFG.BACKEND_URL.startsWith("http"))loadRemoteData();
      else if(grid)grid.innerHTML='<div class="empty-state"><p>Shop data service is not configured.</p></div>';
      return;
    }
    const cached=window.HCSDataCache?.read();
    if(cached){
      DATA=currentData(cached);renderPage();applySettings();
    }else if(window.HCS_INLINE_DATA){
      DATA=currentData(window.HCS_INLINE_DATA);renderPage();applySettings();
    }else{
      try{
        const response=await fetch("data/live-data.json",{cache:"no-store"});
        if(response.ok){DATA=currentData(await response.json());renderPage();applySettings()}
        else renderPage();
      }catch(error){renderPage()}
    }
    if(CFG.BACKEND_URL&&CFG.BACKEND_URL.startsWith("http"))loadRemoteData();
  }

  function loadRemoteData(){
    const script=document.createElement("script");
    let finished=false;
    const finish=()=>{if(finished)return;finished=true;script.remove();};
    window.hcsDataCallback=data=>{
      if(finished)return;
      if(data&&!data.error){
        window.HCSDataCache?.write(data);
        DATA=currentData(data);renderPage();applySettings();
      }else if(PAGE==="catalog"){
        const grid=document.getElementById("products-grid");
        if(grid)grid.innerHTML='<div class="empty-state"><p>Latest products could not be loaded. Please refresh the page.</p></div>';
      }
      finish();
    };
    const api=PAGE==="catalog"?"shop":"public";
    script.src=`${CFG.BACKEND_URL}${CFG.BACKEND_URL.includes("?")?"&":"?"}api=${api}&callback=hcsDataCallback&_=${Date.now()}`;
    script.onerror=()=>{
      if(PAGE==="catalog"){
        const grid=document.getElementById("products-grid");
        if(grid)grid.innerHTML='<div class="empty-state"><p>Shop is temporarily unavailable. Please refresh in a moment.</p></div>';
      }
      finish();
    };
    document.body.appendChild(script);
    setTimeout(()=>{
      if(finished)return;
      if(PAGE==="catalog"){
        const grid=document.getElementById("products-grid");
        if(grid)grid.innerHTML='<div class="empty-state"><p>Loading is taking longer than usual. Please refresh in a moment.</p></div>';
      }
      finish();
    },45000);
  }

  function applySettings(){
    const s=DATA.settings||{};
    document.querySelectorAll('[data-setting="address"]').forEach(el=>el.textContent=s.address||s.Address||"Bangla Chowk Mamukanjan");
    document.querySelectorAll('[data-setting="phone"]').forEach(el=>el.textContent=s.phone||s.Phone||"0334-6395391");
    renderSocialLinks();
  }

  function renderPage(){
    if(PAGE==="home")renderHome();
    if(PAGE==="services")renderServices();
    if(PAGE==="jobs")renderJobs();
    if(PAGE==="knowledge")renderKnowledge();
    if(PAGE==="schemes")renderUpdates("schemes","schemes-content");
    if(PAGE==="education")renderUpdates("education","education-content");
    if(PAGE==="downloads")renderDownloads();
    if(PAGE==="catalog")renderCatalog();
  }

  function renderHome(){
    const services=document.getElementById("home-services");
    const homeServices=[...(DATA.services||[])].sort(newestFirst).slice(0,3);
    if(services)services.innerHTML=homeServices.map(serviceCard).join("")||empty("Services will appear here soon.","bi-grid");
    const product=document.getElementById("home-product");
    const homeProducts=[...(DATA.products||[])].sort(newestFirst);
    if(product)product.innerHTML=homeProducts.length?productCard(homeProducts[0]):empty("Products will appear here soon.","bi-bag");
  }

  function renderServices(){
    const grid=document.getElementById("services-grid"),input=document.getElementById("service-search"),tabs=document.getElementById("service-category-tabs");if(!grid)return;
    let active=tabs?.querySelector?.("[data-service-filter].active")?.dataset.serviceFilter||"all";
    const draw=()=>{const q=String(input?.value||"").trim().toLowerCase();const rows=[...(DATA.services||[])].sort(newestFirst).filter(x=>(active==="all"||serviceGroup(x.Title)===active)&&[x.Title,x.Category,x.Description].join(" ").toLowerCase().includes(q));grid.innerHTML=rows.map(serviceCard).join("")||empty("No matching services found.","bi-search");document.getElementById("service-count").textContent=`${rows.length} service${rows.length===1?"":"s"}`};
    if(tabs&&!tabs.dataset.bound){tabs.addEventListener("click",event=>{const button=event.target.closest("[data-service-filter]");if(!button)return;active=button.dataset.serviceFilter;tabs.querySelectorAll("[data-service-filter]").forEach(item=>item.classList.toggle("active",item===button));draw()});tabs.dataset.bound="1"}
    if(input&&!input.dataset.bound){input.addEventListener("input",draw);input.dataset.bound="1"}draw();
  }

  function renderJobs(){
    const list=document.getElementById("jobs-list"),input=document.getElementById("job-search");if(!list)return;
    const filters={department:document.getElementById("job-department-filter"),category:document.getElementById("job-category-filter"),location:document.getElementById("job-location-filter")};
    Object.entries(filters).forEach(([key,select])=>{if(!select)return;const current=jobSearchState[key];const field=key[0].toUpperCase()+key.slice(1),label={Department:"Departments",Category:"Categories",Location:"Locations"}[field];select.innerHTML=`<option value="">All ${label}</option>`+window.HCSJobSearch.options(DATA.jobs||[],field).map(value=>`<option value="${esc(value)}">${esc(value)}</option>`).join("");select.value=current});
    const draw=()=>{jobSearchState.query=String(input?.value||"");Object.entries(filters).forEach(([key,select])=>jobSearchState[key]=select?.value||"");const rows=window.HCSJobSearch.filter([...(DATA.jobs||[])].sort(newestFirst),jobSearchState);list.innerHTML=rows.map((job,index)=>{
      const title=job.Title||"Job Opportunity";
      const description=job.Description||job.Qualification||"";
      const descriptionId=`job-description-${cleanId(job.ID)||index}`;
      const jobId=String(job.ID||"");
      const status=job.ComputedStatus||job.Status||"Open",hasBanner=String(job.BannerURL||job.BannerHTML||"").trim();
      return `<article class="job-card" id="job-${cleanId(jobId)}" data-job-card="${esc(jobId)}"><div class="job-content"><div class="job-card-top"><span class="category job-department">${highlight(job.Department||"Job Opportunity",jobSearchState.query)}</span><span class="job-status"><i class="bi bi-circle-fill"></i>${esc(status)}</span></div><h2 class="job-title">${highlight(title,jobSearchState.query)}</h2>${description?`<div class="job-description-wrap"><p class="job-description" id="${descriptionId}">${esc(description)}</p><button class="job-read-more" type="button" data-job-read-more aria-expanded="false" aria-controls="${descriptionId}">Read More <i class="bi bi-chevron-down" aria-hidden="true"></i></button></div>`:""}<div class="job-meta"><div class="meta-box qualification-meta"><small><i class="bi bi-mortarboard"></i> Qualification</small><b>${highlight(job.Qualification||"See advertisement",jobSearchState.query)}</b></div><div class="meta-box age-meta"><small><i class="bi bi-person"></i> Age</small><b>${highlight(job.Age||job.AgeLimit||"See advertisement",jobSearchState.query)}</b></div><div class="meta-box category-meta"><small><i class="bi bi-grid"></i> Category</small><b>${highlight(job.Category||"General",jobSearchState.query)}</b></div><div class="meta-box date-meta"><small><i class="bi bi-calendar-event"></i> Last Date</small><b>${esc(job.ExtendedDate||job.LastDate||"Not specified")}</b></div></div><div class="card-actions job-actions">${job.ApplyLink?`<a class="button primary small" href="${esc(job.ApplyLink)}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Apply Officially</a>`:""}${job.OfficialAdURL?`<a class="button full-ad-button small" href="${esc(job.OfficialAdURL)}" target="_blank" rel="noopener"><i class="bi bi-file-earmark-pdf"></i> Full Advertisement</a>`:""}${hasBanner?`<button class="button short-ad-button small" type="button" data-short-advertisement="${esc(jobId)}"><i class="bi bi-card-image"></i> Short Advertisement</button>`:""}<a class="button ask-hcs-button small" href="${waUrl(`Mujhe ${title} ki details chahiye.`)}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Ask HCS</a></div><div class="job-share-row"><span><i class="bi bi-share"></i> Share this job</span><button class="job-share-button whatsapp" type="button" data-share-job-whatsapp="${esc(jobId)}"><i class="bi bi-whatsapp"></i> WhatsApp</button><button class="job-share-button" type="button" data-share-job="${esc(jobId)}"><i class="bi bi-share-fill"></i> More</button></div></div></article>`;
    }).join("")||empty("No matching jobs found.","bi-briefcase");document.getElementById("job-count").textContent=`${rows.length} job${rows.length===1?"":"s"}`;const sharedId=new URLSearchParams(location.search).get("job");if(sharedId){const sharedCard=[...list.querySelectorAll("[data-job-card]")].find(card=>card.dataset.jobCard===sharedId);if(sharedCard){sharedCard.classList.add("shared-job");if(!list.dataset.sharedJobFocused){list.dataset.sharedJobFocused="1";requestAnimationFrame(()=>sharedCard.scrollIntoView({behavior:"smooth",block:"center"}))}}}};
    if(!list.dataset.readMoreBound){list.addEventListener("click",event=>{const button=event.target.closest("[data-job-read-more]");if(!button)return;const description=document.getElementById(button.getAttribute("aria-controls"));if(!description)return;const expanded=button.getAttribute("aria-expanded")==="true";button.setAttribute("aria-expanded",String(!expanded));description.classList.toggle("expanded",!expanded);button.innerHTML=`${expanded?"Read More":"Read Less"} <i class="bi ${expanded?"bi-chevron-down":"bi-chevron-up"}" aria-hidden="true"></i>`});list.dataset.readMoreBound="1"}
    if(input&&!input.dataset.bound){input.addEventListener("input",draw);input.dataset.bound="1";Object.values(filters).forEach(select=>select?.addEventListener("change",draw));document.getElementById("clear-job-search")?.addEventListener("click",()=>{input.value="";Object.values(filters).forEach(select=>select.value="");Object.assign(jobSearchState,{query:"",department:"",category:"",location:""});input.focus();draw()})}draw();
  }

  function renderDownloads(){
    const root=document.getElementById("downloads-content");if(!root)return;
    const rows=[...(DATA.downloads||[])].sort(newestFirst);
    const groups=[{title:"Software & Tools",rows:rows.filter(x=>String(x.Category||"").toLowerCase()!=="customer data")},{title:"Customer Data",rows:rows.filter(x=>String(x.Category||"").toLowerCase()==="customer data")}];
    root.innerHTML=groups.map(group=>`<section class="download-group"><h2>${group.title}</h2><div class="card-grid card-grid-3">${group.rows.map((item,index)=>{const description=item.Description||"";const descriptionId=`download-description-${cleanId(item.ID)||index}`;return `<article class="content-card">${visualMedia(item,"downloads",item.Title||"Download")}<div class="card-body"><span class="category">${esc(item.Category||"Download")}</span><h3>${esc(item.Title||"Download")}</h3>${description?`<div class="download-description-wrap"><p class="download-description" id="${descriptionId}">${esc(description)}</p><button class="job-read-more" type="button" data-download-read-more aria-expanded="false" aria-controls="${descriptionId}">Read More <i class="bi bi-chevron-down" aria-hidden="true"></i></button></div>`:""}<div class="card-actions">${item.URL?`<a class="button primary small" href="${esc(item.URL)}" target="_blank" rel="noopener"><i class="bi bi-download"></i> Download</a>`:""}</div></div></article>`}).join("")||empty("No files added yet.","bi-cloud-arrow-down")}</div></section>`).join("");
    if(!root.dataset.readMoreBound){root.addEventListener("click",event=>{const button=event.target.closest("[data-download-read-more]");if(!button)return;const description=document.getElementById(button.getAttribute("aria-controls"));if(!description)return;const expanded=button.getAttribute("aria-expanded")==="true";button.setAttribute("aria-expanded",String(!expanded));description.classList.toggle("expanded",!expanded);button.innerHTML=`${expanded?"Read More":"Read Less"} <i class="bi ${expanded?"bi-chevron-down":"bi-chevron-up"}" aria-hidden="true"></i>`});root.dataset.readMoreBound="1"}
  }

  function updateCard(item,index){
    const title=item.Title||"HCS Update",description=item.Description||"",date=item.PublishDate||item.CreatedAt||"";
    const officialLink=safeHttpUrl(item.OfficialLink);
    const descriptionId=`update-description-${cleanId(item.ID)||index}`;
    return `<article class="content-card update-card">${visualMedia(item,"updates",title)}<div class="card-body"><span class="category">${esc(item.Category||"Update")}</span><h3>${esc(title)}</h3>${date?`<time class="update-date" datetime="${esc(date)}"><i class="bi bi-calendar3" aria-hidden="true"></i>${esc(date)}</time>`:""}${description?`<div class="download-description-wrap"><p class="download-description" id="${descriptionId}">${esc(description)}</p><button class="job-read-more" type="button" data-update-read-more aria-expanded="false" aria-controls="${descriptionId}">Read More <i class="bi bi-chevron-down" aria-hidden="true"></i></button></div>`:""}<div class="card-actions">${officialLink?`<a class="button primary small update-link" href="${esc(officialLink)}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Official Link</a>`:""}</div></div></article>`;
  }

  function safeHttpUrl(value){
    const text=String(value||"").trim();
    if(!/^https?:\/\//i.test(text))return "";
    try{const url=new URL(text);return url.protocol==="http:"||url.protocol==="https:"?url.href:""}catch(error){return ""}
  }

  function bindUpdateReadMore(root){
    if(root.dataset.readMoreBound)return;
    root.addEventListener("click",event=>{const button=event.target.closest("[data-update-read-more]");if(!button)return;const description=document.getElementById(button.getAttribute("aria-controls"));if(!description)return;const expanded=button.getAttribute("aria-expanded")==="true";button.setAttribute("aria-expanded",String(!expanded));description.classList.toggle("expanded",!expanded);button.innerHTML=`${expanded?"Read More":"Read Less"} <i class="bi ${expanded?"bi-chevron-down":"bi-chevron-up"}" aria-hidden="true"></i>`});
    root.dataset.readMoreBound="1";
  }

  function renderUpdates(type,rootId){
    const root=document.getElementById(rootId);if(!root)return;
    const rows=[...(DATA[type]||[])].sort(newestFirst);
    root.innerHTML=rows.map(updateCard).join("")||empty("No updates added yet.","bi-megaphone");
    bindUpdateReadMore(root);
  }

  function knowledgeCard(item){const title=item.Title||"Knowledge Article",featured=item.Featured===true||String(item.Featured).toLowerCase()==="true";return `<article class="content-card knowledge-card ${featured?"knowledge-featured":""}">${visualMedia(item,"knowledge",title)}<div class="card-body">${featured?'<span class="featured-badge"><i class="bi bi-star-fill"></i> Featured</span>':""}<span class="category">${esc(item.Category||"General")}</span><h2>${esc(title)}</h2>${item.PublishDate?`<time class="knowledge-date"><i class="bi bi-calendar3"></i> ${esc(item.PublishDate)}</time>`:""}<p class="knowledge-description">${esc(item.Description||"")}</p><div class="knowledge-actions"><button class="button primary small" type="button" data-knowledge-read="${esc(item.ID)}">Read More</button><button class="icon-button" type="button" data-share-knowledge-whatsapp="${esc(item.ID)}" aria-label="Share on WhatsApp"><i class="bi bi-whatsapp"></i></button><button class="icon-button" type="button" data-share-knowledge="${esc(item.ID)}" aria-label="Share article"><i class="bi bi-share-fill"></i></button></div></div></article>`}
  function renderKnowledge(){const grid=document.getElementById("knowledge-grid"),search=document.getElementById("knowledge-search"),category=document.getElementById("knowledge-category");if(!grid)return;const draw=()=>{const q=String(search?.value||"").trim().toLowerCase(),selected=category?.value||"";let rows=[...(DATA.knowledge||[])].sort(newestFirst),categories=[...new Set(rows.map(x=>String(x.Category||"General").trim()).filter(Boolean))].sort();if(category){category.innerHTML='<option value="">All Categories</option>'+categories.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("");category.value=selected}rows=rows.filter(x=>(!q||[x.Title,x.Category,x.Description].join(" ").toLowerCase().includes(q))&&(!selected||String(x.Category||"General")===selected));grid.innerHTML=rows.map(knowledgeCard).join("")||empty("No matching articles found.","bi-journal-richtext");document.getElementById("knowledge-count").textContent=`${rows.length} article${rows.length===1?"":"s"}`};if(search&&!search.dataset.bound){search.addEventListener("input",draw);category?.addEventListener("change",draw);search.dataset.bound="1"}draw();const shared=new URLSearchParams(location.search).get("article");if(shared&&!grid.dataset.sharedOpened){grid.dataset.sharedOpened="1";setTimeout(()=>openKnowledgeArticle(shared),0)}}
  function openKnowledgeArticle(id){const item=(DATA.knowledge||[]).find(x=>String(x.ID)===String(id)),modal=document.getElementById("knowledge-modal");if(!item||!modal)return;const title=item.Title||"Knowledge Article";modal.querySelector(".knowledge-modal-content").innerHTML=`${visualMedia(item,"knowledge",title,"ImageURL","ImageHTML","knowledge-modal-visual")}<div class="knowledge-modal-copy"><span class="category">${esc(item.Category||"General")}</span><h2>${esc(title)}</h2><div class="knowledge-full-description">${esc(item.Description||"").replace(/\n/g,"<br>")}</div><div class="knowledge-actions"><button class="button whatsapp" data-share-knowledge-whatsapp="${esc(item.ID)}"><i class="bi bi-whatsapp"></i> WhatsApp</button><button class="button primary" data-share-knowledge="${esc(item.ID)}"><i class="bi bi-share-fill"></i> Share</button></div></div>`;openModal(modal)}
  async function shareKnowledge(id,whatsapp=false){const item=(DATA.knowledge||[]).find(x=>String(x.ID)===String(id));if(!item)return;const url=`${location.origin}/knowledge.html?article=${encodeURIComponent(item.ID)}`,text=`${item.Title||"HCS Knowledge"}\n${url}`;if(whatsapp){window.open(`https://wa.me/?text=${encodeURIComponent(text)}`,"_blank","noopener");return}try{if(navigator.share)await navigator.share({title:item.Title,text:String(item.Description||"").slice(0,160),url});else{await navigator.clipboard.writeText(text);toast("Article link copied.")}}catch(error){if(error.name!=="AbortError")toast("Sharing is not available.")}}

  function empty(message,icon){return `<div class="empty-state"><i class="bi ${icon}"></i>${esc(message)}</div>`}

  function setupCatalog(){
    if(PAGE!=="catalog")return;
    const params=new URLSearchParams(location.search);catalogState.savedOnly=params.get("saved")==="1";
    const bindings={"product-search":"search","brand-filter":"brand","stock-filter":"stock","sort-products":"sort"};
    Object.entries(bindings).forEach(([id,key])=>document.getElementById(id)?.addEventListener(id==="product-search"?"input":"change",event=>{catalogState[key]=event.target.value;renderCatalogProducts()}));
    document.getElementById("reset-filters")?.addEventListener("click",()=>{Object.assign(catalogState,{search:"",brand:"",stock:"",category:"",sort:"newest",savedOnly:false});document.querySelectorAll("[data-category]").forEach(x=>x.classList.toggle("active",x.dataset.category===""));["product-search","brand-filter","stock-filter"].forEach(id=>document.getElementById(id).value="");document.getElementById("sort-products").value="newest";renderCatalogProducts()});
    document.getElementById("saved-only")?.addEventListener("click",()=>{catalogState.savedOnly=!catalogState.savedOnly;renderCatalogProducts()});
    document.querySelectorAll("[data-view]").forEach(button=>button.addEventListener("click",()=>{catalogState.view=button.dataset.view;localStorage.setItem("hcs-catalog-view",catalogState.view);renderCatalogProducts()}));
    document.getElementById("open-filters")?.addEventListener("click",()=>document.getElementById("filter-panel").classList.add("open"));
    document.getElementById("close-filters")?.addEventListener("click",()=>document.getElementById("filter-panel").classList.remove("open"));
    const categoryTabs=document.getElementById("shop-category-tabs");
    if(categoryTabs&&!categoryTabs.dataset.bound){categoryTabs.addEventListener("click",event=>{const button=event.target.closest("[data-category]");if(!button)return;catalogState.category=button.dataset.category||"";categoryTabs.querySelectorAll("[data-category]").forEach(x=>x.classList.toggle("active",x===button));renderCatalogProducts()});categoryTabs.dataset.bound="1"}
  }

  function renderCatalog(){
    const categoryTabs=document.getElementById("shop-category-tabs");
    if(categoryTabs){const current=catalogState.category;const categories=[...new Set((DATA.products||[]).map(p=>String(p.Category||"").trim()).filter(Boolean))].sort();categoryTabs.innerHTML='<button type="button" class="'+(!current?"active":"")+'" data-category="">All Products</button>'+categories.map(x=>'<button type="button" class="'+(x===current?"active":"")+'" data-category="'+esc(x)+'"><i class="bi bi-grid"></i> '+esc(x)+'</button>').join("")}
    const brand=document.getElementById("brand-filter");
    if(brand){const current=brand.value;const brands=[...new Set((DATA.products||[]).map(p=>String(p.Brand||"HCS").trim()).filter(Boolean))].sort();brand.innerHTML='<option value="">All brands</option>'+brands.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("");brand.value=current}
    renderCatalogProducts();
  }

  function renderCatalogProducts(){
    const grid=document.getElementById("products-grid");if(!grid)return;
    let rows=[...(DATA.products||[])];const q=catalogState.search.trim().toLowerCase();
    if(q)rows=rows.filter(p=>[productName(p),p.ID,p.Category,p.Brand,p.ProductDetails,p.Specifications].join(" ").toLowerCase().includes(q));
    if(catalogState.brand)rows=rows.filter(p=>String(p.Brand||"HCS")===catalogState.brand);
    if(catalogState.category)rows=rows.filter(p=>String(p.Category||"")===catalogState.category);
    if(catalogState.stock)rows=rows.filter(p=>catalogState.stock==="in"?isInStock(p):!isInStock(p));
    if(catalogState.savedOnly)rows=rows.filter(p=>favourites.has(String(p.ID)));
    rows.sort((a,b)=>catalogState.sort==="price-low"?Number(a.Price||0)-Number(b.Price||0):catalogState.sort==="price-high"?Number(b.Price||0)-Number(a.Price||0):catalogState.sort==="alpha"?productName(a).localeCompare(productName(b)):newestFirst(a,b));
    grid.className=`product-grid ${catalogState.view==="list"?"list-view":""}`;grid.innerHTML=rows.map(productCard).join("")||empty(catalogState.savedOnly?"You have not saved any matching products.":"No matching products found.","bi-bag");
    document.getElementById("product-count").textContent=`${rows.length} product${rows.length===1?"":"s"}`;
    const saved=document.getElementById("saved-only");if(saved)saved.setAttribute("aria-pressed",String(catalogState.savedOnly));
    document.querySelectorAll("[data-view]").forEach(button=>button.classList.toggle("active",button.dataset.view===catalogState.view));
    renderActiveFilters();updateSavedCount();
  }

  function renderActiveFilters(){
    const root=document.getElementById("active-filters");if(!root)return;const labels=[];
    if(catalogState.search)labels.push(`Search: ${catalogState.search}`);if(catalogState.category)labels.push(`Category: ${catalogState.category}`);if(catalogState.brand)labels.push(`Brand: ${catalogState.brand}`);if(catalogState.stock)labels.push(catalogState.stock==="in"?"In stock":"Out of stock");if(catalogState.savedOnly)labels.push("Saved only");
    root.innerHTML=labels.map(label=>`<span class="filter-chip"><i class="bi bi-funnel"></i>${esc(label)}</span>`).join("");
  }

  function updateSavedCount(){document.querySelectorAll("[data-saved-count],#saved-counter").forEach(el=>el.textContent=favourites.size)}

  function toggleFavourite(id){
    const key=String(id);favourites.has(key)?favourites.delete(key):favourites.add(key);localStorage.setItem("hcs-favourites",JSON.stringify([...favourites]));updateSavedCount();renderPage();
  }

  async function shareProduct(id){
    const p=(DATA.products||[]).find(x=>String(x.ID)===String(id));if(!p)return;const share={title:productName(p),text:`${productName(p)} - Rs ${money(p.Price)} | Product code: ${p.ID}`,url:`${location.origin}${location.pathname}?product=${encodeURIComponent(p.ID)}`};
    try{if(navigator.share)await navigator.share(share);else{await navigator.clipboard.writeText(`${share.text}\n${share.url}`);toast("Product link copied.")}}catch(error){if(error.name!=="AbortError")toast("Sharing is not available on this device.")}
  }

  function addToCart(id){const p=(DATA.products||[]).find(x=>String(x.ID)===String(id));if(!p||!isInStock(p))return;const found=cart.find(x=>String(x.id)===String(id));if(found)found.qty+=1;else cart.push({id:String(id),qty:1});localStorage.setItem("hcs-cart",JSON.stringify(cart));updateCartUI();toast("Added to cart.");}
  function removeFromCart(id){cart=cart.filter(x=>String(x.id)!==String(id));localStorage.setItem("hcs-cart",JSON.stringify(cart));renderCart();updateCartUI()}
  function changeCartQty(id,delta){const item=cart.find(x=>String(x.id)===String(id));if(!item)return;item.qty=Math.max(1,item.qty+delta);localStorage.setItem("hcs-cart",JSON.stringify(cart));renderCart();updateCartUI()}
  function cartTotal(){return cart.reduce((sum,x)=>{const p=(DATA.products||[]).find(y=>String(y.ID)===String(x.id));return sum+(p?Number(p.Price||0)*x.qty:0)},0)}
  function cartItemCount(){return cart.reduce((count,item)=>count+Math.max(0,Number(item.qty)||0),0)}
  function deliveryCharges(){const count=cartItemCount();return count>0?400+Math.max(0,count-5)*100:0}
  function grandTotal(){return cartTotal()+deliveryCharges()}
  function updateCartUI(){document.querySelectorAll("[data-cart-count]").forEach(el=>el.textContent=cartItemCount());document.querySelectorAll("[data-cart-subtotal]").forEach(el=>el.textContent=`Rs ${money(cartTotal())}`);document.querySelectorAll("[data-delivery-charge]").forEach(el=>el.textContent=`Rs ${money(deliveryCharges())}`);document.querySelectorAll("[data-cart-total]").forEach(el=>el.textContent=`Rs ${money(grandTotal())}`)}
  function renderCart(){const root=document.getElementById("cart-items");if(!root)return;root.innerHTML=cart.length?cart.map(x=>{const p=(DATA.products||[]).find(y=>String(y.ID)===String(x.id));if(!p)return"";const title=productName(p);return `<div class="cart-item"><div><b>${esc(title)}</b><small>Rs ${money(p.Price)} each</small></div><div class="cart-qty"><button data-cart-minus="${esc(x.id)}">−</button><b>${x.qty}</b><button data-cart-plus="${esc(x.id)}">+</button><button class="cart-remove" data-cart-remove="${esc(x.id)}"><i class="bi bi-trash"></i></button></div></div>`}).join(""):`<div class="cart-empty"><i class="bi bi-cart3"></i><p>Your cart is empty.</p><small>Add products to place your order.</small></div>`;updateCartUI()}
  function openCart(){renderCart();document.getElementById("cart-drawer")?.classList.add("open");document.body.classList.add("cart-open")}
  function closeCart(){document.getElementById("cart-drawer")?.classList.remove("open");document.body.classList.remove("cart-open")}
  function openCheckout(){if(!cart.length){toast("Your cart is empty.");return}const validCart=cart.filter(x=>(DATA.products||[]).some(y=>String(y.ID)===String(x.id)&&isInStock(y)));if(validCart.length!==cart.length){cart=validCart;localStorage.setItem("hcs-cart",JSON.stringify(cart));updateCartUI()}if(!cart.length){toast("Your cart is empty or the selected product is no longer available.");return}closeCart();document.getElementById("checkout-modal")?.classList.add("open");document.body.classList.add("modal-open");const summary=document.getElementById("checkout-summary");if(summary)summary.innerHTML=cart.map(x=>{const p=(DATA.products||[]).find(y=>String(y.ID)===String(x.id));return `<div>${esc(productName(p))} × ${x.qty}<b>Rs ${money(Number(p.Price||0)*x.qty)}</b></div>`}).join("")+`<div><span>Products Subtotal</span><b>Rs ${money(cartTotal())}</b></div><div><span>Delivery Charges (${cartItemCount()} items)</span><b>Rs ${money(deliveryCharges())}</b></div><strong>Total Payment <span>Rs ${money(grandTotal())}</span></strong><div class="payment-account"><b>Payment Account Number:</b> 0334-6395391 <button type="button" class="button small" data-copy-payment-account>Copy</button><p>Transfer the total payment above and upload your payment proof.</p></div>`}
  function buildOrderReceiptHtml(order){
    const rows=String(order.items||"").split("\n").filter(Boolean).map(line=>"<tr><td>"+esc(line)+"</td></tr>").join("");
    return "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>HCS Order Receipt "+esc(order.orderId)+"</title><style>body{font:15px Arial,sans-serif;color:#172033;margin:0;padding:28px;background:#f4f6f9}.receipt{max-width:760px;margin:auto;background:#fff;padding:32px;border:1px solid #dce2ea;border-radius:12px}.brand{font-size:24px;font-weight:700;color:#10294b}.muted{color:#64748b}.pill{display:inline-block;padding:6px 10px;border-radius:20px;background:#fff4d6;color:#825600;font-weight:700}table{width:100%;border-collapse:collapse;margin:20px 0}td{padding:12px 8px;border-bottom:1px solid #e2e8f0}h2{margin-top:28px;font-size:17px}.total{font-size:20px;font-weight:700;text-align:right;margin-top:18px}.foot{border-top:1px solid #e2e8f0;margin-top:26px;padding-top:16px;font-size:13px;color:#64748b}@media print{body{background:#fff;padding:0}.receipt{border:0;border-radius:0}}</style></head><body><main class=\"receipt\"><div class=\"brand\">HANNAN COMPUTERS &amp; PRINTERS</div><div class=\"muted\">Bangla Chowk Mamukanjan · 0334-6395391</div><h1>Order Receipt</h1><p><b>Tracking Number:</b> "+esc(order.orderId)+"</p><p><b>Order Date:</b> "+esc(order.date)+"</p><p><b>Customer:</b> "+esc(order.name)+"</p><p><b>Email:</b> "+esc(order.email)+"</p><p><b>Phone:</b> "+esc(order.phone)+"</p><p><b>Delivery Address:</b> "+esc(order.address)+", "+esc(order.tehsil)+", "+esc(order.district)+"</p><h2>Order Details</h2><table><tbody>"+rows+"</tbody></table><div class=\"total\">Total: Rs "+esc(order.total)+"</div><p><span class=\"pill\">Advance payment proof pending verification</span></p><p class=\"muted\">Please keep this receipt and use your tracking number to check order status at hannancs.com/track-order.html.</p><div class=\"foot\">This receipt confirms that your order details were submitted. Payment verification is normally updated within 24 hours.</div></main></body></html>";
  }
  function downloadOrderReceipt(html,orderId){
    const blob=new Blob([html],{type:"text/html;charset=utf-8"}),url=URL.createObjectURL(blob),link=document.createElement("a");
    link.href=url;link.download="HCS-Order-Receipt-"+String(orderId||"order").replace(/[^a-zA-Z0-9_-]/g,"")+".html";
    document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
  function printOrderReceipt(html){
    const popup=window.open("","_blank","width=850,height=900");
    if(!popup){toast("Please allow pop-ups to print or save your receipt as PDF.");return}
    popup.document.open();popup.document.write(html);popup.document.close();popup.focus();
    setTimeout(()=>{try{popup.print()}catch(error){}},600);
  }

  async function submitOrder(form){
    const status=form.querySelector(".form-status"),button=form.querySelector("button[type=submit]");
    if(!cart.length){status.textContent="Your cart is empty.";return}
    const fd=new FormData(form);
    const validItems=cart.map(x=>{const p=(DATA.products||[]).find(y=>String(y.ID)===String(x.id));return p?productName(p)+" ("+x.id+") × "+x.qty+" — Rs "+(Number(p.Price||0)*x.qty):""}).filter(Boolean);if(!validItems.length){status.className="form-status error";status.textContent="Selected product is no longer available. Please refresh the shop and try again.";button.disabled=false;return}const items=validItems.join("\n");
    const paymentProof=fd.get("paymentProof");
    if(!(paymentProof instanceof File)||!paymentProof.size){status.className="form-status error";status.textContent="Advance payment screenshot is required before placing the order.";return}
    const allowed=["image/jpeg","image/png","image/webp","application/pdf"];
    if(!allowed.includes(paymentProof.type)||paymentProof.size>5*1024*1024){status.className="form-status error";status.textContent="Upload JPG, PNG, WEBP or PDF payment proof up to 5 MB.";return}
    const reader=new FileReader();
    reader.onload=async()=>{
      const dataUrl=String(reader.result||"");
      const proofBase64=dataUrl.includes(",")?dataUrl.split(",")[1]:dataUrl;
      if(!proofBase64){status.className="form-status error";status.textContent="Payment proof could not be read. Please try again.";return}
      if(!CFG.BACKEND_URL){status.className="form-status error";status.textContent="Order service is not configured.";return}
      button.disabled=true;status.textContent="Submitting order and payment proof...";
      try{
        const orderItems=items+"\nDelivery Charges ("+cartItemCount()+" items) — Rs "+deliveryCharges();
        const trackingId="HCS-"+new Date().toISOString().slice(0,10).replace(/-/g,"")+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
        const fields={action:"order",orderId:trackingId,name:String(fd.get("name")||""),phone:String(fd.get("phone")||""),email:String(fd.get("email")||""),address:String(fd.get("address")||""),tehsil:String(fd.get("tehsil")||""),district:String(fd.get("district")||""),items:orderItems,total:String(grandTotal()),notes:String(fd.get("notes")||""),proofName:paymentProof.name,proofMime:paymentProof.type,proofBase64};
        const frame=document.createElement("iframe");
        frame.name="hcs-order-submit-frame-"+Date.now();
        frame.style.display="none";
        document.body.appendChild(frame);
        const postForm=document.createElement("form");
        postForm.method="POST";postForm.action=CFG.BACKEND_URL;postForm.target=frame.name;postForm.style.display="none";
        Object.entries(fields).forEach(([key,value])=>{const input=document.createElement("input");input.type="hidden";input.name=key;input.value=String(value??"");postForm.appendChild(input)});
        document.body.appendChild(postForm);
        postForm.submit();
        setTimeout(()=>{frame.remove();postForm.remove()},10000);
        const receiptHtml=buildOrderReceiptHtml({orderId:trackingId,date:new Date().toLocaleString("en-PK"),name:String(fd.get("name")||""),email:String(fd.get("email")||""),phone:String(fd.get("phone")||""),address:String(fd.get("address")||""),tehsil:String(fd.get("tehsil")||""),district:String(fd.get("district")||""),items:orderItems,total:money(grandTotal())});
        cart=[];localStorage.setItem("hcs-cart","[]");renderCart();updateCartUI();form.reset();
        status.className="form-status success";status.innerHTML="Order submitted. Tracking number: <b>"+esc(trackingId)+"</b>. A confirmation email will be sent to the email address you provided (check Spam/Junk too).<br><a href=\"track-order.html\" target=\"_blank\" rel=\"noopener\">Track Your Order</a><br><button type=\"button\" class=\"button primary\" data-download-order-receipt>Download Order Receipt</button> <button type=\"button\" class=\"button secondary\" data-print-order-receipt>Print / Save as PDF</button><br><small>Payment proof is pending verification within 24 hours.</small>";
        status.querySelector("[data-download-order-receipt]")?.addEventListener("click",()=>downloadOrderReceipt(receiptHtml,trackingId));
        status.querySelector("[data-print-order-receipt]")?.addEventListener("click",()=>printOrderReceipt(receiptHtml));
      }catch(e){status.className="form-status error";status.textContent="Order could not be submitted. Please try again."}
      finally{button.disabled=false}
    };
    reader.onerror=()=>{status.className="form-status error";status.textContent="Payment proof could not be read. Please try again."};
    reader.readAsDataURL(paymentProof)
  }

  function openProduct(id){
    const p=(DATA.products||[]).find(x=>String(x.ID)===String(id));if(!p)return;const title=productName(p),details=String(p.ProductDetails||p.Specifications||p.Description||"Details will be added soon.").split(/\n|•/).map(x=>x.trim()).filter(Boolean);
    const modal=document.getElementById("product-modal");const body=modal.querySelector(".product-detail");
    body.innerHTML=`<div class="product-detail-image">${visualMedia(p,"products",title,"ImageURL","ImageHTML","product-detail-visual")}</div><div class="product-detail-copy"><span class="category">${esc(p.Category||"HCS Product")}</span><h2>${esc(title)}</h2><div class="product-code">Product Code: ${esc(p.ID)}</div><span class="price">Rs ${money(p.Price)}</span><p><b>Brand:</b> ${esc(p.Brand||"HCS")} &nbsp; · &nbsp; <b class="${isInStock(p)?"status":"stock out"}">${isInStock(p)?"In Stock":"Out of Stock"}</b></p><h3>Complete Specifications</h3><ul class="spec-list">${details.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><button class="button primary" type="button" data-add-cart="${esc(p.ID)}"><i class="bi bi-cart-plus"></i> Add to Cart</button></div>`;
    openModal(modal);
  }

  function openShortAdvertisement(id){
    const job=(DATA.jobs||[]).find(item=>String(item.ID)===String(id));if(!job)return;
    const modal=document.getElementById("short-ad-modal"),content=modal?.querySelector(".short-ad-content"),heading=modal?.querySelector(".short-ad-title");if(!modal||!content)return;
    const title=job.Title||"Short Advertisement";if(heading)heading.textContent=title;
    if(String(job.BannerURL||"").trim()){
      const src=remoteImage(job.BannerURL,1600);
      content.innerHTML=`<img class="short-ad-image" src="${esc(src)}" alt="${esc(title)}" loading="eager" decoding="async">`;
    }else content.innerHTML=visualMedia(job,"jobs",title,"BannerURL","BannerHTML","short-ad-html");
    openModal(modal);
  }

  function createModals(){
    document.body.insertAdjacentHTML("beforeend",`<div class="cart-drawer" id="cart-drawer"><div class="cart-backdrop" data-close-cart></div><aside class="cart-panel"><div class="cart-head"><div><span class="eyebrow">YOUR SHOPPING CART</span><h2>Order Summary</h2></div><button class="icon-button" data-close-cart><i class="bi bi-x-lg"></i></button></div><div id="cart-items" class="cart-items"></div><div class="cart-footer"><div class="cart-total"><span>Products Subtotal</span><strong data-cart-subtotal>Rs 0</strong></div><div class="cart-total"><span>Delivery Charges</span><strong data-delivery-charge>Rs 0</strong></div><div class="cart-total"><span>Total Payment</span><strong data-cart-total>Rs 0</strong></div><button class="button primary full-width" type="button" data-checkout><i class="bi bi-lock"></i> Secure Checkout</button></div></aside></div><div class="modal" id="checkout-modal" role="dialog" aria-modal="true" aria-label="Checkout"><div class="modal-backdrop" data-close-modal></div><div class="checkout-card"><button class="icon-button" data-close-modal><i class="bi bi-x-lg"></i></button><span class="eyebrow">SECURE ORDER</span><h2>Complete your order</h2><p class="checkout-note">Enter your details and we will confirm your order from Hannan Computers.</p><div id="checkout-summary" class="checkout-summary"></div><form id="checkout-form" class="checkout-form"><label>Full Name<input name="name" required maxlength="80" placeholder="Your full name"></label><label>Phone Number<input name="phone" required maxlength="30" inputmode="tel" placeholder="03xx xxxxxxx"></label><label>Email Address<input name="email" type="email" required maxlength="120" autocomplete="email" placeholder="you@example.com"></label><label>Address<textarea name="address" required maxlength="500" rows="2" placeholder="Complete address"></textarea></label><div class="form-row"><label>Tehsil<input name="tehsil" required maxlength="80" placeholder="Tehsil"></label><label>District<input name="district" required maxlength="80" placeholder="District"></label></div><label>Advance Payment Proof <span class="optional">(required)</span><input name="paymentProof" type="file" required accept="image/jpeg,image/png,image/webp,application/pdf"></label><p class="checkout-note">Advance payment proof is required. Payment will be verified within 24 hours.</p><label>Order Notes <span class="optional">(optional)</span><textarea name="notes" maxlength="500" rows="2" placeholder="Any special instructions"></textarea></label><button class="button primary full-width" type="submit"><i class="bi bi-check2-circle"></i> Place Order</button><p class="form-status" role="status"></p></form></div></div>`);
    document.body.insertAdjacentHTML("beforeend",`<div class="modal" id="knowledge-modal" role="dialog" aria-modal="true" aria-label="Knowledge article"><div class="modal-backdrop" data-close-modal></div><div class="knowledge-modal-card"><button class="icon-button knowledge-modal-close" type="button" data-close-modal aria-label="Close article"><i class="bi bi-x-lg"></i></button><div class="knowledge-modal-content"></div></div></div>`);
    document.body.insertAdjacentHTML("beforeend",`<div class="modal" id="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer"><div class="modal-backdrop" data-close-modal></div><div class="lightbox-dialog"><div class="lightbox-top"><span class="lightbox-title"></span><button type="button" data-close-modal aria-label="Close image"><i class="bi bi-x-lg"></i></button></div><div class="lightbox-stage"><img alt="Full image"></div><div class="lightbox-controls"><button type="button" data-zoom-out aria-label="Zoom out"><i class="bi bi-dash-lg"></i></button><span class="zoom-level">100%</span><button type="button" data-zoom-in aria-label="Zoom in"><i class="bi bi-plus-lg"></i></button><button type="button" data-zoom-reset aria-label="Fit to screen"><i class="bi bi-arrows-angle-contract"></i></button></div></div></div><div class="modal" id="product-modal" role="dialog" aria-modal="true" aria-label="Product details"><div class="modal-backdrop" data-close-modal></div><div class="product-modal-card"><button class="icon-button product-modal-close" type="button" data-close-modal aria-label="Close product details"><i class="bi bi-x-lg"></i></button><div class="product-detail"></div></div></div><div class="modal" id="short-ad-modal" role="dialog" aria-modal="true" aria-label="Short Advertisement"><div class="modal-backdrop" data-close-modal></div><div class="short-ad-dialog"><div class="short-ad-head"><h2 class="short-ad-title">Short Advertisement</h2><button class="icon-button" type="button" data-close-modal aria-label="Close short advertisement"><i class="bi bi-x-lg"></i></button></div><div class="short-ad-content"></div></div></div><div id="toast" class="toast" role="status"></div>`);
    setupLightbox();
  }

  function openModal(modal){document.querySelectorAll(".modal.open").forEach(closeModal);modal.classList.add("open");document.body.classList.add("modal-open")}
  function closeModal(modal){modal.classList.remove("open");if(!document.querySelector(".modal.open"))document.body.classList.remove("modal-open")}

  function setupLightbox(){
    const modal=document.getElementById("lightbox"),img=modal.querySelector("img"),stage=modal.querySelector(".lightbox-stage"),level=modal.querySelector(".zoom-level");
    let scale=1,x=0,y=0,drag=null,pinch=null;const pointers=new Map();
    const clamp=v=>Math.max(1,Math.min(5,v));
    const draw=()=>{if(scale===1){x=0;y=0}img.style.transform=`translate(${x}px,${y}px) scale(${scale})`;level.textContent=`${Math.round(scale*100)}%`};
    const setScale=value=>{scale=clamp(value);draw()};
    window.openHcsLightbox=(src,title)=>{img.src=src;img.alt=title||"Full image";modal.querySelector(".lightbox-title").textContent=title||"Image";scale=1;x=0;y=0;draw();openModal(modal)};
    modal.querySelector("[data-zoom-in]").addEventListener("click",()=>setScale(scale+.25));modal.querySelector("[data-zoom-out]").addEventListener("click",()=>setScale(scale-.25));modal.querySelector("[data-zoom-reset]").addEventListener("click",()=>setScale(1));
    stage.addEventListener("wheel",event=>{event.preventDefault();setScale(scale+(event.deltaY<0?.2:-.2))},{passive:false});stage.addEventListener("dblclick",()=>setScale(scale===1?2.25:1));
    stage.addEventListener("pointerdown",event=>{stage.setPointerCapture(event.pointerId);pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});if(pointers.size===1)drag={startX:event.clientX,startY:event.clientY,x,y};if(pointers.size===2){const [a,b]=[...pointers.values()];pinch={distance:Math.hypot(a.x-b.x,a.y-b.y),scale};drag=null}});
    stage.addEventListener("pointermove",event=>{if(!pointers.has(event.pointerId))return;pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});if(pointers.size===2&&pinch){const [a,b]=[...pointers.values()];setScale(pinch.scale*Math.hypot(a.x-b.x,a.y-b.y)/pinch.distance)}else if(pointers.size===1&&drag&&scale>1){x=drag.x+event.clientX-drag.startX;y=drag.y+event.clientY-drag.startY;draw()}});
    const release=event=>{pointers.delete(event.pointerId);pinch=null;drag=null};stage.addEventListener("pointerup",release);stage.addEventListener("pointercancel",release);
  }

  function toast(message){const box=document.getElementById("toast");box.textContent=message;box.classList.add("show");setTimeout(()=>box.classList.remove("show"),2300)}

  window.visualMedia=visualMedia;
  window.safeBannerDocument=safeBannerDocument;
  window.openHcsProduct=openProduct;
  window.openShortAdvertisement=openShortAdvertisement;
  window.openKnowledgeArticle=openKnowledgeArticle;

  document.addEventListener("click",event=>{
    const emptySocial=event.target.closest("[data-empty-social]");if(emptySocial){event.preventDefault();toast("This social media link will be added soon.");return}
    const lightbox=event.target.closest("[data-lightbox-src]");if(lightbox){event.preventDefault();const img=lightbox.matches("img")?lightbox:lightbox.querySelector("img");window.openHcsLightbox(img?.currentSrc||lightbox.dataset.lightboxSrc,lightbox.dataset.lightboxTitle||img?.alt);return}
    const favourite=event.target.closest("[data-favourite]");if(favourite){toggleFavourite(favourite.dataset.favourite);return}
    const detail=event.target.closest("[data-details]");if(detail){openProduct(detail.dataset.details);return}
    const shortAd=event.target.closest("[data-short-advertisement]");if(shortAd){openShortAdvertisement(shortAd.dataset.shortAdvertisement);return}
    const knowledgeRead=event.target.closest("[data-knowledge-read]");if(knowledgeRead){openKnowledgeArticle(knowledgeRead.dataset.knowledgeRead);return}
    const knowledgeWhatsApp=event.target.closest("[data-share-knowledge-whatsapp]");if(knowledgeWhatsApp){shareKnowledge(knowledgeWhatsApp.dataset.shareKnowledgeWhatsapp,true);return}
    const knowledgeShare=event.target.closest("[data-share-knowledge]");if(knowledgeShare){shareKnowledge(knowledgeShare.dataset.shareKnowledge);return}
    const share=event.target.closest("[data-share-product]");if(share){shareProduct(share.dataset.shareProduct);return}
    const jobWhatsApp=event.target.closest("[data-share-job-whatsapp]");if(jobWhatsApp){shareJobWhatsApp(jobWhatsApp.dataset.shareJobWhatsapp);return}
    const jobShare=event.target.closest("[data-share-job]");if(jobShare){shareJob(jobShare.dataset.shareJob);return}
    const copyPaymentAccount=event.target.closest("[data-copy-payment-account]");if(copyPaymentAccount){navigator.clipboard?.writeText("0334-6395391").then(()=>toast("Payment account number copied.")).catch(()=>toast("Account number: 0334-6395391"));return}
    const add=event.target.closest("[data-add-cart]");if(add){addToCart(add.dataset.addCart);return}const orderNow=event.target.closest("[data-order-now]");if(orderNow){addToCart(orderNow.dataset.orderNow);openCheckout();return}const openCartBtn=event.target.closest("[data-open-cart]");if(openCartBtn){openCart();return}const checkout=event.target.closest("[data-checkout]");if(checkout){openCheckout();return}const minus=event.target.closest("[data-cart-minus]");if(minus){changeCartQty(minus.dataset.cartMinus,-1);return}const plus=event.target.closest("[data-cart-plus]");if(plus){changeCartQty(plus.dataset.cartPlus,1);return}const remove=event.target.closest("[data-cart-remove]");if(remove){removeFromCart(remove.dataset.cartRemove);return}const closeCartBtn=event.target.closest("[data-close-cart]");if(closeCartBtn){closeCart();return}const close=event.target.closest("[data-close-modal]");if(close)closeModal(close.closest(".modal"));
  });
  document.addEventListener("error",event=>{const img=event.target;if(img.tagName!=="IMG")return;const fallback=img.dataset.fallback;if(fallback&&!img.dataset.triedFallback){img.dataset.triedFallback="1";img.src=fallback}else{img.style.opacity="0"}},true);
  document.addEventListener("keydown",event=>{if(event.key==="Escape")document.querySelectorAll(".modal.open").forEach(closeModal)});

  renderLayout();createModals();document.getElementById("checkout-form")?.addEventListener("submit",event=>{event.preventDefault();submitOrder(event.currentTarget)});setupCatalog();updateSavedCount();updateCartUI();loadData();
})();
