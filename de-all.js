/* Al Manara German site (public website code). Built by WEB_DE/build_de.py. */
try{
/* AM-DE-SEO v1 (2026-11-04): titles/descriptions/canonical for /es pages + hreflang pairs EN<->ES. Appended to AM-DE-GUARD tag. */
(function(){
  if(window.__amDeSeo) return; window.__amDeSeo=1;
  var O='https://manaragrp.com';
  var P=[ // [en, es(decoded), title, description]
   ['/','/de','Calciumcarbonat, Talkum, PP-/PE-Regranulat | Al Manara','Ägyptischer Exporteur von Calciumcarbonat, Talkum und PP-/PE-Regranulat. Volle Container, TDS und SDS je Sorte.'],
   ['/plastic','/de/kunststoffe','PP- und PE-Regranulat aus Ägypten | Al Manara','PP- und PE-Regranulat nach Polymer, Farbe, Herkunft und MFR. Volle Ladungen ab ägyptischen Häfen.'],
   ['/am-mining','/de/mineralien','Calciumcarbonat und Talkumpulver aus Ägypten | Al Manara','Beschichtetes und unbeschichtetes Calciumcarbonat sowie Talkum für Kunststoffe, Farben und Bau. Mit TDS und SDS.'],
   ['/about-us','/de/über-uns','Über Al Manara: Mineralien und Kunststoffe aus Ägypten','Ägyptisches Exportunternehmen für Industrieminerale und recycelte Kunststoffe. Lernen Sie unser Team und unsere Arbeitsweise kennen.'],
   ['/business-ethics','/de/geschäftsethik','Geschäftsethik und Compliance | Al Manara Ägypten','Ehrliche Spezifikationen, Vertraulichkeit und Regeltreue bei jedem Angebot, jedem Vertrag und jeder Lieferung.'],
   ['/contact-us','/de/kontakt','Kontakt und Angebotsanfrage | Al Manara Ägypten','Schreiben Sie uns per WhatsApp, E-Mail oder Formular. Wir antworten innerhalb eines Werktags.']
  ];
  function n(p){p=decodeURIComponent(p||'').toLowerCase().replace(/\/+$/,'');return p||'/';}
  var cur=n(location.pathname),row=null,isEs=false;
  for(var i=0;i<P.length;i++){if(n(P[i][0])===cur){row=P[i];break;} if(n(P[i][1])===cur){row=P[i];isEs=true;break;}}
  if(!row) return;
  var enU=O+(row[0]==='/'?'/':row[0]), esU=O+encodeURI(row[1]);
  function link(rel,hl,href){
    var sel='link[rel="'+rel+'"]'+(hl?'[hreflang="'+hl+'"]':''),e=document.head.querySelector(sel);
    if(!e){e=document.createElement('link');e.rel=rel;if(hl)e.hreflang=hl;document.head.appendChild(e);}
    e.href=href;
  }
  function meta(attr,key,val){
    var e=document.head.querySelector('meta['+attr+'="'+key+'"]');
    if(!e){e=document.createElement('meta');e.setAttribute(attr,key);document.head.appendChild(e);}
    e.setAttribute('content',val);
  }
  function apply(){
    link('alternate','en',enU);link('alternate','de',esU);link('alternate','x-default',enU);
    if(isEs){
      document.title=row[2];meta('name','description',row[3]);
      meta('property','og:title',row[2]);meta('property','og:description',row[3]);meta('property','og:url',esU);
      link('canonical','',esU);
    }
  }
  apply();
  [1500,4000,9000].forEach(function(ms){setTimeout(apply,ms);});
})();

/* AM-DE-GUARD v1 (draft 2026-11-04): self-heal for the Spanish pages only. Complements AM-GUARD v1 (links/back-forward are already handled by it).
   If the page's design marker is missing after load, reload once (max 2 per page, 20 s apart). Runs only on /es paths. */
(function(){
  if(window.__amDeGuard) return; window.__amDeGuard=1;
  var M={'/de':'ah-top','/kunststoffe':'am-plast','/mineralien':'am-min-de','/über-uns':'ab-top','/geschäftsethik':'am-ethics','/kontakt':'ct-top'};
  function norm(p){p=decodeURIComponent(p||'').toLowerCase().replace(/\/+$/,'');if(p==='/de')return p;return (p.replace(/^\/de(?=\/)/,''))||'/';}
  var isEs=/^\/de(\/|$)/i.test(location.pathname)||/^de/i.test(document.documentElement.lang||''); if(!isEs) return;
  var path=norm(location.pathname); if(!M[path]) return;
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v);}catch(e){}return null;}
  function ok(){return !!document.getElementById(M[norm(location.pathname)]);}
  function heal(){
    if(norm(location.pathname)!==path||ok()) return;
    var k='am_deheal_'+path, n=+(ss(k)||0), t=+(ss(k+'_t')||0);
    if(n>=2||Date.now()-t<20000) return;
    ss(k,String(n+1)); ss(k+'_t',String(Date.now()));
    location.reload();
  }
  [4000,8000,14000,22000].forEach(function(ms){setTimeout(heal,ms);});
})();
}catch(e){if(window.console)console.warn("AM-DE v8_guard.0",e);}
try{
/* AM-DE-CHROME v2 (2026-11-04): Spanish header/footer = English header design; legacy pages redirected. /es pages only. */
(function(){
  if(window.__amDeChrome) return;
  /* mobile menu: language switcher must sit above the bottom bar (all languages) */
  try{var m0=document.createElement('style');m0.id='am-mm-fix';m0.textContent='@media(max-width:991.98px){[class*="MobileMenu_fixedBottom"]{padding-bottom:64px!important}}';(document.head||document.documentElement).appendChild(m0);}catch(e){}
  var isEs=/^\/de(\/|$)/i.test(location.pathname)||/^de/i.test(document.documentElement.lang||'');
  if(!isEs) return; window.__amDeChrome=8;
  /* v7: old Spanish form IDs do not deliver: use the working forms, and never fail silently */
  (function(){
    var oF=window.fetch;if(!oF)return;
    var T={};
    function fail(){
      var f=document.querySelector('form');if(!f||document.getElementById('am-form-fail'))return;
      var d=document.createElement('div');d.id='am-form-fail';d.setAttribute('role','alert');
      d.style.cssText='margin-top:12px;padding:12px 14px;border:1px solid #F2862E;border-radius:8px;background:#FFF6EE;color:#0F2B4F;font-size:14px;line-height:1.5';
      d.innerHTML='Ihre Nachricht konnte nicht gesendet werden. Schreiben Sie uns per <a href="https://wa.me/201146006496" target="_blank" rel="noopener" style="color:#0F2B4F;font-weight:600;text-decoration:underline">WhatsApp +20 11 4600 6496</a> oder an <a href="mailto:waleed@manaragrp.com" style="color:#0F2B4F;font-weight:600;text-decoration:underline">waleed@manaragrp.com</a>.';
      f.appendChild(d);
    }
    window.fetch=function(u,o){
      var U=typeof u==='string'?u:'';
      var m=U.match(/api\.wuilt\.com\/(\d+)\/submitv2/);
      if(!m)return oF.apply(this,arguments);
      var e=document.getElementById('am-form-fail');if(e)e.parentNode.removeChild(e);
      var t=(m[1]==='1248775'||m[1]==='7634089')?null:(decodeURIComponent(location.pathname).replace(/\/$/,'')==='/de/mineralien'?['1248775','Mineralien']:['7634089','Kontakt']);
      if(t){
        U=U.replace('/'+m[1]+'/','/'+t[0]+'/');
        try{var b=JSON.parse(o.body);b.subject='Website DE - '+t[1];o=Object.assign({},o,{body:JSON.stringify(b)});}catch(x){}
      }
      var p=oF.call(this,U,o);
      p.then(function(r){if(!r.ok)fail();},fail);
      return p;
    };
  })();

  /* Spanish theme loads Karla only: load the same brand fonts the English site uses */
  if(!document.getElementById('am-de-fonts')){var fl=document.createElement('link');fl.id='am-de-fonts';fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap';(document.head||document.documentElement).appendChild(fl);}
  var CT='/de/kontakt', ET='/de/gesch%C3%A4ftsethik';
  function path(){ var p=location.pathname; try{p=decodeURI(p);}catch(e){} return p.replace(/\/+$/,'').toLowerCase(); }
  /* Legacy Spanish pages with no English counterpart -> send to the new equivalents */
  var RED={'/de/contact-us':'/de/kontakt','/de/plastic':'/de/kunststoffe','/de/am-mining':'/de/mineralien','/de/about-us':'/de/%C3%BCber-uns','/de/business-ethics':'/de/gesch%C3%A4ftsethik','/de/polypropylen-pellets':'/de/kunststoffe#polypropylene','/de/polyethylen-pellets':'/de/kunststoffe#polyethylene','/de/am-verkleidung':'/de/mineralien','/de/füllstoff-mastercharge':'/de/mineralien'};
  if(RED[path()]){ location.replace(RED[path()]); return; }
  /* Header design identical to the English site (white bar, one row, orange active underline, orange CTA) */
  var css='html.am-de header[class*="_navBar_"]{background:#fff!important;box-shadow:0 1px 0 rgba(15,43,79,.09);transition:transform .3s ease,box-shadow .3s ease}'
  +'html.am-de header[class*="_navBar_"] [class*="DesktopMenu_navItem"] a>div,html.am-de header[class*="_navBar_"] [class*="DesktopMenu_navItem"] a{color:#5B6B82!important;font:500 13px/1.2 Montserrat,Inter,Arial,sans-serif!important;letter-spacing:.02em;text-transform:uppercase}'
  +'html.am-de header[class*="_navBar_"] [class*="LanguageSwitcher_wrapper"]{background:#fff}'
  +'html.am-de header[class*="_navBar_"] .am-cta{display:none}'
  +'html.am-de .am-de-hide{display:none!important}'
  +'html.am-de .ah h1,html.am-de .am2 h1,html.am-de .ae h1{color:#fff}'
  +'html.am-de .am2 .in h3{color:#1D2939}'
  +'html.am-de .amh h3,html.am-de .amt h3{font-weight:500}'
  +'html.am-de .ae h2,html.am-de .ae h3{font-weight:700}'
  +'html.am-de [class*="_sectionTitle_zufwj"]{font-weight:500;color:#000}'
  +'html.am-de footer [class*="_linkItem_"]{text-transform:uppercase}'
  +'@media(min-width:768px){html.am-de [class*="_container_zufwj"]{max-width:1140px!important;display:grid;grid-template-columns:5fr 6fr;column-gap:70px;align-items:start}html.am-de [class*="_container_zufwj"]>[class*="_intro_zufwj"],html.am-de [class*="_container_zufwj"]>[class*="_contactInfo_zufwj"]{grid-column:1}html.am-de [class*="_container_zufwj"]>.formContainer{grid-column:2;grid-row:1/span 3}html.am-de [class*="_contactInfo_zufwj"]{flex-direction:column;align-items:flex-start}html.am-de [class*="_intro_zufwj"],html.am-de [class*="_intro_zufwj"] *{text-align:left!important}}'
  +'html.am-de [class*="_actionContainer_"]{justify-content:flex-start!important;text-align:left!important}'
  +'html.am-de [class*="_intro_zufwj"] [class*="_sectionTitle_zufwj"]{text-transform:uppercase}'
  +'html.am-de #navbar-wrapper-container{position:relative!important}'
  +'html.am-de .aos-init{opacity:1!important;transform:none!important;transition:none!important}'
  +'html.am-de footer,html.am-de footer *:not(svg):not(path),html.am-de form,html.am-de form *{font-family:Inter,-apple-system,"Segoe UI",Arial,sans-serif}'
  +'html.am-de form button:not([class*="_closeButton_"]):not(.wa):not(.em),html.am-de form input[type=submit]{background:#0F2B4F!important;color:#fff!important;border:0!important;border-radius:8px!important;padding:12px 20px!important;height:48px;font:400 16px/1.5 Montserrat,Inter,Arial,sans-serif!important;letter-spacing:.1px;cursor:pointer;display:block;margin:0 auto 0 0!important;align-self:flex-start}'
  +'html.am-de form button:not([class*="_closeButton_"]):not(.wa):not(.em):hover,html.am-de form input[type=submit]:hover{background:#F2862E!important}'
  +'@media(min-width:1200px){html.am-de footer [class*="_linkItem_"]{padding-left:5px!important;padding-right:5px!important}}'
  +'@media(min-width:992px){html.am-de #navbar-wrapper-container{height:76px!important}'
  +'html.am-de header[class*="_navBar_"]>.container{display:flex!important;align-items:center;justify-content:space-between;max-width:1320px;height:76px;padding-top:0!important;padding-bottom:0!important}'
  +'html.am-de header[class*="_navBar_"]>.container>.d-flex{flex:0 0 auto;width:auto}'
  +'html.am-de header [class*="_logoImg_"]{justify-content:flex-start!important;flex:0 0 auto!important}'
  +'html.am-de header [class*="_logoImg_"] img{height:50px!important;max-height:50px!important;width:auto!important}'
  +'html.am-de header [class*="_desktopMenu_"]{justify-content:flex-end!important}'
  +'html.am-de header [class*="DesktopMenu_navMenu"]{gap:0;margin:0;padding-top:0!important;flex-wrap:nowrap}'
  +'html.am-de header [class*="DesktopMenu_navItem"] a>div{padding:8px 6px!important;white-space:nowrap}'
  +'html.am-de header .am-act{box-shadow:inset 0 -2px 0 #F2862E}'
  +'html.am-de header[class*="_navBar_"] .am-cta{display:inline-flex;align-items:center;margin-left:4px;padding:10px 16px;border-radius:999px;background:#F2862E;color:#fff!important;font:600 13.5px/1 Montserrat,Inter,Arial,sans-serif;letter-spacing:.02em;text-decoration:none;white-space:nowrap}'
  +'html.am-de header[class*="_navBar_"] .am-cta:hover{background:#E0731B}}'
  +'@media(min-width:992px) and (max-width:1329.98px){html.am-de header [class*="DesktopMenu_navItem"] a>div{font-size:11px!important;padding:8px 4px!important;letter-spacing:0!important}html.am-de header[class*="_navBar_"] .am-cta{display:none!important}html.am-de header [class*="_logoImg_"] img{height:40px!important;max-height:40px!important}html.am-de header[class*="_navBar_"]>.container{padding-left:10px!important;padding-right:10px!important}html.am-de header [class*="LanguageSwitcher_labelWrapper"]{min-width:0!important;padding-left:4px!important;padding-right:4px!important}}'
  +'@media(max-width:991.98px){html.am-de #navbar-wrapper-container{height:64px!important}'
  +'html.am-de header [class*="_logoImg_"] img{height:42px!important;max-height:42px!important;width:auto!important}}';
  function addCss(){
    document.documentElement.classList.add('am-de');
    if(document.getElementById('am-de-chrome-css')) return;
    var s=document.createElement('style'); s.id='am-de-chrome-css'; s.textContent=css;
    (document.head||document.documentElement).appendChild(s);
  }
  addCss();
  /* label/href rules by the English-structure equivalents */
  var MAP={'/plastic':['/de/kunststoffe',null],
           '/am-mining':['/de/mineralien',null],
           '/business-ethics':[ET,'GESCHÄFTSETHIK'],
           '/contact-us':[CT,null]};
  function norm(t){return (t||'').replace(/\s+/g,' ').trim().toLowerCase();}
  function setLabel(a,txt){
    var d=a.querySelector('[class*="pageName"]')||a.querySelector('div')||a;
    while(d.firstElementChild && d.children.length===1 && d.firstElementChild.children.length) d=d.firstElementChild;
    if(d.firstElementChild) d=d.firstElementChild;
    if(d.textContent!==txt) d.textContent=txt;
  }
  function apply(){
    try{
      if(!/^\/de(\/|$)/i.test(location.pathname)) return;
      addCss();
      var cur=path();
      var q=document.querySelectorAll('a.am-cta');
      for(var i=0;i<q.length;i++){
        if(q[i].getAttribute('href')!==CT) q[i].setAttribute('href',CT);
        if(/request a quote/i.test(q[i].textContent)) q[i].textContent='Angebot anfragen';
      }
      /* mobile bar quote button + brand logo, same as English */
      [].forEach.call(document.querySelectorAll('a[href$="/de/contact-us"],a[href$="/fr/contact-us"],a[href$="/pt/contact-us"],a[href$="/de/contact-us"],#am-mbar a[href="/contact-us"]'),function(x){x.setAttribute('href',CT);});
      [].forEach.call(document.querySelectorAll('img[src*="08312022083631630f1d8fa749e"],img[src*="08312022092505630f28f121fce"]'),function(x){x.removeAttribute('srcset');x.src='https://assets.wuiltweb.com/241623/101220261315126accdd60c343d.webp';});
      var L=document.querySelectorAll('[class*="LanguageSwitcher_languageName"]');
      for(var j=0;j<L.length;j++) if(L[j].textContent.trim()==='German') L[j].textContent='Deutsch';
      [].forEach.call(document.querySelectorAll('form button'),function(b){if(/^(schicken|enviar|send)$/i.test((b.textContent||'').trim())){var d=b;while(d.firstElementChild&&d.firstElementChild.textContent.trim())d=d.firstElementChild;d.textContent='Anfrage senden';}});
      var A=document.querySelectorAll('header a,footer a');
      for(var k=0;k<A.length;k++){
        var a=A[k], h=a.getAttribute('href')||'', m=MAP[h];
        if(m){ a.setAttribute('href',m[0]); if(m[1]) setLabel(a,m[1]); continue; }
        var dh=h; try{dh=decodeURI(h);}catch(e){}
        dh=dh.toLowerCase();
        var li=a.closest('li')||a.parentElement;
        var t=norm(a.textContent);
        
        if(dh==='/de/mineralien'){ if(t!=='am-mining') setLabel(a,'AM-MINING'); }
        else if(dh==='/de/kunststoffe'){ if(t!=='am-plast') setLabel(a,'AM-PLAST'); }
        else if(dh==='/de'||dh==='/de/'||/^(startseite|home|homepage|heim|zuhause)$/.test(t)||(t==='start'&&!h)){ if(/^(?:startseite|home(?:page)?|heim|zuhause)$/i.test(t)) setLabel(a,'START'); if(!h) a.setAttribute('href','/de'); }
        /* active underline mirrors the English site */
        if(a.closest('header')){
          var on=(dh===cur)||(dh==='/de/kunststoffe'&&(cur==='/de/kunststoffe'));
          var tgt=a.querySelector('div')||a;
          if(on&&/^\/de\/./.test(dh)) tgt.classList.add('am-act'); else tgt.classList.remove('am-act');
        }
      }
      /* footer identical to English: one entry per page, real social links */
      var ftr=document.querySelector('footer');
      if(ftr){
        var seen={};[].forEach.call(ftr.querySelectorAll('li'),function(li){
          var fa=li.querySelector('a');if(fa&&!fa.getAttribute('href')&&/^(start|startseite|home)$/.test(norm(fa.textContent)))fa.setAttribute('href','/de');
          if(li.classList.contains('am-de-hide')||(fa&&fa.classList.contains('am-de-hide')))return;
          var key=norm(li.textContent);if(fa&&fa.getAttribute('href')){key=fa.getAttribute('href');try{key=decodeURI(key);}catch(e){}key=key.toLowerCase();}
          if(seen[key])li.classList.add('am-de-hide');else seen[key]=1;
        });
        var SOC=[['https://www.linkedin.com/company/al-manara-for-investment-and-commercial-agencies/','LinkedIn','M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z'],['https://www.youtube.com/channel/UChGF80Wkrd_r7bQpRg-ntqQ','YouTube','M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z']];
        [].slice.call(ftr.querySelectorAll('a[href="#"]')).slice(0,2).forEach(function(sa,i){
          sa.setAttribute('href',SOC[i][0]);sa.setAttribute('target','_blank');sa.setAttribute('rel','noopener');sa.setAttribute('aria-label',SOC[i][1]);
          var sv=sa.querySelector('svg');if(sv){sv.setAttribute('viewBox','0 0 24 24');sv.innerHTML='<path fill="currentColor" d="'+SOC[i][2]+'"/>';}
        });
        [].forEach.call(ftr.querySelectorAll('a[href*="linkedin.com"],a[href*="youtube.com"]'),function(sa){
          var sv=sa.querySelector('svg');if(!sv||sv.getAttribute('data-am'))return;
          sv.setAttribute('data-am','1');sv.setAttribute('viewBox','0 0 50 50');sv.setAttribute('width','30');sv.setAttribute('height','30');
          sv.innerHTML='<path fill="currentColor" d="'+(/linkedin/.test(sa.href)?'M41 4H9C6.24 4 4 6.24 4 9V41C4 43.76 6.24 46 9 46H41C43.76 46 46 43.76 46 41V9C46 6.24 43.76 4 41 4ZM17 20V39H11V20H17ZM11 14.47C11 13.07 12.2 12 14 12C15.8 12 16.93 13.07 17 14.47C17 15.87 15.88 17 14 17C12.2 17 11 15.87 11 14.47ZM39 39H33C33 39 33 29.74 33 29C33 27 32 25 29.5 24.96H29.42C27 24.96 26 27.02 26 29C26 29.91 26 39 26 39H20V20H26V22.56C26 22.56 27.93 20 31.81 20C35.78 20 39 22.73 39 28.26V39Z':'M44.8984 14.5C44.5 12.3008 42.6016 10.6992 40.3984 10.1992C37.1016 9.5 31 9 24.3984 9C17.8008 9 11.6016 9.5 8.30078 10.1992C6.10156 10.6992 4.19922 12.1992 3.80078 14.5C3.39844 17 3 20.5 3 25C3 29.5 3.39844 33 3.89844 35.5C4.30078 37.6992 6.19922 39.3008 8.39844 39.8008C11.8984 40.5 17.8984 41 24.5 41C31.1016 41 37.1016 40.5 40.6016 39.8008C42.8008 39.3008 44.6992 37.8008 45.1016 35.5C45.5 33 46 29.3984 46.1016 25C45.8984 20.5 45.3984 17 44.8984 14.5ZM19 32V18L31.1992 25L19 32Z')+'"/>';
        });
      }
      /* home item has no link in Wuilt's Spanish menu: make it one */
      var items=document.querySelectorAll('header [class*="DesktopMenu_navItem"],header [class*="MobileMenu_navLink"],footer li');
      for(var n=0;n<items.length;n++){
        var tx=norm(items[n].textContent);
        if(/^((?:startseite|home(?:page)?|heim|zuhause)|start)$/.test(tx)&&!items[n].querySelector('a[href]')){
          items[n].style.cursor='pointer';
          if(!items[n].__amH){items[n].__amH=1;items[n].addEventListener('click',function(){location.href='/de';});}
          var lf=[].slice.call(items[n].querySelectorAll('*')).filter(function(e){return e.children.length===0&&/^(?:startseite|home(?:page)?|heim|zuhause)$/i.test(e.textContent.trim());}); lf.forEach(function(e){e.textContent='START';});
          if(cur==='/de'||cur==='') (items[n].querySelector('div')||items[n]).classList.add('am-act');
        }
      }
    }catch(e){}
  }
  var t=null;
  function sched(){ if(t) return; t=setTimeout(function(){t=null;apply();},150); }
  apply();
  new MutationObserver(sched).observe(document.documentElement,{childList:true,subtree:true});
  [500,1500,4000,8000].forEach(function(ms){setTimeout(apply,ms);});
})();
}catch(e){if(window.console)console.warn("AM-DE v8_guard.1",e);}
try{
(function(){if(location.pathname.replace(/\/+$/,'')!=='/de')return;
(function(){
 if(window.__amHomeDE) return; window.__amHomeDE=1;
 var B='https://assets.wuiltweb.com/241623/';
 var P={hero:'101320261345226ace35f2b3669.webp',mw:'101320261345266ace35f627748.webp',mh:'101320261345286ace35f8af012.webp',me:'101320261345336ace35fdc5467.webp',plS:'101320261345376ace360123de0.webp',caP:'101320261347126ace36601d4ca.webp',caB:'101320261347146ace3662a27e5.webp',jb:'101320261347166ace3664d45b3.webp',ls:'101320261347206ace3668edc3a.webp',wo:'101320261347236ace366b188f9.webp',wc:'101320261347246ace366cc6cd0.webp'};
 function wa(t){return 'https://wa.me/201146006496?text='+encodeURIComponent('Guten Tag, Al-Manara-Team, ich habe Sie auf manaragrp.com gefunden. '+t+' Menge: ... / Zielort: ...')}
 var WA=wa('Ich möchte ein Angebot anfragen.');
 var LIN='https://www.linkedin.com/company/al-manara-for-investment-and-commercial-agencies/';
 function lii(n){return '<svg viewBox="0 0 24 24" width="'+n+'" height="'+n+'" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>'}
 var C=String.fromCharCode,MU=C(181);
 var IC={
  doc:'<path d="M7 3h7l5 5v13H7zM14 3v5h5M9.5 14l2 2 3.5-4"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"/>',ship:'<path d="M3 17l2 3h14l2-3zM6 17V9h12v8M12 9V4h4"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',check:'<path d="M5 12l4 4 10-10"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
 };
 function ic(n,s){return '<svg viewBox="0 0 24 24" width="'+(s||26)+'" height="'+(s||26)+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+IC[n]+'</svg>'}
 var TICK=['PP Raffia (IPP)','PP-Homopolymer','HDPE','LDPE','Calciumcarbonat AM-UC','Calciumcarbonat AM-CN','Talkumpulver','Bitumenbahnen','Volle Container','TDS + SDS','Export aus Ägypten'];
 var APP=[
  ['Bitumenbahnen','Bitumen-Abdichtungsbahnen','Recyceltes Polymer für die Bitumenmischung und die Oberflächenfolie der Bahn, dazu mineralischer Füllstoff für die Rezeptur.',[['PP Raffia (IPP) für Bitumenbahnen','Qualitäten Eco, Medium und Premium, MFI 7 - 15','/de/kunststoffe#ipp-bitumen'],['HDPE-Oberflächenfolie, 7 '+MU+'m','Dünne Folie für die Bahnenoberfläche, auf Wunsch bedruckt','/de/kunststoffe'],['Unbeschichtetes CaCO3, AM-UC20 bis UC45','Mineralischer Füllstoff, Topcut 20 - 45 '+MU+'m','/de/mineralien']]],
  ['Spritzguss','Spritzguss','Kisten, Stühle, Tische, Paletten und Haushaltswaren.',[['PP-Homopolymer und IPP Raffia','Weiße, schwarze und farbige Sorten','/de/kunststoffe#polypropylene'],['HDPE, Spritzgusstyp','Gelb, Grün, Rot, Blau und Weiß','/de/kunststoffe#hdpe-injection']]],
  ['Folien und Platten','Folien- und Plattenextrusion','Recyceltes PE für Folien und beschichtetes Calciumcarbonat als funktioneller Füllstoff.',[['LDPE-Folientypen','Weiß, Blau, Olivbraun, Grau und Schwarz','/de/kunststoffe#ldpe-film'],['Beschichtetes CaCO3, AM-CN08 bis CN25','Dispergierung in PE und PP, glatte Oberfläche','/de/mineralien']]],
  ['Blasformen','Blasformen','Recyceltes HDPE für Flaschen und Industrieverpackungen.',[['HDPE, Blasformtyp','Schwarz, Grün, Blau, Grau und Gelb','/de/kunststoffe#hdpe-blow']]],
  ['PVC und Kabel','PVC-Rohre, -Profile und -Kabel','Mit Stearinsäure beschichtete Sorten für Steifigkeit, Oberflächengüte und Dispergierung.',[['Beschichtetes CaCO3, AM-CN08 bis CN45','PVC-Rohre und -Profile','/de/mineralien'],['Beschichtetes CaCO3, AM-CN08 bis CN20','PVC-Kabelisolierung und -ummantelung','/de/mineralien']]],
  ['Masterbatch','Füllstoff-Masterbatch und Compounds','Feine, hydrophobe Sorten für Calciumcarbonat-Masterbatch.',[['Beschichtetes CaCO3, AM-CN08 bis CN10','Feine, hydrophobe Sorten','/de/mineralien']]],
  ['Farben und Beschichtungen','Farben, Beschichtungen und Bauchemie','Unbeschichtete Sorten für Weißgrad, Unterstützung der Deckkraft und Kostenkontrolle.',[['Unbeschichtetes CaCO3, AM-UC08 bis UC45','Weißgrad von 97 % oder höher','/de/mineralien'],['Talkumpulver','Für Anwendungen mit hohen Helligkeitsanforderungen, TDS folgt in Kürze','/de/mineralien']]]
 ];
 var GAL=[[P.jb,'In einen Container verladene Big Bags'],[P.ls,'Für den Seetransport mit Zurrgurten gesichert'],[P.wo,'Gewebesäcke, bereit zur Verladung'],[P.caP,'Markenbedruckte 25-kg-Säcke mit Calciumcarbonat, palettiert']];
 var ST=[['Anwendung mitteilen','Verfahren, gewünschte Sorte oder Partikelgröße, Menge und Zielort.'],['Wir empfehlen und bestätigen','Die Sorte, die zu Ihrem Verfahren passt, mit Ihnen abgestimmt, bevor etwas verladen wird.'],['Dokumente in Ihrer Hand','TDS und SDS für Calciumcarbonat und ein klares Angebot.'],['Verpackt und versandt','In vollen Containern verladen, mit vollständigen Versanddokumenten.']];
 var css='.ah{font-family:Inter,Poppins,Arial,sans-serif;color:#1D2939;line-height:1.55}.ah *{box-sizing:border-box}.ah-w{max-width:1200px;margin:0 auto;padding:0 20px}'+
 '.ah h1,.ah h2,.ah h3{font-family:Montserrat,Inter,sans-serif;margin:0;font-weight:700}.ah h2{color:#0F2B4F;font-size:36px;line-height:1.18;margin-bottom:12px}.ah .k{color:#F2862E;font-weight:700;font-size:12px;letter-spacing:.14em;margin-bottom:8px}.ah .lead{color:#475467;font-size:17px;max-width:760px;margin:0}'+
 '.ah-hero{position:relative;color:#fff;background:#0A1F3A;overflow:hidden;min-height:92vh;display:flex;align-items:center}.ah-hero .bg{position:absolute;inset:0;background:url('+B+P.hero+') center/cover;transform:scale(1.04);animation:ahz 22s ease-in-out infinite alternate}@keyframes ahz{to{transform:scale(1.14)}}.ah-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,rgba(7,22,42,.96) 28%,rgba(10,31,58,.62) 62%,rgba(10,31,58,.35))}'+
 '.ah-hero .ah-w{position:relative;z-index:1;padding:150px 20px 90px;display:grid;grid-template-columns:1.35fr 1fr;gap:52px;align-items:center;width:100%}.ah-pill{display:inline-flex;align-items:center;gap:8px;background:rgba(242,134,46,.16);border:1px solid rgba(242,134,46,.5);color:#FFB777;border-radius:999px;padding:7px 16px;font-size:12.5px;font-weight:700;letter-spacing:.08em;margin-bottom:22px}.ah-pill i{width:8px;height:8px;border-radius:50%;background:#F2862E;box-shadow:0 0 0 0 rgba(242,134,46,.6);animation:ahp 2s infinite}@keyframes ahp{70%{box-shadow:0 0 0 10px rgba(242,134,46,0)}100%{box-shadow:0 0 0 0 rgba(242,134,46,0)}}'+
 '.ah-hero h1{font-size:56px;line-height:1.06;font-weight:800;letter-spacing:-.01em}.ah-hero h1 span{color:#F2862E}.ah-hero p.s{color:#D5DFEA;font-size:18.5px;max-width:620px;margin:22px 0 22px}.ah-bl{list-style:none;margin:0 0 30px;padding:0}.ah-bl li{display:flex;gap:10px;align-items:center;padding:5px 0;font-size:15.5px;color:#E4EBF3}.ah-bl svg{color:#F2862E;flex:none}'+
 '.ah-b{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:700;border-radius:999px;padding:15px 30px;font-size:15.5px;transition:all .25s;margin:0 12px 12px 0;cursor:pointer;border:0}.ah-b.o{background:#F2862E;color:#fff;box-shadow:0 10px 26px rgba(242,134,46,.35)}.ah-b.o:hover{transform:translateY(-3px);box-shadow:0 14px 32px rgba(242,134,46,.5)}.ah-b.g{border:2px solid rgba(255,255,255,.5);color:#fff;background:rgba(255,255,255,.04)}.ah-b.g:hover{background:#fff;color:#0F2B4F}.ah-b.n{background:#0F2B4F;color:#fff}.ah-b.n:hover{background:#F2862E}.ah-b svg{transition:transform .25s}.ah-b:hover svg{transform:translateX(4px)}'+
 '.ah-gl{background:rgba(255,255,255,.09);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.2);border-radius:24px;padding:30px}.ah-gl .t{font-size:12px;letter-spacing:.16em;color:#F2862E;font-weight:700;margin-bottom:18px}.ah-gl .g{display:grid;grid-template-columns:1fr 1fr;gap:24px 20px}.ah-gl b{display:block;font-family:Montserrat,Inter,sans-serif;font-size:42px;line-height:1;font-weight:800}.ah-gl span{font-size:13px;color:#C9D6E3;display:block;margin-top:6px}.ah-gl .f{margin-top:22px;padding-top:18px;border-top:1px solid rgba(255,255,255,.18);font-size:13px;color:#C9D6E3}'+
 '.ah-mq{background:#0A1F3A;border-top:1px solid rgba(255,255,255,.08);overflow:hidden;padding:18px 0}.ah-mq .tr{display:flex;width:max-content;animation:ahm 46s linear infinite}.ah-mq:hover .tr{animation-play-state:paused}.ah-mq span{color:#C9D6E3;font-weight:600;font-size:14px;letter-spacing:.06em;padding:0 26px;white-space:nowrap;display:flex;align-items:center;gap:26px}.ah-mq span:after{content:"";width:6px;height:6px;border-radius:50%;background:#F2862E}@keyframes ahm{to{transform:translateX(-50%)}}'+
 '.ah-b.li{background:#0A66C2;color:#fff;box-shadow:0 10px 26px rgba(10,102,194,.35)}.ah-b.li:hover{background:#0B73DB;transform:translateY(-3px)}.ah-sc{display:grid;grid-template-columns:auto 1fr auto;gap:34px;align-items:center;background:#fff;border:1px solid #DCE4EC;border-left:6px solid #0A66C2;border-radius:24px;padding:38px 44px;box-shadow:0 16px 40px rgba(15,43,79,.1)}.ah-sc .lg{width:92px;height:92px;border-radius:22px;background:#0A66C2;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 28px rgba(10,102,194,.35)}.ah-sc h2{margin:0 0 8px;font-size:30px;color:#0F2B4F}.ah-sc p{margin:0 0 14px;color:#475467;max-width:620px}.ah-sc .tg{display:flex;flex-wrap:wrap;gap:8px}.ah-sc .tg span{background:#EAF2FB;color:#0A66C2;border-radius:999px;padding:6px 14px;font-size:13px;font-weight:700}.ah-sc .ah-b{margin:0}@media(max-width:1020px){.ah-sc{grid-template-columns:1fr;padding:30px;text-align:left}}'+
 '.ah-s{padding:92px 0}.ah-s.l{background:#F4F7FA}.ah-s.d{background:#0A1F3A;color:#fff}.ah-s.d h2{color:#fff}.ah-s.d .lead{color:#C9D6E3}'+
 '.ah-ln{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:38px}.ah-lc{position:relative;border-radius:24px;overflow:hidden;min-height:520px;color:#fff;display:flex;align-items:flex-end;box-shadow:0 16px 40px rgba(15,43,79,.16);transition:transform .35s,box-shadow .35s}.ah-lc:hover{transform:translateY(-8px);box-shadow:0 28px 56px rgba(15,43,79,.3)}.ah-lc .ph{position:absolute;inset:0;background-size:cover;background-position:center;transition:transform .8s}.ah-lc:hover .ph{transform:scale(1.07)}.ah-lc:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(10,31,58,0) 20%,rgba(10,31,58,.94) 78%)}.ah-lc .in{position:relative;z-index:2;padding:32px;width:100%}.ah-lc h3{font-size:28px;margin-bottom:8px;color:#fff}.ah-lc p{margin:0 0 16px;color:#DCE4EC;font-size:15.5px}.ah-lc ul{list-style:none;margin:0 0 20px;padding:0;display:flex;flex-wrap:wrap;gap:8px}.ah-lc li{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.28);border-radius:999px;padding:5px 13px;font-size:12.5px;font-weight:600}'+
 '.ah-fd{display:grid;grid-template-columns:330px 1fr;gap:26px;margin-top:38px;align-items:stretch}.ah-tabs{display:flex;flex-direction:column;gap:8px}.ah-tab{text-align:left;background:#fff;border:1px solid #DCE4EC;border-radius:14px;padding:15px 18px;font-weight:700;font-size:15px;color:#0F2B4F;cursor:pointer;transition:all .2s;display:flex;justify-content:space-between;align-items:center;font-family:inherit}.ah-tab:hover{border-color:#F2862E}.ah-tab.on{background:#0F2B4F;color:#fff;border-color:#0F2B4F;box-shadow:0 10px 24px rgba(15,43,79,.25)}.ah-tab svg{opacity:0;transition:opacity .2s}.ah-tab.on svg{opacity:1;color:#F2862E}'+
 '.ah-pn{background:#fff;border:1px solid #DCE4EC;border-radius:20px;padding:34px;box-shadow:0 14px 34px rgba(15,43,79,.08)}.ah-pn h3{font-size:24px;color:#0F2B4F;margin-bottom:8px}.ah-pn .d{color:#475467;margin:0 0 22px}.ah-it{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:15px 0;border-top:1px solid #EEF2F6}.ah-it b{display:block;color:#0F2B4F;font-size:15.5px}.ah-it span{font-size:13.5px;color:#667085}.ah-it a{flex:none;text-decoration:none;color:#F2862E;font-weight:700;font-size:14px;display:inline-flex;gap:6px;align-items:center}.ah-pn .ac{margin-top:22px;display:flex;gap:10px;flex-wrap:wrap}'+
 '.ah-ex{display:grid;grid-template-columns:1fr 1.25fr;gap:52px;align-items:center}.ah-ph3{display:grid;grid-template-columns:1.2fr 1fr;grid-template-rows:1fr 1fr;gap:12px;min-height:470px}.ah-ph3 div{border-radius:18px;background-size:cover;background-position:center;box-shadow:0 14px 34px rgba(0,0,0,.35);transition:transform .5s}.ah-ph3 div:hover{transform:scale(1.02)}.ah-ph3 div:nth-child(1){grid-row:span 2}.ah-fc{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:26px 0 28px}.ah-fc div{border-left:3px solid #F2862E;padding:2px 0 2px 14px}.ah-fc b{display:block;font-family:Montserrat,Inter,sans-serif;font-size:19px;color:#fff}.ah-fc span{font-size:13.5px;color:#C9D6E3}'+
 '.ah-gal{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:36px}.ah-g{position:relative;border-radius:18px;overflow:hidden;aspect-ratio:3/4;background-size:cover;background-position:center;box-shadow:0 12px 30px rgba(15,43,79,.15)}.ah-g:nth-child(even){transform:translateY(24px)}.ah-g:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(10,31,58,.9))}.ah-g span{position:absolute;left:14px;right:14px;bottom:14px;color:#fff;font-weight:600;font-size:14px;line-height:1.35}.ah-gs{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:56px}.ah-gs div{background:#fff;border:1px solid #DCE4EC;border-radius:14px;padding:16px 20px;display:flex;gap:12px;align-items:center;color:#0F2B4F;font-weight:700;font-size:14.5px}.ah-gs svg{color:#F2862E;flex:none}'+
 '.ah-tl{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:40px;position:relative}.ah-tl:before{content:"";position:absolute;left:6%;right:6%;top:25px;height:2px;background:linear-gradient(90deg,#F2862E,#0F2B4F)}.ah-st{position:relative;text-align:center}.ah-st .n{width:52px;height:52px;border-radius:50%;background:#fff;border:2px solid #F2862E;color:#0F2B4F;font-family:Montserrat,Inter,sans-serif;font-weight:800;font-size:20px;display:flex;align-items:center;justify-content:center;margin:0 auto 14px;position:relative;z-index:1}.ah-st h3{color:#0F2B4F;font-size:17px;margin-bottom:6px}.ah-st p{margin:0;font-size:14px;color:#475467}'+
 '.ah-dc{display:grid;grid-template-columns:1.2fr 1fr;gap:0;border-radius:24px;overflow:hidden;background:linear-gradient(135deg,#0F2B4F,#0A1F3A);color:#fff;margin-top:6px}.ah-dc .tx{padding:44px}.ah-dc h2{color:#fff}.ah-dc p{color:#C9D6E3;margin:0 0 18px}.ah-dc .bd{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px}.ah-dc .bd span{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:6px 14px;font-size:13px;font-weight:700}.ah-dc .im{min-height:300px;background-size:cover;background-position:center}'+
 '.ah-wy{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:36px}.ah-y{padding:6px 4px;border-top:3px solid #F2862E}.ah-y .ico{color:#0F2B4F;margin:16px 0 10px}.ah-y h3{color:#0F2B4F;font-size:17px;margin-bottom:6px}.ah-y p{margin:0;color:#475467;font-size:14.5px}'+
 '.ah-cta{background:linear-gradient(135deg,#F2862E,#E06B10);border-radius:26px;padding:52px;display:flex;align-items:center;justify-content:space-between;gap:26px;flex-wrap:wrap;color:#fff}.ah-cta h2{color:#fff;font-size:32px;margin-bottom:8px}.ah-cta p{margin:0;opacity:.95;max-width:600px}.ah-cta .ah-b.w{background:#fff;color:#0F2B4F}.ah-cta .ah-b.w:hover{transform:translateY(-3px)}.ah-cta .ah-b.g2{border:2px solid #fff;color:#fff}.ah-cta .ah-b.g2:hover{background:#fff;color:#E06B10}'+
 '.ah-r{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}.ah-r.in{opacity:1;transform:none}'+
 '@media(max-width:1020px){.ah-hero .ah-w{grid-template-columns:1fr;gap:34px}.ah-hero h1{font-size:44px}.ah-ln,.ah-ex,.ah-dc{grid-template-columns:1fr}.ah-fd{grid-template-columns:1fr}.ah-tabs{flex-direction:row;overflow-x:auto;padding-bottom:6px}.ah-tab{flex:none;white-space:nowrap}.ah-gal{grid-template-columns:repeat(2,1fr)}.ah-g:nth-child(even){transform:none}.ah-tl{grid-template-columns:repeat(2,1fr)}.ah-tl:before{display:none}.ah-wy{grid-template-columns:repeat(2,1fr)}.ah-gs{grid-template-columns:1fr}}'+
 '@media(max-width:620px){.ah-hero{min-height:0}.ah-hero .ah-w{padding:118px 20px 56px}.ah-hero h1{font-size:34px}.ah-hero p.s{font-size:16.5px}.ah h2{font-size:27px}.ah-s{padding:60px 0}.ah-lc{min-height:430px}.ah-pn{padding:24px}.ah-ph3{min-height:330px}.ah-fc,.ah-wy,.ah-tl{grid-template-columns:1fr}.ah-cta{padding:30px}.ah-dc .tx{padding:28px}.ah-gl b{font-size:34px}.ah-gal{gap:10px}}'+
 '@media(prefers-reduced-motion:reduce){.ah-r{opacity:1;transform:none;transition:none}.ah *,.ah-hero .bg{transition:none!important;animation:none!important}}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 function pill(t){return '<span class="ah-pill"><i></i>'+t+'</span>'}
 function hero(){
  return '<section class="ah-hero"><div class="bg"></div><div class="ah-w"><div class="ah-r">'+pill('WIR EXPORTIEREN AUS ÄGYPTEN IN MEHR ALS 10 LÄNDER')+'<h1>Die Rohstoffe hinter <span>Ihrer Produktionslinie.</span></h1><p class="s">PP- und PE-Regranulat sowie Calciumcarbonatpulver mit klaren Spezifikationen, technischen Datenblättern und zuverlässiger Lieferung in vollen Containern aus Ägypten.</p><ul class="ah-bl"><li>'+ic('check',20)+'PP Raffia (IPP) und Füllstoffe für Bitumenbahnen-Linien</li><li>'+ic('check',20)+'14 Calciumcarbonat-Sorten, 8 - 45 '+MU+'m, dazu 7 Talkumsorten</li><li>'+ic('check',20)+'TDS und SDS für jede Calciumcarbonat-Sorte</li></ul><a class="ah-b o" href="'+WA+'" target="_blank" rel="noopener">Angebot anfragen '+ic('arrow',18)+'</a><a class="ah-b g" href="#ah-find">Material finden</a><a class="ah-b li" href="'+LIN+'" target="_blank" rel="noopener" aria-label="Al Manara auf LinkedIn folgen">'+lii(20)+'Folgen Sie uns auf LinkedIn</a></div>'+
  '<div class="ah-gl ah-r"><div class="t">AUF EINEN BLICK</div><div class="g"><div><b data-n="6">0</b><span>Produktfamilien aus recyceltem PP und PE</span></div><div><b data-n="21">0</b><span>Calciumcarbonat- und Talkumsorten</span></div><div><b data-n="10" data-suf="+">0+</b><span>Exportländer</span></div><div><b data-n="1">0</b><span>Werktag bis zur Antwort</span></div></div><div class="f">Al Manara Plast &middot; Al Manara Mining</div></div></div></section>'+
  '<div class="ah-mq"><div class="tr">'+[0,1].map(function(){return TICK.map(function(x){return '<span>'+x.toUpperCase()+'</span>'}).join('')}).join('')+'</div></div>';
 }
 function lines(){
  return '<section class="ah-s"><div class="ah-w"><div class="k">UNSERE GESCHÄFTSBEREICHE</div><h2>Zwei Produktlinien, ein Anspruch an Klarheit</h2><p class="lead">Jedes Material wird mit Sorte, Anwendung und technischen Angaben vorgestellt, damit Sie sicher auswählen können.</p><div class="ah-ln">'+
  '<a class="ah-lc ah-r" href="/de/kunststoffe" style="text-decoration:none"><div class="ph" style="background-image:url('+B+P.plS+')"></div><div class="in"><h3>Al Manara Plast</h3><p>PP- und PE-Regranulat in sechs klar definierten Produktfamilien, darunter PP Raffia (IPP) für Bitumen-Abdichtungsbahnen.</p><ul><li>PP</li><li>PE</li><li>PP Raffia (IPP)</li><li>HDPE</li><li>LDPE</li></ul><span class="ah-b o">Recyceltes PP und PE ansehen '+ic('arrow',18)+'</span></div></a>'+
  '<a class="ah-lc ah-r" href="/de/mineralien" style="text-decoration:none"><div class="ph" style="background-image:url('+B+P.caP+')"></div><div class="in"><h3>Al Manara Mining</h3><p>Gemahlenes Calciumcarbonat in 14 unbeschichteten und beschichteten Sorten, Topcut 8 - 45 '+MU+'m, dazu Talkum. TDS und SDS für jede Calciumcarbonat-Sorte.</p><ul><li>AM-UC</li><li>AM-CN</li><li>Talkum</li><li>TDS + SDS</li></ul><span class="ah-b o">Calciumcarbonat ansehen '+ic('arrow',18)+'</span></div></a></div></div></section>';
 }
 function finder(){
  return '<section class="ah-s l" id="ah-find"><div class="ah-w"><div class="k">FINDEN SIE IHR MATERIAL</div><h2>Was produzieren Sie?</h2><p class="lead">Wählen Sie Ihre Anwendung und sehen Sie die passenden Sorten.</p><div class="ah-fd ah-r"><div class="ah-tabs">'+APP.map(function(a,i){return '<button class="ah-tab'+(i?'':' on')+'" data-i="'+i+'">'+a[0]+ic('arrow',18)+'</button>'}).join('')+'</div><div class="ah-pn" id="ah-pn"></div></div></div></section>';
 }
 function expertise(){
  return '<section class="ah-s d"><div class="ah-w"><div class="ah-ex"><div class="ah-r"><div class="k">WIR KENNEN DIE PRODUKTIONSLINIE</div><h2>Erfahrung über den Handel hinaus</h2><p class="lead">Unser Team hat eine komplette Produktionslinie für Bitumenbahnen von Anfang bis Ende betreut und aufgebaut. Wir wissen, was die Linie von ihren Rohstoffen verlangt.</p><div class="ah-fc"><div><b>PP Raffia (IPP)</b><span>für die Bitumenmischung der Bahn</span></div><div><b>HDPE-Folie</b><span>Oberflächenfolie, 7 '+MU+'m</span></div><div><b>CaCO&#8323;-Füllstoff</b><span>unbeschichtet, Topcut 20 - 45 '+MU+'m</span></div><div><b>Ein Lieferant</b><span>für Polymer und Füllstoff</span></div></div><a class="ah-b o" href="/de/kunststoffe#ipp-bitumen">Materialien für Bitumenbahnen-Linien '+ic('arrow',18)+'</a></div><div class="ah-ph3 ah-r"><div style="background-image:url('+B+P.mw+')"></div><div style="background-image:url('+B+P.mh+')"></div><div style="background-image:url('+B+P.me+')"></div></div></div></div></section>';
 }
 function gallery(){
  return '<section class="ah-s"><div class="ah-w"><div class="k">BEREIT FÜR DEN EXPORT</div><h2>Verpackt, gesichert und verladen</h2><p class="lead">Echte Ladungen aus unseren Lieferungen: Gewebesäcke, Big Bags und markenbedruckte 25-kg-Säcke, verladen in vollen Containern.</p><div class="ah-gal">'+GAL.map(function(g){return '<div class="ah-g ah-r" style="background-image:url('+B+g[0]+')"><span>'+g[1]+'</span></div>'}).join('')+'</div><div class="ah-gs"><div>'+ic('box',22)+'Gewebesäcke, Big Bags oder 25-kg-Säcke</div><div>'+ic('ship',22)+'Volle Container ab ägyptischen Häfen</div><div>'+ic('doc',22)+'Vollständige Versanddokumente</div></div></div></section>';
 }
 function steps(){
  return '<section class="ah-s l"><div class="ah-w"><div class="k">SO BEGINNEN SIE</div><h2>In vier Schritten von der Anfrage bis zu Ihrem Hafen</h2><div class="ah-tl">'+ST.map(function(s,i){return '<div class="ah-st ah-r"><div class="n">'+(i+1)+'</div><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div>'}).join('')+'</div><div style="text-align:center;margin-top:36px"><a class="ah-b o" href="'+WA+'" target="_blank" rel="noopener">Mit einer Angebotsanfrage beginnen '+ic('arrow',18)+'</a></div></div></section>';
 }
 function docs(){
  return '<section class="ah-s"><div class="ah-w"><div class="ah-dc ah-r"><div class="tx"><div class="k">DOKUMENTE VOR DER ENTSCHEIDUNG</div><h2>Technische Daten, die Sie heute prüfen können</h2><p>Öffnen Sie das TDS jeder Calciumcarbonat-Sorte und das Sicherheitsdatenblatt auf Englisch, Französisch, Spanisch und Portugiesisch direkt auf unserer Website.</p><div class="bd"><span>14 TDS</span><span>SDS EN</span><span>SDS FR</span><span>SDS ES</span><span>SDS PT</span></div><a class="ah-b o" href="/de/mineralien">Technikzentrum öffnen '+ic('arrow',18)+'</a></div><div class="im" style="background-image:url('+B+P.caB+');background-size:contain;background-repeat:no-repeat;background-color:#EEF2F6"></div></div></div></section>';
 }
 function why(){
  var W=[['doc','Klare technische Angaben','Sorte, Partikelgröße, MFR, Farbe und Anwendung für jedes Material.'],['chat','Beschaffung nach Anwendung','Zuerst verstehen wir Ihr Verfahren, dann empfehlen wir die passende Sorte.'],['box','Flexible Lieferung','Verpackung, Mengen und Versand richten sich nach Ihrem Auftrag.'],['ship','Exportkoordination','Kaufmännische und logistische Koordination aus Ägypten, mit vollständiger Dokumentation.']];
  return '<section class="ah-s l"><div class="ah-w"><div class="k">WARUM AL MANARA</div><h2>Warum Industriekunden mit uns arbeiten</h2><div class="ah-wy">'+W.map(function(a){return '<div class="ah-y ah-r"><div class="ico">'+ic(a[0],30)+'</div><h3>'+a[1]+'</h3><p>'+a[2]+'</p></div>'}).join('')+'</div></div></section>';
 }
 function iso(){return '<section class="ah-s"><div class="ah-w"><div class="ah-iso"><div class="ah-r"><div class="k">QUALITÄT</div><h2>ISO 9001:2015 Qualitätsmanagement</h2><p>Al Manara betreibt ein Qualitätsmanagementsystem nach ISO 9001:2015 für Export, Import und Handelsvertretungen. Es legt fest, wie wir Spezifikationen mit jedem Kunden bestätigen, jede Lieferung dokumentieren und nach der Lieferung nachfassen, damit das gelieferte Material dem freigegebenen Material entspricht.</p></div><div class="ah-r im" style="background-image:url('+B+'101220261305116accdb0786b53.webp)" role="img" aria-label="ISO 9001:2015"></div></div></div></section>'}
 function social(){var C2='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l4 4 10-10"/></svg>';return '<section class="ah-s d sc"><div class="ah-w"><div class="ah-sc2 ah-r"><div><div class="ey">BLEIBEN SIE IN KONTAKT</div><h2>Folgen Sie Al Manara auf LinkedIn</h2><p>Fachwissen zu Calciumcarbonat, Talkum und recycelten Polymeren, Exporterfahrung und Unternehmensnachrichten, direkt von unserem Team.</p><ul><li>'+C2+'Sorten und Anwendungen von Calciumcarbonat und Talkum</li><li>'+C2+'Recyceltes PP und PE für die industrielle Produktion</li><li>'+C2+'Export voller Container aus Ägypten</li></ul><a class="ah-b li" href="'+LIN+'" target="_blank" rel="noopener">'+lii(20)+'Unserer Seite folgen</a></div><div class="ah-lk"><div class="bn"></div><div class="bd2"><div class="av">AM</div><h3>Al Manara for Investment and Commercial Agencies</h3><p class="sb">Internationaler Handel und Entwicklung · Ägypten</p><a class="ah-b li" href="'+LIN+'" target="_blank" rel="noopener" aria-label="Al Manara auf LinkedIn folgen">'+lii(20)+'Auf LinkedIn folgen</a><div class="in2">'+lii(16)+'Unternehmensseite auf LinkedIn</div></div></div></div></div></section>'}
 function cta(){return '<section class="ah-s"><div class="ah-w"><div class="ah-cta ah-r"><div><h2>Möchten Sie über Ihren Bedarf sprechen?</h2><p>Senden Sie uns Anwendung, Sorte und Zielort. Unser technisches Team empfiehlt eine passende Sorte und bestätigt die Verfügbarkeit innerhalb eines Werktags.</p></div><div><a class="ah-b w" href="'+WA+'" target="_blank" rel="noopener">WhatsApp +20 11 4600 6496</a><a class="ah-b g2" href="/de/kontakt">Zur Kontaktseite</a></div></div></div></section>'}
 function panel(i){
  var a=APP[i];
  return '<h3>'+a[1]+'</h3><p class="d">'+a[2]+'</p>'+a[3].map(function(x){return '<div class="ah-it"><div><b>'+x[0]+'</b><span>'+x[1]+'</span></div><a href="'+x[2]+'">Ansehen '+ic('arrow',16)+'</a></div>'}).join('')+'<div class="ac"><a class="ah-b o" href="'+wa('Anwendung: '+a[0]+'.')+'" target="_blank" rel="noopener">Angebot anfragen für '+a[0]+'</a></div>';
 }
 function bindFinder(w){
  var pn=w.querySelector('#ah-pn');if(!pn)return;pn.innerHTML=panel(0);
  w.querySelectorAll('.ah-tab').forEach(function(b){b.addEventListener('click',function(){w.querySelectorAll('.ah-tab').forEach(function(x){x.classList.remove('on')});b.classList.add('on');pn.style.opacity=0;setTimeout(function(){pn.innerHTML=panel(+b.getAttribute('data-i'));pn.style.opacity=1},160)})});
  pn.style.transition='opacity .16s';
 }
 function counters(w){
  var els=[].slice.call(w.querySelectorAll('[data-n]'));
  function run(e){var to=+e.getAttribute('data-n'),p=e.getAttribute('data-suf')||'',t0=null;function f(t){t0=t0||t;var k=Math.min((t-t0)/1400,1);e.textContent=Math.round(to*(1-Math.pow(1-k,3)))+p;if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.textContent=e.getAttribute('data-n')+(e.getAttribute('data-p')||'')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){run(e.target);io.unobserve(e.target)}})},{threshold:.4});els.forEach(function(e){io.observe(e)});
 }
 function reveal(w){
  var els=[].slice.call(w.querySelectorAll('.ah-r'));
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;var i=[].indexOf.call(t.parentNode.children,t);t.style.transitionDelay=(i%4)*80+'ms';t.classList.add('in');io.unobserve(t)}})},{rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e)});
 }
 function mount(){
  if(document.getElementById('ah-top')) return true;
  var ws=[].slice.call(document.querySelectorAll('.section-preview-wrapper,.section-editor-wrapper'));
  var foot=ws.filter(function(e){return /^((?:Startseite|Home(?:page)?|Heim|Zuhause)|START)\s*\n?\s*(Über uns|Wir über uns|Über)/i.test((e.innerText||'').trim())||!!(e.querySelector('footer')||e.closest('footer'))}).pop();
  if(!foot) return false;
  var hide=ws.filter(function(e){return e!==foot});
  hide.forEach(function(e){e.style.display='none'});
  var f=foot;while(hide.length&&f.parentElement&&!f.parentElement.contains(hide[0]))f=f.parentElement;
  var st2=document.createElement('style');st2.id='ah-top-css2';st2.textContent='.ah-iso{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}.ah-iso h2{font-size:30px;color:#101828;margin:0 0 14px}.ah-iso p{font-size:18px;color:#101828;margin:0}.ah-iso .im{height:340px;background-size:contain;background-repeat:no-repeat;background-position:center}.ah-s.d.sc{background:linear-gradient(135deg,#0A1F3A,#0F2B4F);position:relative;overflow:hidden}.ah-s.d.sc:before{content:"";position:absolute;right:-120px;top:-120px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(10,102,194,.35),transparent 70%)}.ah-sc2{position:relative;display:grid;grid-template-columns:1.15fr 1fr;gap:56px;align-items:center}.ah-sc2 .ey{font-size:12px;letter-spacing:.18em;color:#F2862E;font-weight:700;margin-bottom:12px}.ah-sc2 h2{color:#fff;margin:0 0 14px;font-size:36px}.ah-sc2 p{color:#C9D6E3;margin:0 0 22px;max-width:540px}.ah-sc2 ul{list-style:none;margin:0 0 28px;padding:0;display:grid;gap:12px}.ah-sc2 li{display:flex;gap:12px;align-items:center;color:#fff;font-weight:600;font-size:15.5px}.ah-sc2 li svg{flex:none;color:#F2862E}.ah-sc2 .ah-b{margin:0}.ah-lk{background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.35)}.ah-lk .bn{height:96px;background:linear-gradient(135deg,#0A66C2,#0F2B4F)}.ah-lk .bd2{padding:0 30px 30px}.ah-lk .av{width:84px;height:84px;margin-top:-42px;border-radius:18px;background:#fff;border:4px solid #fff;box-shadow:0 8px 22px rgba(15,43,79,.2);display:flex;align-items:center;justify-content:center;font-family:Montserrat,Inter,sans-serif;font-weight:800;font-size:26px;color:#0F2B4F;position:relative}.ah-lk h3{margin:16px 0 4px;font-size:19px;line-height:1.3;color:#0F2B4F}.ah-lk .sb{color:#667085;font-size:14px;margin:0 0 20px}.ah-lk .ah-b{width:100%;justify-content:center;margin:0}.ah-lk .in2{display:flex;align-items:center;gap:8px;margin-top:16px;color:#667085;font-size:13px}.ah-lk .in2 svg{color:#0A66C2}@media(max-width:900px){.ah-iso,.ah-sc2{grid-template-columns:1fr;gap:34px}.ah-sc2 h2{font-size:29px}.ah-iso h2{font-size:26px}.ah-iso .im{height:240px}}';document.head.appendChild(st2);
  var top=document.createElement('div');top.id='ah-top';top.className='ah';top.innerHTML=hero()+lines()+finder()+expertise()+gallery()+steps()+docs()+why()+iso()+social()+cta();
  f.parentElement.insertBefore(top,f);
  bindFinder(top);counters(top);reveal(top);
  return true;
 }
 var n=0,iv=setInterval(function(){if(mount()||++n>80)clearInterval(iv)},400);
 window.__ahMount=mount;
})();

})();
}catch(e){if(window.console)console.warn("AM-DE v4_home.0",e);}
try{
/* AM-PLAST v2 (2026-12-25): loads the grade-finder page from plastic/page-de.js. */
(function(){
 if(window.__amPlastDE) return; window.__amPlastDE=1;
 var P=location.pathname;try{P=decodeURIComponent(P).normalize('NFC')}catch(e){}P=P.replace(/\/$/,'');
 
 if(['/kunststoffe'].indexOf(decodeURIComponent(location.pathname).toLowerCase().replace(/\/+$/,'').replace(/^\/de(?=\/|$)/,''))<0) return;
 var cs=document.currentScript,H=['cdn','fastly','gcore'],R0=/^https:\/\/\w+(\.jsdelivr\.net\/gh\/[^@]+@[0-9a-f]+\/)de-all\.js/,m=R0.exec(cs&&cs.src||((document.querySelector('script[src*="/de-all.js"]')||{}).src)||'');
 if(!m) return;
 var hi=0,base='',root=null;
 function load(){var s=document.createElement('script');base='https://'+H[hi]+m[1]+'plastic/';s.src=base+'page-de.js';s.onerror=function(){if(++hi<H.length)load()};s.onload=start;document.head.appendChild(s)}
 function mount(){
  if(document.getElementById('am-plast')) return true;
  var ws=[].slice.call(document.querySelectorAll('.section-preview-wrapper,.section-editor-wrapper'));
  var foot=ws.filter(function(e){return /^((?:Startseite|Home(?:page)?|Heim|Zuhause)|START)\s*\n?\s*(Über uns|Wir über uns|Über)/i.test((e.innerText||e.textContent||'').trim())||!!(e.querySelector('footer')||e.closest('footer'))}).pop();
  if(!foot) return false;
  var hide=ws.filter(function(e){return e!==foot});
  var pg=window.__amPlastPage,first=!root;
  if(first) root=pg.make(base);
  hide.forEach(function(e){e.style.display='none'});
  var a=foot;while(a.parentElement&&hide.length&&!a.parentElement.contains(hide[0]))a=a.parentElement;
  a.parentElement.insertBefore(root,a);
  if(first){
   try{pg.run(root,base)}catch(e){root.className='';if(window.console)console.error('AM-PLAST',e)}
   var s=document.createElement('script');s.type='application/ld+json';s.setAttribute('data-am-plast','1');s.textContent=JSON.stringify(pg.ld);document.head.appendChild(s);
   go();
  }
  return true;
 }
 function go(){
  var h=location.hash.slice(1),f={polypropylene:'pp',polyethylene:'pe'}[h],t;
  if(f){var b=root.querySelector('#pl-fam button[data-v="'+f+'"]');if(b)b.click();t=document.getElementById('pl-finder')}
  else if(h)try{t=root.querySelector('[id="'+h.replace(/[^\w-]/g,'')+'"]')}catch(e){}
  if(t)setTimeout(function(){t.scrollIntoView({block:'start'})},60);
 }
 function start(){
  mount();addEventListener('hashchange',go);
  var n=0,iv=setInterval(function(){mount();if(++n>150)clearInterval(iv)},400);
 }
 load();
})();
}catch(e){if(window.console)console.warn("AM-DE v4_plast.0",e);}
try{
(function(){
 if(window.__amAboutDE) return; window.__amAboutDE=1;
 if(['/über-uns'].indexOf(decodeURIComponent(location.pathname).toLowerCase().replace(/\/+$/,'').replace(/^\/de(?=\/|$)/,''))<0) return;
 var B='https://assets.wuiltweb.com/241623/';
 var IMG={f:'101320261430146ace407655d88.webp',y:'101320261430596ace40a3254c6.webp'};
 var MAP='15,3,7,1,1,6,7,11,5,15,6,2,6,3,18|11,3,1,1,1,5,4,8,6,29,7,1,29|08,4,13,4,28,7,3,29|09,4,15,1,28,8,2,2,2,25|08,9,34,1,6,1,2,3,4,28|12,7,9,33,2,6,1,1,3,2,30|16,2,12,29,1,1,2,6,1,6,30|16,2,13,28,5,3,39|17,1,14,29,4,1,40|115,1,1,3,1,33,42|113,1,2,3,4,28,45|119,34,19,1,2,1,20|115,1,1,36,8,2,8,3,1,1,20|113,36,7,4,2,2,7,7,18|112,37,6,7,2,2,5,2,3,2,18|110,39,5,5,1,3,1,2,2,2,26|19,40,5,7,3,3,1,2,26|110,40,1,3,6,11,1,1,1,1,21|19,41,10,13,1,1,21|17,42,12,14,21|16,42,16,2,5,1,1,1,22|12,3,1,42,34,2,12|05,2,39,28,1,8,2,11|06,1,39,28,2,8,4,8|08,1,36,30,1,8,2,2,6,2|05,2,38,30,2,12,6,1|01,2,5,2,34,32,1,12,6,1|01,2,8,2,32,31,2,10,8|12,43,32,2,8,9|15,39,33,2,6,11|15,39,39,13|03,2,39,36,16|04,1,5,4,3,1,27,35,1,3,12|05,1,1,1,1,9,28,38,12|08,12,27,36,13|09,14,25,6,3,26,13|09,15,35,23,14|08,16,36,21,15|07,18,35,20,16|06,21,32,20,17|07,23,30,18,18|06,26,29,16,19|06,28,27,16,19|07,27,28,15,19|08,25,29,16,18|08,24,30,16,18|09,23,30,16,5,1,12|09,22,30,17,4,2,12|011,20,30,17,2,3,13|013,18,30,15,4,3,13|013,18,31,13,5,3,13|013,17,32,13,5,3,13|013,15,35,12,5,2,14|013,13,37,11,6,2,14|012,14,37,10,23';
 var CY='#6EC1FF',OR='#F2862E';
 function ic(d,s){return '<svg viewBox="0 0 24 24" width="'+(s||22)+'" height="'+(s||22)+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>'}
 var PIN='<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>';
 var ARW='<path d="M5 12h14M13 6l6 6-6 6"/>';
 var css='.ab{font-family:Inter,Poppins,Arial,sans-serif;color:#1D2939;line-height:1.55}.ab *{box-sizing:border-box}.ab-w{max-width:1200px;margin:0 auto;padding:0 20px}.ab h1,.ab h2,.ab h3{font-family:Montserrat,Inter,sans-serif;margin:0;line-height:1.12}'+
 '.ab-k{font-size:12px;letter-spacing:.18em;color:#F2862E;font-weight:700;margin-bottom:12px}.ab h2{font-size:38px;color:#0F2B4F;font-weight:800;max-width:760px}.ab-lead{font-size:17.5px;color:#475467;max-width:680px;margin:14px 0 0}'+
 '.ab-r{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}.ab-r.in{opacity:1;transform:none}'+
 '.ab-b{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:700;border-radius:999px;padding:15px 30px;font-size:15.5px;transition:all .25s;margin:0 12px 12px 0}.ab-b.o{background:#F2862E;color:#fff;box-shadow:0 10px 26px rgba(242,134,46,.35)}.ab-b.o:hover{transform:translateY(-3px)}.ab-b.g{border:2px solid rgba(255,255,255,.5);color:#fff}.ab-b.g:hover{background:#fff;color:#0F2B4F}.ab-b.n{background:#0F2B4F;color:#fff}.ab-b.n:hover{background:#F2862E}'+
 '.ab-hero{position:relative;background:linear-gradient(135deg,#0A1F3A,#0F2B4F 60%,#143a66);color:#fff;overflow:hidden}.ab-hero:before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.09) 1.2px,transparent 1.4px);background-size:26px 26px;-webkit-mask-image:linear-gradient(90deg,#000,transparent 75%);mask-image:linear-gradient(90deg,#000,transparent 75%)}.ab-hero:after{content:"";position:absolute;right:-160px;top:-160px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,rgba(242,134,46,.28),transparent 68%)}'+
 '.ab-hg{position:relative;z-index:1;display:grid;grid-template-columns:1.15fr 1fr;gap:56px;align-items:center;padding-top:150px;padding-bottom:56px}.ab-pill{display:inline-block;border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:7px 16px;font-size:12px;letter-spacing:.16em;font-weight:700;color:#F2862E;margin-bottom:22px}.ab-hero h1{font-size:54px;font-weight:800;color:#fff}.ab-hero h1 span{color:#F2862E}.ab-hero p.s{font-size:18px;color:#C9D6E3;margin:22px 0 30px;max-width:580px}'+
 '.ab-fr{position:relative}.ab-ph{height:470px;border-radius:26px;background-size:cover;background-position:center;box-shadow:0 30px 70px rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.18)}.ab-chip{position:absolute;left:-22px;bottom:26px;background:rgba(10,31,58,.82);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.22);border-radius:16px;padding:14px 18px;max-width:300px;font-size:14px;font-weight:600;line-height:1.4}.ab-chip i{display:block;font-style:normal;font-size:11px;letter-spacing:.14em;color:#F2862E;margin-bottom:4px}'+
 '.ab-st{position:relative;z-index:1;display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid rgba(255,255,255,.14);background:rgba(10,31,58,.5)}.ab-st div{padding:26px 20px;border-right:1px solid rgba(255,255,255,.1);text-align:center}.ab-st div:last-child{border:0}.ab-st b{display:block;font-family:Montserrat,Inter,sans-serif;font-size:40px;font-weight:800;color:#fff;line-height:1}.ab-st span{font-size:13.5px;color:#C9D6E3;display:block;margin-top:8px}'+
 '.ab-s{padding:96px 0}.ab-s.l{background:#F4F7FA}.ab-s.d{background:linear-gradient(160deg,#0A1F3A,#0F2B4F);color:#fff}.ab-s.d h2{color:#fff}.ab-s.d .ab-lead{color:#C9D6E3}'+
 '.ab-tl{display:grid;grid-template-columns:repeat(5,1fr);gap:20px;position:relative;margin-top:56px}.ab-tl:before{content:"";position:absolute;left:0;right:0;top:9px;height:3px;background:linear-gradient(90deg,#F2862E,#0F2B4F);transform:scaleX(0);transform-origin:left;transition:transform 1.8s ease}.ab-tl.in:before{transform:scaleX(1)}.ab-ti{position:relative;padding-top:38px}.ab-ti:before{content:"";position:absolute;top:0;left:0;width:21px;height:21px;border-radius:50%;background:#fff;border:4px solid #F2862E;box-shadow:0 0 0 6px rgba(242,134,46,.16)}.ab-ti b{display:block;font-family:Montserrat,Inter,sans-serif;font-size:34px;font-weight:800;color:#0F2B4F;line-height:1}.ab-ti h3{font-size:16.5px;color:#0F2B4F;margin:10px 0 8px}.ab-ti p{margin:0;font-size:14.5px;color:#475467}'+
 '.ab-map{position:relative;margin-top:34px;border:1px solid rgba(255,255,255,.12);border-radius:24px;background:rgba(255,255,255,.03);padding:10px}.ab-map svg{width:100%;height:auto;display:block}.ab-dots{stroke:rgba(255,255,255,.2);stroke-width:5;stroke-linecap:round}.ab-arc{fill:none;stroke-width:2.2;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1}.ab-map.in .ab-arc{animation:abd 1.8s ease forwards;animation-delay:calc(var(--i)*.28s)}@keyframes abd{to{stroke-dashoffset:0}}.ab-pn{opacity:0;transition:opacity .6s}.ab-map.in .ab-pn{opacity:1;transition-delay:calc(var(--i)*.28s + 1.2s)}.ab-hub{fill:#F2862E}.ab-pulse{fill:none;stroke:#F2862E;stroke-width:2;transform-box:fill-box;transform-origin:center;animation:abp 2.4s ease-out infinite}@keyframes abp{0%{transform:scale(.6);opacity:.9}100%{transform:scale(3.2);opacity:0}}.ab-lb{font:700 13px Inter,Arial,sans-serif;fill:#fff;paint-order:stroke;stroke:#0A1F3A;stroke-width:4px}'+
 '.ab-lg{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:22px}.ab-lg div{display:flex;gap:12px;align-items:center;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:12px 16px;font-size:14.5px}.ab-lg i{flex:none;width:12px;height:12px;border-radius:50%}.ab-lg b{display:block;font-size:15px}.ab-lg span{color:#C9D6E3;font-size:13px}'+
 '.ab-yd{position:relative;min-height:420px;display:flex;align-items:center;background-size:cover;background-position:center;background-attachment:fixed;color:#fff}.ab-yd:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,31,58,.92),rgba(10,31,58,.55) 55%,rgba(10,31,58,.1))}.ab-yd .ab-w{position:relative;z-index:1}.ab-yd h2{color:#fff;font-size:40px;max-width:560px}.ab-yd p{max-width:520px;color:#E1E9F1;font-size:17px;margin:14px 0 0}'+
 '.ab-fg{display:grid;grid-template-columns:1.25fr 1fr;gap:34px;margin-top:40px;align-items:start}.ab-fc{background:#fff;border:1px solid #DCE4EC;border-radius:22px;padding:8px 30px;box-shadow:0 14px 34px rgba(15,43,79,.07)}.ab-fr2{display:grid;grid-template-columns:170px 1fr;gap:16px;padding:16px 0;border-bottom:1px solid #EEF2F6}.ab-fr2:last-child{border:0}.ab-fr2 span{font-size:12px;letter-spacing:.12em;font-weight:700;color:#667085;text-transform:uppercase;padding-top:3px}.ab-fr2 b{color:#0F2B4F;font-size:15.5px;font-weight:600}'+
 '.ab-of{background:linear-gradient(135deg,#0F2B4F,#0A1F3A);color:#fff;border-radius:22px;padding:28px 30px;margin-bottom:20px;position:relative;overflow:hidden}.ab-of:after{content:"";position:absolute;right:-50px;bottom:-50px;width:170px;height:170px;border-radius:50%;background:radial-gradient(circle,rgba(242,134,46,.3),transparent 70%)}.ab-of .t{display:flex;gap:10px;align-items:center;color:#F2862E;font-size:12px;letter-spacing:.14em;font-weight:700;margin-bottom:10px}.ab-of p{margin:0;font-size:17px;font-weight:600;line-height:1.45;position:relative;z-index:1}.ab-of span{display:block;color:#C9D6E3;font-size:14px;font-weight:400;margin-top:6px}'+
 '@media(prefers-reduced-motion:reduce){.ab-r{opacity:1;transform:none;transition:none}.ab *{animation:none!important;transition:none!important}.ab-arc{stroke-dashoffset:0}.ab-pn{opacity:1}.ab-tl:before{transform:none}.ab-yd{background-attachment:scroll}}'+
 '@media(max-width:1020px){.ab-hg,.ab-fg{grid-template-columns:1fr}.ab-hero h1{font-size:42px}.ab-ph{height:360px}.ab-chip{left:14px}.ab-tl{grid-template-columns:1fr;gap:0;padding-left:34px}.ab-tl:before{left:9px;right:auto;top:0;bottom:0;width:3px;height:auto;transform:scaleY(0);transform-origin:top}.ab-tl.in:before{transform:scaleY(1)}.ab-ti{padding:0 0 30px}.ab-ti:before{left:-34px}.ab-lg{grid-template-columns:1fr 1fr}.ab-yd{background-attachment:scroll}}'+
 '@media(max-width:620px){.ab-hg{padding-top:118px;padding-bottom:40px;gap:34px}.ab-hero h1{font-size:33px}.ab-hero p.s{font-size:16.5px}.ab h2{font-size:27px}.ab-s{padding:60px 0}.ab-st{grid-template-columns:1fr 1fr}.ab-st div:nth-child(2){border-right:0}.ab-st div:nth-child(-n+2){border-bottom:1px solid rgba(255,255,255,.1)}.ab-st b{font-size:32px}.ab-ph{height:300px}.ab-lg{grid-template-columns:1fr}.ab-lb{display:none}.ab-yd{min-height:340px}.ab-yd h2{font-size:27px}.ab-fr2{grid-template-columns:1fr;gap:4px}.ab-fc{padding:6px 20px}}';
 var DEST=[['Elfenbeinküste',-4,5.3,'b','Calciumcarbonat und recycelte Polymere',10,4],['Italien',12.5,42.5,'p','Recycelte Polymere',10,-8],['Marokko',-7,32,'p','Recycelte Polymere',-10,4],['Tunesien',9.5,34,'p','Recycelte Polymere',10,18],['Katar',51.2,25.3,'p','Recycelte Polymere',12,4],['Venezuela',-66,8,'p','Recycelte Polymere',12,4]];
 var K=1.7,L0=-92,B1=66,EG=[30,29];
 function xy(lo,la){return [(lo-L0)/K*10,(B1-la)/K*10]}
 function mapSvg(){
  var rows=MAP.split('|'),d='';
  rows.forEach(function(r,j){var v=r.charAt(0)==='1',x=0;r.slice(1).split(',').forEach(function(n){n=+n;if(v){for(var i=0;i<n;i++)d+='M'+((x+i)*10+5)+' '+(j*10+5)+'h0'}x+=n;v=!v})});
  var e=xy(EG[0],EG[1]),arcs='',pins='';
  DEST.forEach(function(t,i){
   var p=xy(t[1],t[2]),mx=(e[0]+p[0])/2,my=(e[1]+p[1])/2,dist=Math.sqrt(Math.pow(e[0]-p[0],2)+Math.pow(e[1]-p[1],2)),cy=my-dist*.3;
   var col=t[3]==='b'?CY:OR;
   arcs+='<path class="ab-arc" pathLength="1" style="--i:'+i+'" stroke="'+col+'" d="M'+e[0].toFixed(1)+' '+e[1].toFixed(1)+' Q'+mx.toFixed(1)+' '+cy.toFixed(1)+' '+p[0].toFixed(1)+' '+p[1].toFixed(1)+'"/>';
   pins+='<g class="ab-pn" style="--i:'+i+'"><circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="7" fill="'+(t[3]==='b'?OR:col)+'" stroke="'+(t[3]==='b'?CY:'#fff')+'" stroke-width="3"/><text class="ab-lb" x="'+(p[0]+t[5]).toFixed(1)+'" y="'+(p[1]+t[6]).toFixed(1)+'"'+(t[5]<0?' text-anchor="end"':'')+'>'+t[0]+'</text></g>';
  });
  var hub='<circle class="ab-pulse" cx="'+e[0].toFixed(1)+'" cy="'+e[1].toFixed(1)+'" r="9"/><circle class="ab-hub" cx="'+e[0].toFixed(1)+'" cy="'+e[1].toFixed(1)+'" r="9" stroke="#fff" stroke-width="3"/><text class="ab-lb" x="'+(e[0]+14).toFixed(1)+'" y="'+(e[1]+22).toFixed(1)+'" style="font-size:15px">ÄGYPTEN</text>';
  return '<svg id="ab-svg" viewBox="0 0 960 550" role="img" aria-label="Karte der Exportziele ab Ägypten"><path class="ab-dots" d="'+d+'"/>'+arcs+hub+pins+'</svg>';
 }
 function hero(){
  return '<section class="ab-hero"><div class="ab-w ab-hg"><div class="ab-r"><div class="ab-pill">ÜBER AL MANARA</div><h1>In der Fertigung verwurzelt, <span>auf zuverlässige Lieferung ausgerichtet.</span></h1><p class="s">Unsere Familie besaß eine Kunststofffabrik mit einem breiten Produktsortiment. Diese Fertigungserfahrung ist das Fundament von Al Manara, 2020 für das Import- und Exportgeschäft gegründet. Heute liefern wir recycelte Polymere und Calciumcarbonat aus Ägypten an Hersteller in Europa, Afrika und dem Nahen Osten.</p><a class="ab-b o" href="#ab-story">Unsere Geschichte '+ic(ARW,18)+'</a><a class="ab-b g" href="/de/kontakt">Mit unserem Team sprechen</a></div>'+
  '<div class="ab-r ab-fr"><div class="ab-ph" role="img" aria-label="Ingenieur von Al Manara an einer Produktionslinie für Bitumenbahnen" style="background-image:url('+B+IMG.f+')"></div><div class="ab-chip"><i>IM WERK</i>In direktem Kontakt mit den Produktionslinien, auf denen unsere Materialien eingesetzt werden</div></div></div>'+
  '<div class="ab-st"><div><b>1999</b><span>Beginn der Fertigung im Familienbetrieb</span></div><div><b>2020</b><span>Gründung von Al Manara</span></div><div><b data-n="10" data-suf="+">10+</b><span>Exportländer</span></div><div><b data-n="2">2</b><span>Geschäftsbereiche, ein Anspruch</span></div></div></section>';
 }
 var TL=[['1999','Beginn der Fertigung im Familienbetrieb','Unsere Familie beginnt mit der Herstellung von Kunststoffprodukten. Jahre praktischer Produktion geben uns die technische Erfahrung, die wir in jeden Auftrag einbringen.'],['2020','Gründung von Al Manara','Eine in Ägypten eingetragene Gesellschaft mit beschränkter Haftung für Import, Export und Handelsvertretungen.'],['2021','Beginn der Exportaufträge','Unsere Auftragsaufzeichnungen beginnen: Containerladungen verlassen Ägypten zu Industriekunden im Ausland.'],['2022','Calciumcarbonat nach Afrika','Erste Lieferungen von Calciumcarbonat in 25-kg-Säcken nach Westafrika.'],['2026','Zwei Marken, eine technische Bibliothek','Al Manara Plast und Al Manara Mining, mit technischen Datenblättern und Sicherheitsdatenblättern für jede Calciumcarbonat-Sorte.']];
 function story(){
  return '<section class="ab-s l" id="ab-story"><div class="ab-w"><div class="ab-k">UNSERE GESCHICHTE</div><h2>Von der Familienfabrik zum Exportunternehmen</h2><p class="ab-lead">Jede Etappe brachte Erfahrung in Beschaffung, Verpackung und Versand. Deshalb arbeiten unsere Kunden mit einem Team, das diesen Weg schon gegangen ist.</p><div class="ab-tl ab-r">'+TL.map(function(t){return '<div class="ab-ti"><b>'+t[0]+'</b><h3>'+t[1]+'</h3><p>'+t[2]+'</p></div>'}).join('')+'</div></div></section>';
 }
 function route(){
  return '<section class="ab-s d"><div class="ab-w"><div class="ab-k">WOHIN WIR LIEFERN</div><h2>Materialien aus Ägypten für Hersteller im Ausland</h2><p class="ab-lead">Ausgewählte Ziele aus unseren Versandaufzeichnungen. Wir koordinieren jede Lieferung, von der Verladung in Ägypten bis zu den Dokumenten, die Ihr Zoll benötigt.</p><div class="ab-map ab-r" id="ab-map">'+mapSvg()+'</div>'+
  '<div class="ab-lg"><div><i style="background:'+OR+'"></i><p style="margin:0"><b>Recycelte Polymere</b><span>Italien, Marokko, Tunesien, Katar, Venezuela</span></p></div><div><i style="background:'+CY+'"></i><p style="margin:0"><b>Calciumcarbonat</b><span>Elfenbeinküste, seit 2022</span></p></div><div><i style="background:linear-gradient(90deg,'+OR+' 50%,'+CY+' 50%)"></i><p style="margin:0"><b>Und mehr</b><span>Insgesamt mehr als 10 Länder</span></p></div></div></div></section>';
 }
 function yard(){
  return '<section class="ab-yd" role="img" aria-label="In Exportcontainer verladenes Calciumcarbonat" style="background-image:url('+B+IMG.y+')"><div class="ab-w"><div class="ab-r"><div class="ab-k">VERLADETAG</div><h2>Wo aus einem Auftrag ein Container wird</h2><p>Calciumcarbonat in Säcken, auf dem Werksgelände in Exportcontainer verladen und bereit für den Hafen.</p></div></div></section>';
 }
 var FACTS=[['Unternehmen','Al Manara for Investment and Commercial Agencies'],['Rechtsform','Gesellschaft mit beschränkter Haftung, Ägypten'],['Gründung','2020, mit familiären Wurzeln in der Fertigung seit 1999'],['Team','11 bis 50 Personen'],['Geschäftsbereiche','Al Manara Plast und Al Manara Mining'],['Exportregionen','Europa, Afrika und Naher Osten'],['SDS-Sprachen','Englisch, Französisch, Spanisch und Portugiesisch'],['Antwortzeit','Innerhalb eines Werktags']];
 function facts(){
  return '<section class="ab-s l"><div class="ab-w"><div class="ab-k">UNTERNEHMENSDATEN</div><h2>Wissen, mit wem Sie es zu tun haben</h2><div class="ab-fg"><div class="ab-fc ab-r">'+FACTS.map(function(f){return '<div class="ab-fr2"><span>'+f[0]+'</span><b>'+f[1]+'</b></div>'}).join('')+'</div><div class="ab-r"><div class="ab-of"><div class="t">'+ic(PIN,18)+'HAUPTSITZ</div><p>E9 Sky Degla1, Stadt des 10. Ramadan, Ägypten<span>Besuche nach Terminvereinbarung</span></p></div><a class="ab-b n" href="/de/kontakt">Kontakt aufnehmen '+ic(ARW,18)+'</a></div></div></div></section>';
 }
 function counters(w){
  [].slice.call(w.querySelectorAll('[data-n]')).forEach(function(e){
   var go=function(){var to=+e.getAttribute('data-n'),p=e.getAttribute('data-suf')||'',t0=null;function f(t){t0=t0||t;var k=Math.min((t-t0)/1300,1);e.textContent=Math.round(to*(1-Math.pow(1-k,3)))+p;if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)};
   if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){go();io.disconnect()}})},{threshold:.5});io.observe(e);
  });
 }
 function reveal(w){
  var els=[].slice.call(w.querySelectorAll('.ab-r'));
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e){io.observe(e)});
 }
 function fit(){var s=document.getElementById('ab-svg');if(s)s.setAttribute('viewBox',innerWidth<700?'100 100 800 290':'0 0 960 550')}
 function mount(){
  if(document.getElementById('ab-top')) return true;
  var ws=[].slice.call(document.querySelectorAll('.section-preview-wrapper,.section-editor-wrapper'));
  var foot=ws.filter(function(e){return /^((?:Startseite|Home(?:page)?|Heim|Zuhause)|START)\s*\n?\s*(Über uns|Wir über uns|Über)/i.test((e.innerText||'').trim())||!!(e.querySelector('footer')||e.closest('footer'))}).pop();
  if(!foot) return false;
  var form=ws.filter(function(e){return e!==foot&&e.querySelector('form,input[type=email]')})[0];
  var hide=ws.filter(function(e){return e!==foot&&e!==form});
  hide.forEach(function(e){e.style.display='none'});
  var a=form||foot;while(hide.length&&a.parentElement&&!a.parentElement.contains(hide[0]))a=a.parentElement;
  var s=document.createElement('style');s.id='ab-css';s.textContent=css;document.head.appendChild(s);
  var top=document.createElement('div');top.id='ab-top';top.className='ab';top.innerHTML=hero()+story()+route()+yard()+facts();
  a.parentElement.insertBefore(top,a);if(!form)top.insertAdjacentHTML('afterend','<section style="background:#0F2B4F;color:#fff;padding:56px 20px;text-align:center;font-family:Inter,Poppins,Arial,sans-serif"><div style="max-width:760px;margin:0 auto"><h2 style="font-family:Montserrat,Inter,sans-serif;color:#fff;font-size:30px;font-weight:700;line-height:1.2;margin:0 0 10px">Möchten Sie über Ihren Bedarf sprechen?</h2><p style="margin:0 0 22px;color:#D6DEE9;font-size:16px;line-height:1.55">Senden Sie uns Material, Menge und Zielort. Unser technisches Team antwortet innerhalb eines Werktags.</p><a href="/de/kontakt" style="display:inline-block;background:#F2862E;color:#fff;font-weight:600;padding:13px 28px;border-radius:999px;text-decoration:none">Angebot anfragen</a></div></section>');
  fit();addEventListener('resize',fit);counters(top);reveal(top);
  return true;
 }
 var n=0,iv=setInterval(function(){if(mount()||++n>80)clearInterval(iv)},400);
})();
}catch(e){if(window.console)console.warn("AM-DE v4_about.0",e);}
try{
/* AM-ETHICS v1 (2026-10-13): redesigned Business Ethics page */
(function(){
 if(window.__amEthicsDE) return; window.__amEthicsDE=1;
 if(['/geschäftsethik'].indexOf(decodeURIComponent(location.pathname).toLowerCase().replace(/\/+$/,'').replace(/^\/de(?=\/|$)/,''))<0) return;
 var B='https://assets.wuiltweb.com/241623/';
 var WA='https://wa.me/201146006496?text='+encodeURIComponent('Guten Tag, Al-Manara-Team, ich habe eine Frage zu Ihren Geschäftspraktiken.');
 var IC={
  doc:'<path d="M7 3h7l5 5v13H7zM14 3v5h5M9.5 14l2 2 3.5-4"/>',
  lock:'<path d="M6 11h12v9H6zM8 11V8a4 4 0 018 0v3"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  scale:'<path d="M12 4v16M6 20h12M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  leaf:'<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19c2-4 5-7 9-9"/>'
 };
 function ic(n){return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+IC[n]+'</svg>'}
 var PR=[
  ['doc','Ehrliche Spezifikationen','Wir beschreiben jedes Material mit seiner tatsächlichen Sorte, seinen Spezifikationen und seinen Dokumenten. Was Sie freigeben, das verladen wir.'],
  ['lock','Vertraulichkeit','Kunden-, Lieferanten- und Preisinformationen sind vertraulich. Wir geben niemals Daten eines Kunden an einen anderen weiter.'],
  ['globe','Regelkonformer Export','Wir halten die ägyptischen Exportvorschriften und die Einfuhranforderungen jedes Bestimmungslandes ein.'],
  ['scale','Fairer Umgang','Wir handeln bei jedem Angebot, jedem Vertrag und jeder Lieferung transparent und fair, mit klaren Bedingungen von Anfang an.'],
  ['shield','Sicherheit und verantwortungsvoller Umgang','Ein Sicherheitsdatenblatt für jede Calciumcarbonat-Sorte, sichere Verpackungs- und Verladeverfahren und Partner, die Gesundheit und Sicherheit am Arbeitsplatz achten.'],
  ['chat','Offener Dialog','Wir beantworten Fragen direkt, geben die Informationen weiter, die Käufer für ihre Entscheidung brauchen, und bauen langfristige Beziehungen auf der Grundlage von Vertrauen und Respekt auf.']
 ];
 var ST=[
  ['Bestätigen','Wir stimmen Sorte, Spezifikation und Menge mit Ihnen ab, bevor etwas verladen wird.'],
  ['Dokumentieren','TDS und SDS für jede Calciumcarbonat-Sorte und ein klarer Satz Versanddokumente.'],
  ['Verpacken und verladen','Gewebesäcke oder Big Bags, unter Aufsicht sicher in volle Container verladen.'],
  ['Versenden','Handelsrechnung, Packliste, Konnossement (Bill of Lading) und Ursprungszeugnis, ordnungsgemäß ausgestellt.'],
  ['Nachfassen','Wir bleiben nach der Lieferung in Kontakt und prüfen, ob das Material Ihrer Freigabe entspricht.']
 ];
 var FAQ=[
  ['Geben Sie Informationen über mein Unternehmen oder Preise weiter?','Nein. Kunden-, Lieferanten- und Preisinformationen sind vertraulich. Wir geben sie weder an andere Kunden noch an Dritte weiter.'],
  ['Welche Dokumente erhalte ich mit einer Lieferung?','Handelsrechnung, Packliste, Konnossement (Bill of Lading) und Ursprungszeugnis. Für Calciumcarbonat erhalten Sie außerdem ein TDS und ein SDS je Sorte.'],
  ['Wie stellen Sie sicher, dass das Material meiner Freigabe entspricht?','Wir stimmen vor der Verladung Sorte, Spezifikation und bei Regranulat den MFR-Bereich mit Ihnen ab und beschreiben das Material mit seiner tatsächlichen Sorte.'],
  ['An wen wende ich mich mit einem Anliegen oder einer Beschwerde?','Schreiben Sie unserem Ansprechpartner für technischen Support per WhatsApp unter +20 11 4600 6496 oder per E-Mail. Wir antworten innerhalb eines Werktags und behandeln jede Nachricht vertraulich.']
 ];
 var css='.ae{font-family:Inter,Poppins,Arial,sans-serif;color:#1D2939;line-height:1.55}.ae *{box-sizing:border-box}.ae-w{max-width:1180px;margin:0 auto;padding:0 20px}'+
 '.ae h1,.ae h2,.ae h3{font-family:Montserrat,Inter,sans-serif;margin:0}.ae h2{color:#0F2B4F;font-size:34px;line-height:1.2;margin-bottom:12px}.ae .k{color:#F2862E;font-weight:700;font-size:12px;letter-spacing:.14em;margin-bottom:8px}.ae .lead{color:#475467;font-size:16.5px;max-width:760px;margin:0}'+
 '.ae-hero{position:relative;color:#fff;background:#0A1F3A;overflow:hidden}.ae-hero:before{content:"";position:absolute;inset:0;background:url('+B+'092820261059276aba488fec41b.webp) center/cover;opacity:.32}.ae-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,#0A1F3A 25%,rgba(10,31,58,.55))}'+
 '.ae-hero .ae-w{position:relative;z-index:1;padding:150px 20px 84px}.ae-hero h1{font-size:50px;line-height:1.1;font-weight:800;max-width:780px}.ae-hero h1 span{color:#F2862E}.ae-hero p{color:#C9D6E3;font-size:18px;max-width:640px;margin:18px 0 28px}'+
 '.ae-b{display:inline-block;text-decoration:none;font-weight:700;border-radius:999px;padding:13px 26px;font-size:15px;transition:all .25s;margin:0 10px 10px 0}.ae-b.o{background:#F2862E;color:#fff}.ae-b.o:hover{box-shadow:0 8px 20px rgba(242,134,46,.45);transform:translateY(-2px)}.ae-b.g{border:2px solid rgba(255,255,255,.55);color:#fff}.ae-b.g:hover{background:#fff;color:#0F2B4F}'+
 '.ae-tr{background:#fff;margin-top:-34px;position:relative;z-index:2}.ae-tr .ae-w{display:grid;grid-template-columns:repeat(4,1fr);gap:0;background:#fff;border-radius:16px;box-shadow:0 12px 34px rgba(15,43,79,.14);padding:0;overflow:hidden;max-width:1140px}.ae-tr div.i{padding:22px 22px;border-right:1px solid #EEF2F6}.ae-tr div.i:last-child{border:0}.ae-tr b{display:block;color:#0F2B4F;font-family:Montserrat,Inter,sans-serif;font-size:15px}.ae-tr span{font-size:13px;color:#667085}'+
 '.ae-s{padding:80px 0}.ae-s.l{background:#F4F7FA}'+
 '.ae-pg{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:34px}.ae-p{background:#fff;border:1px solid #DCE4EC;border-radius:16px;padding:26px;position:relative;overflow:hidden;transition:transform .3s,box-shadow .3s}.ae-p:hover{transform:translateY(-5px);box-shadow:0 16px 34px rgba(15,43,79,.13)}.ae-p .n{position:absolute;right:18px;top:12px;font-family:Montserrat,Inter,sans-serif;font-weight:800;font-size:46px;color:#EEF2F6}.ae-p .ico{width:52px;height:52px;border-radius:14px;background:#0F2B4F;color:#F2862E;display:flex;align-items:center;justify-content:center;margin-bottom:16px}.ae-p h3{color:#0F2B4F;font-size:18px;margin-bottom:8px;position:relative}.ae-p p{margin:0;color:#475467;font-size:14.5px;position:relative}'+
 '.ae-sp{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}.ae-im{border-radius:20px;min-height:380px;background-size:cover;background-position:center;box-shadow:0 18px 40px rgba(15,43,79,.18)}.ae-ck{list-style:none;margin:20px 0 0;padding:0}.ae-ck li{padding:11px 0 11px 34px;position:relative;border-top:1px solid #DCE4EC;font-size:15px;color:#344054}.ae-ck li:before{content:"";position:absolute;left:0;top:13px;width:20px;height:20px;border-radius:50%;background:#F2862E url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27white%27 stroke-width=%273%27%3E%3Cpath d=%27M6 12l4 4 8-8%27/%3E%3C/svg%3E") center/14px no-repeat}'+
 '.ae-tl{display:grid;grid-template-columns:repeat(5,1fr);gap:16px;margin-top:40px;position:relative}.ae-tl:before{content:"";position:absolute;left:5%;right:5%;top:24px;height:2px;background:linear-gradient(90deg,#F2862E,#0F2B4F)}.ae-st{position:relative;text-align:center;padding:0 6px}.ae-st .d{width:48px;height:48px;border-radius:50%;background:#fff;border:2px solid #F2862E;color:#0F2B4F;font-family:Montserrat,Inter,sans-serif;font-weight:800;display:flex;align-items:center;justify-content:center;margin:0 auto 14px;position:relative;z-index:1}.ae-st h3{color:#0F2B4F;font-size:16px;margin-bottom:6px}.ae-st p{margin:0;font-size:13.5px;color:#475467}'+
 '.ae-pt{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:30px}.ae-pt div{background:#0F2B4F;border-radius:18px;padding:30px;color:#fff}.ae-pt div.b{background:#fff;border:1px solid #DCE4EC;color:#1D2939}.ae-pt h3{color:#fff;font-size:20px;margin-bottom:10px}.ae-pt .b h3{color:#0F2B4F}.ae-pt ul{margin:0;padding-left:18px}.ae-pt li{margin:8px 0;font-size:14.5px;color:#C9D6E3}.ae-pt .b li{color:#475467}'+
 '.ae-fq details{background:#fff;border:1px solid #DCE4EC;border-radius:12px;margin-bottom:10px;padding:0 20px}.ae-fq summary{cursor:pointer;list-style:none;padding:17px 0;font-weight:600;color:#0F2B4F;display:flex;justify-content:space-between;gap:12px}.ae-fq summary::-webkit-details-marker{display:none}.ae-fq summary:after{content:"+";color:#F2862E;font-size:22px;line-height:1}.ae-fq details[open] summary:after{content:"-"}.ae-fq p{margin:0 0 16px;color:#475467;font-size:14.5px}'+
 '.ae-cta{background:linear-gradient(135deg,#0F2B4F,#0A1F3A);border-radius:22px;padding:44px;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;color:#fff}.ae-cta h2{color:#fff;font-size:28px;margin-bottom:6px}.ae-cta p{margin:0;color:#C9D6E3;max-width:560px}'+
 '.ae-r{opacity:0;transform:translateY(18px);transition:opacity .6s ease,transform .6s ease}.ae-r.in{opacity:1;transform:none}'+
 '@media(max-width:980px){.ae-pg{grid-template-columns:repeat(2,1fr)}.ae-sp{grid-template-columns:1fr;gap:28px}.ae-tr .ae-w{grid-template-columns:repeat(2,1fr)}.ae-tr div.i:nth-child(2){border:0}.ae-tl{grid-template-columns:1fr;gap:20px}.ae-tl:before{display:none}.ae-st{display:grid;grid-template-columns:48px 1fr;gap:0 16px;text-align:left}.ae-st .d{margin:0;grid-row:span 2}.ae-pt{grid-template-columns:1fr}}'+
 '@media(max-width:620px){.ae-hero h1{font-size:34px}.ae-hero .ae-w{padding:120px 20px 64px}.ae-hero p{font-size:16px}.ae h2{font-size:26px}.ae-s{padding:56px 0}.ae-pg{grid-template-columns:1fr}.ae-im{min-height:260px}.ae-cta{padding:28px}.ae-tr .ae-w{margin:0 16px}}'+
 '@media(prefers-reduced-motion:reduce){.ae-r{opacity:1;transform:none;transition:none}.ae *{transition:none!important}}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 function build(){
  var h='<section class="ae-hero"><div class="ae-w"><div class="k" style="color:#F2862E;font-weight:700;font-size:12px;letter-spacing:.14em;margin-bottom:12px">GESCHÄFTSETHIK UND COMPLIANCE</div><h1>So machen wir Geschäfte: <span>ehrlich, vertraulich und regelkonform.</span></h1><p>Genaue Spezifikationen, geschützte Informationen, gesetzeskonforme Exporte und fairer Umgang bei jedem Angebot, jedem Vertrag und jeder Lieferung.</p><a class="ae-b o" href="#ae-principles">Unsere Grundsätze lesen</a><a class="ae-b g" href="'+WA+'" target="_blank" rel="noopener">Stellen Sie uns eine Frage</a></div></section>';
  h+='<div class="ae-tr ae-r"><div class="ae-w"><div class="i"><b>TDS + SDS</b><span>für jede Calciumcarbonat-Sorte</span></div><div class="i"><b>Sorte bestätigt</b><span>mit Ihnen vor jeder Verladung</span></div><div class="i"><b>Vertraulich</b><span>Kunden-, Lieferanten- und Preisdaten</span></div><div class="i"><b>1 Werktag</b><span>Antwortzeit für jede Nachricht</span></div></div></div>';
  h+='<section class="ae-s" id="ae-principles"><div class="ae-w"><div class="k">UNSERE GRUNDSÄTZE</div><h2>Sechs Verpflichtungen, nach denen wir arbeiten</h2><p class="lead">Diese Grundsätze befolgt jedes Mitglied unseres Teams in der Zusammenarbeit mit Kunden, Lieferanten und Partnern.</p><div class="ae-pg">'+PR.map(function(p,i){return '<div class="ae-p ae-r"><span class="n">0'+(i+1)+'</span><div class="ico">'+ic(p[0])+'</div><h3>'+p[1]+'</h3><p>'+p[2]+'</p></div>'}).join('')+'</div></div></section>';
  h+='<section class="ae-s l"><div class="ae-w"><div class="ae-sp"><div class="ae-im ae-r" style="background-image:url('+B+'08312022090259630f23c3bebd0.jpg)"></div><div class="ae-r"><div class="k">KREISLAUFWIRTSCHAFT</div><h2>Ein zweites Leben für Kunststoff</h2><p class="lead">Unser PP- und PE-Regranulat gibt Kunststoff aus Industrie- und Verbraucherabfällen (Post-Industrial und Post-Consumer) ein zweites Leben als Rohstoff für neue Produkte.</p><ul class="ae-ck"><li>Hilft Herstellern, den Einsatz von Neuware zu verringern</li><li>Sorten nach Polymer, Farbe, Herkunft und MFR definiert</li><li>Für Spritzguss, Extrusion, Blasformen, Folien und Bitumenbahnen</li></ul></div></div></div></section>';
  h+='<section class="ae-s"><div class="ae-w"><div class="k">IN DER PRAXIS</div><h2>Von der Anfrage bis zur Lieferung</h2><p class="lead">So zeigen sich diese Verpflichtungen in jedem Auftrag.</p><div class="ae-tl">'+ST.map(function(s,i){return '<div class="ae-st ae-r"><div class="d">'+(i+1)+'</div><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div>'}).join('')+'</div></div></section>';
  h+='<section class="ae-s l"><div class="ae-w"><div class="ae-sp"><div class="ae-r"><div class="k">SICHERHEIT UND VERANTWORTUNGSVOLLER UMGANG</div><h2>Sicherheit von der Verpackung bis zum Hafen</h2><p class="lead">Wir stellen für jede Calciumcarbonat-Sorte ein Sicherheitsdatenblatt bereit, befolgen sichere Verpackungs- und Verladeverfahren und arbeiten mit Partnern, die Gesundheit und Sicherheit am Arbeitsplatz achten.</p><ul class="ae-ck"><li>GHS-Sicherheitsdatenblatt mit 16 Abschnitten auf Englisch, Französisch, Spanisch und Portugiesisch</li><li>Gewebesäcke oder Big Bags, in vollen Containern verladen</li><li>Klare Hinweise zu Handhabung und Lagerung in jedem Datenblatt</li></ul></div><div class="ae-im ae-r" style="background-image:url('+B+'0906202112193161360753c9f93.jpeg)"></div></div></div></section>';
  h+='<section class="ae-s"><div class="ae-w"><div class="k">PARTNERSCHAFT</div><h2>Auf gegenseitigem Respekt aufgebaut</h2><div class="ae-pt"><div class="ae-r"><h3>Was Sie von uns erwarten können</h3><ul><li>Die tatsächliche Sorte und Spezifikation, schriftlich</li><li>Vertrauliche Behandlung Ihrer Informationen</li><li>Vollständige und korrekte Versanddokumente</li><li>Direkte Antworten innerhalb eines Werktags</li></ul></div><div class="b ae-r"><h3>Worum wir unsere Partner bitten</h3><ul><li>Genaue Angaben zu Ihren Anforderungen</li><li>Vertraulichkeit auf beiden Seiten</li><li>Einhaltung der geltenden Handelsgesetze</li><li>Offene Kommunikation, wenn sich etwas ändert</li></ul></div></div></div></section>';
  h+='<section class="ae-s l"><div class="ae-w ae-fq"><div class="k">FRAGEN</div><h2>Häufige Fragen</h2><div style="margin-top:24px">'+FAQ.map(function(q){return '<details class="ae-r"><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>'}).join('')+'</div></div></section>';
  h+='<section class="ae-s"><div class="ae-w"><div class="ae-cta ae-r"><div><h2>Haben Sie eine Frage oder ein Anliegen?</h2><p>Schreiben Sie unserem Ansprechpartner für technischen Support. Jede Nachricht wird vertraulich behandelt und innerhalb eines Werktags beantwortet.</p></div><div><a class="ae-b o" href="'+WA+'" target="_blank" rel="noopener">WhatsApp +20 11 4600 6496</a><a class="ae-b g" href="/de/kontakt">Zur Kontaktseite</a></div></div></div></section>';
  return h;
 }
 function reveal(w){
  var els=[].slice.call(w.querySelectorAll('.ae-r'));
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;var i=[].indexOf.call(t.parentNode.children,t);t.style.transitionDelay=(i%4)*70+'ms';t.classList.add('in');io.unobserve(t)}})},{rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e)});
 }
 function ld(){
  var s=document.createElement('script');s.type='application/ld+json';s.setAttribute('data-am-ethics','1');
  s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage','mainEntity':FAQ.map(function(q){return {'@type':'Question','name':q[0],'acceptedAnswer':{'@type':'Answer','text':q[1]}}})});
  document.head.appendChild(s);
 }
 function mount(){
  if(document.getElementById('am-ethics')) return true;
  var ws=[].slice.call(document.querySelectorAll('.section-preview-wrapper,.section-editor-wrapper'));
  var foot=ws.filter(function(e){return /^((?:Startseite|Home(?:page)?|Heim|Zuhause)|START)\s*\n?\s*(Über uns|Wir über uns|Über)/i.test((e.innerText||'').trim())||!!(e.querySelector('footer')||e.closest('footer'))}).pop();
  if(!foot) return false;
  var hide=ws.filter(function(e){return e!==foot&&!e.contains(foot)&&!foot.contains(e)});
  hide.forEach(function(e){e.style.display='none'});
  var w=document.createElement('div');w.id='am-ethics';w.className='ae';w.innerHTML=build();
  var a=foot;while(hide.length&&a.parentElement&&!a.parentElement.contains(hide[0]))a=a.parentElement;
  a.parentElement.insertBefore(w,a);
  reveal(w);ld();
  return true;
 }
 var n=0,iv=setInterval(function(){if(mount()||++n>60)clearInterval(iv)},400);
})();
}catch(e){if(window.console)console.warn("AM-DE v4_ethics.0",e);}
try{
(function(){
 if(window.__amContactDE) return; window.__amContactDE=1;
 if(['/kontakt'].indexOf(decodeURIComponent(location.pathname).toLowerCase().replace(/\/+$/,'').replace(/^\/de(?=\/|$)/,''))<0) return;
 var WA='https://wa.me/201146006496?text='+encodeURIComponent('Guten Tag, Al-Manara-Team, ich habe Sie auf manaragrp.com gefunden. Produkt / Sorte: ... / Anwendung: ... / Menge: ... / Bestimmungshafen: ...');
 function ic(d,s){return '<svg viewBox="0 0 24 24" width="'+(s||24)+'" height="'+(s||24)+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>'}
 var I={wa:'<path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8z"/><path d="M9 9.5c.3 2.2 2.3 4.2 4.6 4.9l1.2-1.3-1.8-.9-.8.6c-.9-.4-1.6-1.1-2-2l.6-.8-.9-1.8z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/>',arw:'<path d="M5 12h14M13 6l6 6-6 6"/>',box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',scale:'<path d="M12 3v18M5 21h14M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0zM6 7h12"/>',ship:'<path d="M3 17l2 3h14l2-3zM6 17V9h12v8M12 9V4h4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'};
 var css='.ct{font-family:Inter,Poppins,Arial,sans-serif;color:#1D2939;line-height:1.55}.ct *{box-sizing:border-box}.ct-w{max-width:1200px;margin:0 auto;padding:0 20px}.ct h1,.ct h2,.ct h3{font-family:Montserrat,Inter,sans-serif;margin:0;line-height:1.15}'+
 '.ct-r{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}.ct-r.in{opacity:1;transform:none}'+
 '.ct-hero{position:relative;background:linear-gradient(135deg,#0A1F3A,#0F2B4F 60%,#143a66);color:#fff;overflow:hidden;padding:150px 0 130px}.ct-hero:before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.09) 1.2px,transparent 1.4px);background-size:26px 26px;-webkit-mask-image:linear-gradient(90deg,#000,transparent 80%);mask-image:linear-gradient(90deg,#000,transparent 80%)}.ct-hero:after{content:"";position:absolute;right:-140px;top:-140px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(242,134,46,.28),transparent 68%)}.ct-hero .ct-w{position:relative;z-index:1}'+
 '.ct-pill{display:inline-block;border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:7px 16px;font-size:12px;letter-spacing:.16em;font-weight:700;color:#F2862E;margin-bottom:22px}.ct-hero h1{font-size:50px;font-weight:800;max-width:800px}.ct-hero h1 span{color:#F2862E}.ct-hero p{font-size:18px;color:#C9D6E3;max-width:640px;margin:20px 0 0}'+
 '.ct-main{background:#F4F7FA;padding:0 0 70px}.ct-g{display:grid;grid-template-columns:1fr 1.15fr;gap:28px;margin-top:-70px;position:relative;z-index:2;align-items:start}.ct-col{display:grid;gap:18px}'+
 '.ct-cd{display:flex;gap:18px;align-items:flex-start;background:#fff;border:1px solid #DCE4EC;border-radius:20px;padding:24px 26px;box-shadow:0 14px 34px rgba(15,43,79,.08);text-decoration:none;color:inherit}.ct-ic{flex:none;width:54px;height:54px;border-radius:15px;background:#0F2B4F;color:#fff;display:flex;align-items:center;justify-content:center}.ct-cd h3{font-size:12px;letter-spacing:.14em;color:#667085;font-weight:700;margin-bottom:6px}.ct-cd b{display:block;color:#0F2B4F;font-size:18px;font-weight:700}.ct-cd a{color:#0F2B4F;text-decoration:none;font-weight:700;font-size:16.5px;display:block;margin-top:2px}.ct-cd a:hover{color:#F2862E}.ct-cd small{display:block;color:#667085;font-size:14px;margin-top:4px}'+
 '.ct-wa{background:linear-gradient(135deg,#0F2B4F,#0A1F3A);border:0;color:#fff;position:relative;overflow:hidden;transition:transform .3s}.ct-wa:hover{transform:translateY(-4px)}.ct-wa:after{content:"";position:absolute;right:-40px;bottom:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(37,211,102,.35),transparent 70%)}.ct-wa .ct-ic{background:#25D366}.ct-wa h3{color:#8FD3A8}.ct-wa b{color:#fff;font-size:22px}.ct-wa small{color:#C9D6E3}.ct-wa .go{display:inline-flex;gap:8px;align-items:center;margin-top:14px;background:#25D366;color:#0A1F3A;font-weight:700;border-radius:999px;padding:10px 20px;font-size:14.5px;position:relative;z-index:1}'+
 '.ct-fm{background:#fff;border:1px solid #DCE4EC;border-radius:24px;padding:34px;box-shadow:0 22px 50px rgba(15,43,79,.12)}.ct-fm h2{font-size:26px;color:#0F2B4F;margin-bottom:6px}.ct-fm>p{color:#667085;margin:0 0 20px;font-size:15px}.ct-fm form{width:100%}.ct-fm .ct-nt{font-size:13px;color:#667085;margin-top:14px}'+
 '.ct-s{padding:80px 0 20px;background:#F4F7FA}.ct-s h2{font-size:34px;color:#0F2B4F;font-weight:800}.ct-k{font-size:12px;letter-spacing:.18em;color:#F2862E;font-weight:700;margin-bottom:12px}.ct-st{display:grid;grid-template-columns:repeat(5,1fr);gap:16px;margin-top:30px}.ct-sp{background:#fff;border:1px solid #DCE4EC;border-radius:18px;padding:22px 18px;text-align:center;transition:all .3s}.ct-sp:hover{transform:translateY(-6px);border-color:#F2862E;box-shadow:0 18px 36px rgba(15,43,79,.12)}.ct-sp .ct-ic{margin:0 auto 12px;background:#EAF2FB;color:#0F2B4F;border-radius:50%}.ct-sp b{display:block;color:#0F2B4F;font-size:15.5px}.ct-sp span{font-size:13.5px;color:#667085}'+
 '.ct-fq{background:#F4F7FA;padding:50px 0 90px}.ct-fq details{background:#fff;border:1px solid #DCE4EC;border-radius:16px;padding:0 24px;margin-top:12px}.ct-fq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px;align-items:center;padding:20px 0;font-weight:700;color:#0F2B4F;font-size:16.5px}.ct-fq summary::-webkit-details-marker{display:none}.ct-fq summary:after{content:"+";font-size:24px;color:#F2862E;transition:transform .3s}.ct-fq details[open] summary:after{transform:rotate(45deg)}.ct-fq details p{margin:0 0 20px;color:#475467}'+
 '@media(prefers-reduced-motion:reduce){.ct-r{opacity:1;transform:none;transition:none}}'+
 '@media(max-width:1020px){.ct-g{grid-template-columns:1fr}.ct-st{grid-template-columns:repeat(3,1fr)}.ct-hero h1{font-size:40px}}'+
 '@media(max-width:620px){.ct-hero{padding:118px 0 110px}.ct-hero h1{font-size:30px}.ct-hero p{font-size:16.5px}.ct-fm{padding:22px}.ct-st{grid-template-columns:1fr 1fr}.ct-s h2{font-size:27px}.ct-cd{padding:20px}.ct-s{padding:56px 0 10px}.ct-fq{padding:36px 0 60px}}';
 var STEPS=[['box','Produkt und Sorte','Calciumcarbonat-Sorte oder Polymertyp'],['gear','Anwendung','Was Sie damit herstellen'],['scale','Menge','Pro Lieferung oder pro Monat'],['ship','Zielort','Land und Hafen'],['clock','Zeitrahmen','Wann Sie das Material benötigen']];
 var FAQ=[['Was sollte meine Anfrage enthalten?','Produkt oder Sorte, Ihre Anwendung, die benötigte Menge, Bestimmungsland und -hafen sowie den Zeitrahmen. Je mehr wir wissen, desto schneller können wir ein geeignetes Material empfehlen.'],['Stellen Sie technische Datenblätter und Sicherheitsdatenblätter bereit?','Ja. Jede Calciumcarbonat-Sorte hat ein technisches Datenblatt (TDS) und ein Sicherheitsdatenblatt (SDS). Die Sicherheitsdatenblätter sind auf Englisch, Französisch, Spanisch und Portugiesisch verfügbar.'],['In welchen Sprachen können wir zusammenarbeiten?','Unser Team arbeitet auf Englisch und Arabisch. Sicherheitsdatenblätter und Kataloge sind auch auf Französisch, Spanisch und Portugiesisch verfügbar.'],['Wie erfolgt der Versand?','Wir liefern volle Containerladungen ab ägyptischen Häfen und koordinieren mit Ihnen Verpackung, Dokumente und Versand, vom Angebot bis zur Verladung.']];
 function hero(){return '<section class="ct-hero"><div class="ct-w ct-r"><div class="ct-pill">KONTAKT ZU AL MANARA</div><h1>Sagen Sie uns, was Sie benötigen. <span>Wir antworten innerhalb eines Werktags.</span></h1><p>Nennen Sie uns Material, Anwendung, Menge und Zielort. Unser technisches Support-Team antwortet Ihnen mit den passenden Lieferinformationen.</p></div></section>'}
 function main(){
  return '<section class="ct-main"><div class="ct-w"><div class="ct-g"><div class="ct-col ct-r">'+
  '<a class="ct-cd ct-wa" href="'+WA+'" target="_blank" rel="noopener"><div class="ct-ic">'+ic(I.wa,28)+'</div><div><h3>DER SCHNELLSTE WEG ZU UNS</h3><b>WhatsApp +20 11 4600 6496</b><small>Technisches Support-Team</small><span class="go">Chat starten '+ic(I.arw,16)+'</span></div></a>'+
  '<div class="ct-cd"><div class="ct-ic">'+ic(I.mail,24)+'</div><div><h3>E-MAIL</h3><a href="mailto:waleed@manaragrp.com">waleed@manaragrp.com</a></div></div>'+
  '<div class="ct-cd"><div class="ct-ic">'+ic(I.pin,24)+'</div><div><h3>HAUPTSITZ</h3><b style="font-size:16.5px">E9 Sky Degla1, Stadt des 10. Ramadan, Ägypten</b></div></div></div>'+
  '<div class="ct-fm ct-r"><h2>Senden Sie uns Ihre Anfrage</h2><p>Füllen Sie das Formular aus. Wir antworten per E-Mail oder WhatsApp.</p><div id="ct-slot"></div><div class="ct-nt">Wir verwenden Ihre Daten nur zur Beantwortung Ihrer Anfrage.</div></div></div></div></section>';
 }
 function steps(){return '<section class="ct-s"><div class="ct-w"><div class="ct-k">FÜR EINE SCHNELLERE ANTWORT</div><h2>Was Ihre Nachricht enthalten sollte</h2><div class="ct-st">'+STEPS.map(function(s){return '<div class="ct-sp ct-r"><div class="ct-ic">'+ic(I[s[0]],24)+'</div><b>'+s[1]+'</b><span>'+s[2]+'</span></div>'}).join('')+'</div></div></section>'}
 function faq(){return '<section class="ct-fq"><div class="ct-w"><div class="ct-k" style="margin-top:50px">KURZE ANTWORTEN</div><h2 style="font-size:30px;color:#0F2B4F">Bevor Sie uns schreiben</h2>'+FAQ.map(function(f,i){return '<details'+(i?'':' open')+'><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>'}).join('')+'</div></section>'}
 function reveal(w){var els=[].slice.call(w.querySelectorAll('.ct-r'));if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.classList.add('in')});return}var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -6% 0px'});els.forEach(function(e){io.observe(e)})}
 function mount(){
  if(document.getElementById('ct-top')) return true;
  var ws=[].slice.call(document.querySelectorAll('.section-preview-wrapper,.section-editor-wrapper'));
  var foot=ws.filter(function(e){return /^((?:Startseite|Home(?:page)?|Heim|Zuhause)|START)\s*\n?\s*(Über uns|Wir über uns|Über)/i.test((e.innerText||'').trim())||!!(e.querySelector('footer')||e.closest('footer'))}).pop();
  var fw=ws.filter(function(e){return e!==foot&&e.querySelector('form')})[0];
  if(!foot||!fw) return false;var f=fw.querySelector('form');
  var node=f;
  var st=document.createElement('style');st.id='ct-css';st.textContent=css;document.head.appendChild(st);
  var top=document.createElement('div');top.id='ct-top';top.className='ct';top.innerHTML=hero()+main()+steps()+faq();
  var a=foot;while(a.parentElement&&!a.parentElement.contains(fw))a=a.parentElement;
  a.parentElement.insertBefore(top,a);
  top.querySelector('#ct-slot').appendChild(node);node.style.cssText='position:static!important;width:100%!important;margin:0!important;height:auto!important;min-height:0!important;top:auto!important;left:auto!important;';
  ws.forEach(function(e){if(e!==foot)e.style.display='none'});reveal(top);return true;
 }
 var n=0,iv=setInterval(function(){if(mount()||++n>80)clearInterval(iv)},400);
})();
}catch(e){if(window.console)console.warn("AM-DE v4_contact.0",e);}
try{
/* AM-MINING ES v1 (2026-11-03): pagina completa /de/mineralien (carbonato de calcio + talco). Autonoma: no depende de secciones nativas salvo el pie de pagina. */
(function(){
 if(window.__amMinDE) return; window.__amMinDE=1;
 if(!(/^\/de(\/|$)/i.test(location.pathname)||/^de/i.test(document.documentElement.lang||''))) return;
 if(['/am-mining','/mineralien'].indexOf(decodeURIComponent(location.pathname).toLowerCase().replace(/\/+$/,'').replace(/^\/de(?=\/|$)/,''))<0) return;
 var B='https://assets.wuiltweb.com/241623/',MU=String.fromCharCode(181),WAN='201146006496';
 var D={"grades":[{"code":"AM-UC08","series":"uncoated","d50":"2.2","d98":"8 ± 1","bulk":"0.50 – 0.65","white":"97","coating":"","apps":["Plastics","Paints","Coatings","Adhesives","Paper","Industrial Applications"],"chem":{"CaCO₃":"≥ 99.0 %","CaO":"≤ 55.64 %","MgO":"≤ 0.15 %","Fe₂O₃":"≤ 0.01 %","SiO₂":"≤ 0.3 %","HCl insoluble":"≤ 0.3 %","Loss on ignition (900 °C)":"43.5 – 44.5 %","Refractive index":"1.59"}},{"code":"AM-UC10","series":"uncoated","d50":"2.6","d98":"10 ± 1","bulk":"0.55 – 0.70","white":"97","coating":"","apps":["Plastics","Paints","Coatings","Adhesives","Paper","Industrial Applications"]},{"code":"AM-UC12","series":"uncoated","d50":"3.0","d98":"12 ± 1","bulk":"0.60 – 0.75","white":"97","coating":"","apps":["Plastics","Paints","Coatings","Adhesives","Paper","Industrial Applications"]},{"code":"AM-UC15","series":"uncoated","d50":"3.5","d98":"15 ± 1","bulk":"0.65 – 0.80","white":"97","coating":"","apps":["Plastics","Paints","Coatings","Adhesives","Paper","Industrial Applications"]},{"code":"AM-UC20","series":"uncoated","d50":"5.0","d98":"20 ± 1","bulk":"0.70 – 0.90","white":"97","coating":"","apps":["Rubber","Waterproofing Membranes","Construction Chemicals","Wall Putties","Glaze","Paints & Adhesives","Environmental Protection"]},{"code":"AM-UC25","series":"uncoated","d50":"5.7","d98":"25 ± 1","bulk":"0.75 – 0.95","white":"97","coating":"","apps":["Rubber","Waterproofing Membranes","Construction Chemicals","Wall Putties","Glaze","Paints & Adhesives","Environmental Protection"]},{"code":"AM-UC45","series":"uncoated","d50":"9.5","d98":"45 ± 1","bulk":"0.85 – 1.05","white":"97","coating":"","apps":["Rubber","Waterproofing Membranes","Construction Chemicals","Wall Putties","Glaze","Paints & Adhesives","Environmental Protection"]},{"code":"AM-CN08","series":"coated","d50":"2.2","d98":"8 ± 1","bulk":"0.75 – 0.80","white":"97","coating":"11 – 12","apps":["Plastic Films","Plastic Sheets","PVC Profiles","Cables","Masterbatch"]},{"code":"AM-CN10","series":"coated","d50":"2.6","d98":"10 ± 1","bulk":"0.80 – 0.90","white":"97","coating":"10 – 11","apps":["Plastic Films","Plastic Sheets","PVC Profiles","Cables","Masterbatch"]},{"code":"AM-CN12","series":"coated","d50":"3.0","d98":"12 ± 1","bulk":"0.85 – 0.95","white":"97","coating":"9.5 – 11","apps":["Plastic Films","Plastic Sheets","PVC Profiles","Cables","Plastic Molding"]},{"code":"AM-CN15","series":"coated","d50":"3.5","d98":"15 ± 1","bulk":"0.90 – 1.00","white":"97","coating":"8.5 – 9.5","apps":["Plastic Films","Plastic Sheets","PVC Profiles","Cables","Plastic Molding"]},{"code":"AM-CN20","series":"coated","d50":"5.0","d98":"20 ± 1","bulk":"0.95 – 1.05","white":"97","coating":"8 – 9","apps":["PVC Pipes","PVC Profiles","Plastic Sheets","Cables","Injection Molding"]},{"code":"AM-CN25","series":"coated","d50":"5.7","d98":"25 ± 1","bulk":"1.00 – 1.10","white":"97","coating":"7 – 8","apps":["PVC Pipes","PVC Profiles","Plastic Sheets","Injection Molding"]},{"code":"AM-CN45","series":"coated","d50":"9.5","d98":"45 ± 1","bulk":"1.05 – 1.20","white":"97","coating":"6 – 7","apps":["PVC Pipes","PVC Profiles","Injection Molding"]}],"IMG":{"base":"https://assets.wuiltweb.com/241623/","map":{"AM-UC08":"101320260526496acdc119eae4c.webp","AM-UC10":"101320260527046acdc128f1e74.webp","AM-UC12":"101320260527146acdc132a75d8.webp","AM-UC15":"101320260527226acdc13ad79b8.webp","AM-UC20":"101320260527316acdc143f03d2.webp","AM-UC25":"101320260527436acdc14fce2ec.webp","AM-UC45":"101320260527536acdc1598e846.webp","AM-CN08":"101320260528026acdc16218862.webp","AM-CN10":"101320260528136acdc16d14a20.webp","AM-CN12":"101320260528216acdc17563ac6.webp","AM-CN15":"101320260528316acdc17fc3d9d.webp","AM-CN20":"101320260528406acdc188b2899.webp","AM-CN25":"101320260528486acdc190b6ccb.webp","AM-CN45":"101320260528576acdc199bdca6.webp"}}}, TIMG={"AM-TL12":"101620260518296ad1b3a59b1c0.webp","AM-TL15":"101620260518436ad1b3b324488.webp","AM-TL20":"101620260518486ad1b3b8b491c.webp","AM-TL24":"101620260518546ad1b3bebd3c6.webp","AM-TL30":"101620260518586ad1b3c2d8184.webp","AM-TL40":"101620260519076ad1b3cb9d01a.webp","AM-TL50":"101620260519096ad1b3cdca367.webp"};
 var A=function(x){return [].slice.call(x);};
 function wa(t){return 'https://wa.me/'+WAN+'?text='+encodeURIComponent(t);}
 function nf(s){return String(s==null?'':s).replace(/(\d)\.(\d)/g,'$1,$2');}
 var AE='&';
 function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':AE+'amp;','<':AE+'lt;','>':AE+'gt;','"':AE+'quot;'}[c];});}
 function el(h){var t=document.createElement('div');t.innerHTML=h;return t.firstElementChild;}
 var WA=wa('Guten Tag, Al-Manara-Team, ich möchte ein Angebot für Calciumcarbonat anfragen. Sorte: ... / Menge: ... / Zielort: ...');
 var WT=wa('Guten Tag, Al-Manara-Team, ich möchte Informationen zu Talkumpulver.');
 var CAT='mailto:waleed@manaragrp.com?subject='+encodeURIComponent('Anfrage: Calciumcarbonat-Katalog');
 var IMG={ucs:'10312023161119654127271861b.jpg',cn:'10312023161120654127287f0ba.jpg',tc:'110120231132106542373a17aa1.jpg',h:'1102202307480265435432ea797.jpg',m1:'1102202307480265435432ea797.jpg',m2:'110220230748076543543725f4a.jpg',m3:'11022023074601654353b90614e.jpg'};
 var css='.am2{font-family:Inter,Poppins,Arial,sans-serif;color:#1D2939;line-height:1.55}.am2 *{box-sizing:border-box}.am2-w{max-width:1180px;margin:0 auto;padding:0 20px}'+
 '.am2 h1,.am2 h2,.am2 h3{font-family:Montserrat,Inter,sans-serif;margin:0;font-weight:700}.am2 h2{color:#0F2B4F;font-size:34px;line-height:1.2;margin-bottom:12px}.am2 .k{color:#F2862E;font-weight:700;font-size:12px;letter-spacing:.14em;margin-bottom:8px}.am2 .lead{color:#475467;font-size:16.5px;max-width:760px;margin:0}'+
 '.am2-hero{position:relative;color:#fff;background:#0A1F3A;overflow:hidden}.am2-hero:before{content:"";position:absolute;inset:0;background:url('+B+IMG.h+') center/cover;opacity:.28}.am2-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,#0A1F3A 30%,rgba(10,31,58,.6))}'+
 '.am2-hero .am2-w{position:relative;z-index:1;padding:150px 20px 90px;display:grid;grid-template-columns:1.25fr 1fr;gap:48px;align-items:center}.am2-hero h1{font-size:48px;line-height:1.1;font-weight:800}.am2-hero h1 span{color:#F2862E}.am2-hero p.s{color:#C9D6E3;font-size:17.5px;max-width:600px;margin:18px 0 28px}'+
 '.am2-b{display:inline-block;text-decoration:none;font-weight:700;border-radius:999px;padding:13px 26px;font-size:15px;transition:all .25s;margin:0 10px 10px 0;cursor:pointer;border:0}.am2-b.o{background:#F2862E;color:#fff}.am2-b.o:hover{box-shadow:0 8px 20px rgba(242,134,46,.45);transform:translateY(-2px)}.am2-b.g{border:2px solid rgba(255,255,255,.55);color:#fff;background:transparent}.am2-b.g:hover{background:#fff;color:#0F2B4F}.am2-b.n{background:#0F2B4F;color:#fff}.am2-b.n:hover{background:#F2862E}'+
 '.am2-gl{background:rgba(255,255,255,.08);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.18);border-radius:20px;padding:26px}.am2-gl .t{font-size:12px;letter-spacing:.14em;color:#F2862E;font-weight:700;margin-bottom:14px}.am2-gl .g{display:grid;grid-template-columns:1fr 1fr;gap:16px 18px}.am2-gl b{display:block;font-family:Montserrat,Inter,sans-serif;font-size:26px;line-height:1.1}.am2-gl span{font-size:12.5px;color:#C9D6E3}'+
 '.am2-s{padding:80px 0}.am2-s.l{background:#F4F7FA}'+
 '.am2-pg{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:34px}.am2-c{background:#fff;border:1px solid #DCE4EC;border-radius:18px;overflow:hidden;display:flex;flex-direction:column;transition:transform .3s,box-shadow .3s}.am2-c:hover{transform:translateY(-6px);box-shadow:0 18px 38px rgba(15,43,79,.15)}.am2-c .im{height:210px;background-size:cover;background-position:center;position:relative}.am2-c .im:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(10,31,58,.55))}.am2-c .bd{position:absolute;left:14px;bottom:12px;z-index:1;color:#fff;font-family:Montserrat,Inter,sans-serif;font-weight:800;font-size:22px}.am2-c .in{padding:22px;display:flex;flex-direction:column;gap:10px;flex:1}.am2-c p{margin:0;color:#475467;font-size:14.5px}.am2-ch{display:flex;flex-wrap:wrap;gap:6px}.am2-ch span{background:#F4F7FA;border:1px solid #DCE4EC;border-radius:999px;padding:4px 11px;font-size:12px;font-weight:600;color:#0F2B4F}.am2-c .am2-b{margin:auto 0 0;align-self:flex-start}'+
 '.am2-wk{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}.am2-st{counter-reset:s;list-style:none;margin:22px 0 24px;padding:0}.am2-st li{counter-increment:s;position:relative;padding:12px 0 12px 56px;border-top:1px solid #DCE4EC;color:#344054;font-size:15px}.am2-st li:before{content:counter(s);position:absolute;left:0;top:9px;width:38px;height:38px;border-radius:50%;background:#0F2B4F;color:#F2862E;font-family:Montserrat,Inter,sans-serif;font-weight:800;display:flex;align-items:center;justify-content:center}.am2-st b{color:#0F2B4F;display:block}'+
 '.am2-mo{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:12px;min-height:440px}.am2-mo div{border-radius:16px;background-size:cover;background-position:center;box-shadow:0 12px 28px rgba(15,43,79,.16)}.am2-mo div:nth-child(1){grid-row:span 2}'+
 '.am2-fx{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:44px}.am2-fx div{background:#0F2B4F;color:#fff;border-radius:16px;padding:20px 22px}.am2-fx b{display:block;font-family:Montserrat,Inter,sans-serif;font-size:22px;color:#F2862E}.am2-fx span{font-size:13px;color:#C9D6E3}'+
 '.am2-r{opacity:0;transform:translateY(18px);transition:opacity .6s ease,transform .6s ease}.am2-r.in{opacity:1;transform:none}'+
 '@media(max-width:980px){.am2-hero .am2-w{grid-template-columns:1fr;gap:30px}.am2-pg{grid-template-columns:1fr}.am2-wk{grid-template-columns:1fr;gap:28px}.am2-fx{grid-template-columns:repeat(2,1fr)}.am2-hero h1{font-size:38px}}'+
 '@media(max-width:620px){.am2-hero .am2-w{padding:120px 20px 60px}.am2-hero h1{font-size:32px}.am2 h2{font-size:26px}.am2-s{padding:56px 0}.am2-mo{min-height:320px}}'+
 '@media(prefers-reduced-motion:reduce){.am2-r{opacity:1;transform:none;transition:none}.am2 *{transition:none!important}}';
 var CSS_H='\
.amh{--n:#0F2B4F;--s:#3B5B78;--d:#0A1F3A;--o:#F2862E;--l:#F4F7FA;--b:#DCE4EC;font-family:Inter,Poppins,Arial,sans-serif;color:#1D2939;max-width:1180px;margin:0 auto;padding:56px 20px;box-sizing:border-box;line-height:1.55}\
.amh *{box-sizing:border-box}.amh h2{font-family:Montserrat,Inter,sans-serif;color:var(--n);font-size:32px;line-height:1.2;margin:0 0 10px;font-weight:700}\
.amh h3{font-family:Montserrat,Inter,sans-serif;color:var(--n);font-size:20px;margin:0 0 6px}.amh .k{color:var(--o);font-weight:700;letter-spacing:.14em;font-size:12px;text-transform:uppercase;margin-bottom:8px}\
.amh .lead{color:#475467;max-width:760px;margin:0 0 26px;font-size:16px}.amh-blk{margin-top:64px}\
.amh-facts{display:grid;grid-template-columns:repeat(5,1fr);gap:1px;background:var(--b);border:1px solid var(--b);border-radius:14px;overflow:hidden}\
.amh-facts div{background:#fff;padding:20px 16px;text-align:center}.amh-facts b{display:block;font-family:Montserrat,Inter,sans-serif;font-size:26px;color:var(--n)}.amh-facts span{font-size:12px;color:#667085;text-transform:uppercase;letter-spacing:.06em}\
.amh-apps{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}\
.amh-app{all:unset;cursor:pointer;display:block;background:#fff;border:1px solid var(--b);border-radius:14px;padding:18px;transition:.2s;box-sizing:border-box}\
.amh-app:hover,.amh-app.on{border-color:var(--o);box-shadow:0 8px 24px rgba(15,43,79,.10);transform:translateY(-2px)}\
.amh-app .ic{width:42px;height:42px;border-radius:10px;background:var(--l);color:var(--n);display:flex;align-items:center;justify-content:center;margin-bottom:12px}.amh-app.on .ic{background:var(--o);color:#fff}\
.amh-app b{display:block;color:var(--n);font-size:15px;margin-bottom:4px}.amh-app p{margin:0 0 10px;font-size:13px;color:#667085}.amh-app i{font-style:normal;font-size:12px;color:var(--s);font-weight:600}\
.amh-tabs{display:flex;gap:8px;margin:0 0 16px;flex-wrap:wrap}.amh-tab{all:unset;cursor:pointer;padding:10px 18px;border-radius:999px;border:1px solid var(--b);font-weight:600;font-size:14px;color:var(--n)}\
.amh-tab.on{background:var(--n);color:#fff;border-color:var(--n)}.amh-note{font-size:13px;color:#667085;margin:8px 0 0}\
.amh-filter{display:none;align-items:center;gap:10px;background:#FFF4EA;border:1px solid #F9D2AE;color:#7A3E06;padding:10px 14px;border-radius:10px;margin-bottom:14px;font-size:14px}.amh-filter.on{display:flex}.amh-filter button{all:unset;cursor:pointer;margin-left:auto;font-weight:700}\
.amh-tw{border:1px solid var(--b);border-radius:14px;overflow:hidden}.amh table{width:100%;border-collapse:collapse;font-size:14px;background:#fff}\
.amh th{background:var(--n);color:#fff;text-align:left;padding:12px 14px;font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.05em}\
.amh td{padding:12px 14px;border-top:1px solid #EEF2F6;vertical-align:middle}.amh tr.dim td{opacity:.32}.amh tr.hit,.amh tr.hit td{background:#FFF8F1}\
.amh td.g{font-weight:700;color:var(--n);white-space:nowrap}.amh td.ap{color:#475467;font-size:13px}\
.amh-v{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:8px;background:var(--l);color:var(--n);font-weight:600;font-size:13px;white-space:nowrap}.amh-v:hover{background:var(--o);color:#fff}\
.amh-two{display:grid;grid-template-columns:1fr 1fr;gap:20px}.amh-card{background:#fff;border:1px solid var(--b);border-radius:14px;padding:22px}\
.amh-kv{width:100%}.amh-kv td{padding:9px 0;border-top:1px solid #EEF2F6;font-size:14px}.amh-kv td:last-child{text-align:right;font-weight:600;color:var(--n)}\
.amh-docs{display:grid;grid-template-columns:1.4fr 1fr;gap:20px}.amh-doc{background:linear-gradient(135deg,#0F2B4F,#0A1F3A);color:#fff;border-radius:16px;padding:26px}\
.amh-doc h3{color:#fff}.amh-doc p{color:#C9D6E3;font-size:14px;margin:0 0 16px}.amh-doc .row{display:flex;flex-wrap:wrap;gap:8px}\
.amh-doc .amh-v{background:rgba(255,255,255,.1);color:#fff}.amh-doc .amh-v:hover{background:var(--o)}\
.amh-lock{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#F9C08C;margin-top:14px}\
.amh-pk{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.amh-pk div{background:var(--l);border-radius:12px;padding:16px}.amh-pk b{display:block;color:var(--n);margin-bottom:4px}.amh-pk span{font-size:13px;color:#475467}\
.amh-faq details{background:#fff;border:1px solid var(--b);border-radius:12px;margin-bottom:10px;padding:0 18px}\
.amh-faq summary{cursor:pointer;list-style:none;padding:16px 0;font-weight:600;color:var(--n);display:flex;justify-content:space-between;gap:12px}.amh-faq summary::-webkit-details-marker{display:none}\
.amh-faq summary:after{content:"+";color:var(--o);font-size:22px;line-height:1}.amh-faq details[open] summary:after{content:"−"}.amh-faq details p{margin:0 0 16px;color:#475467;font-size:14px}\
.amh-cta{display:grid;grid-template-columns:1fr 1fr;gap:16px}.amh-cta a{display:block;text-decoration:none;border-radius:14px;padding:22px;border:1px solid var(--b);background:#fff;color:var(--n)}\
.amh-cta a:first-child{background:var(--o);border-color:var(--o);color:#fff}.amh-cta b{display:block;font-size:17px;margin-bottom:4px}.amh-cta span{font-size:13px;opacity:.85}\
.amh-m{position:fixed;inset:0;z-index:2147483000;background:rgba(10,31,58,.78);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:28px 12px}.amh-m.on{display:flex}\
.amh-m .box{position:relative;width:100%;max-width:860px;background:#fff;border-radius:14px;box-shadow:0 30px 80px rgba(0,0,0,.35);overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\
.amh-m .bar{display:flex;align-items:center;gap:10px;background:#F4F7FA;padding:10px 14px;border-bottom:1px solid var(--b);font-size:13px;color:#475467;position:sticky;top:0;z-index:3}\
.amh-m .bar b{color:var(--n)}.amh-m .bar .x{all:unset;cursor:pointer;margin-left:auto;font-size:22px;line-height:1;color:var(--n);padding:0 6px}\
.amh-m .wm{position:absolute;inset:0;pointer-events:none;z-index:2;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27340%27 height=%27200%27%3E%3Ctext x=%2710%27 y=%27120%27 transform=%27rotate(-24 170 100)%27 font-family=%27Arial%27 font-size=%2716%27 fill=%27%230F2B4F%27 fill-opacity=%270.07%27%3ESOLO LECTURA · manaragrp.com%3C/text%3E%3C/svg%3E")}\
.amh-sh{position:relative;z-index:1;padding:0 0 18px}.amh-sh .hd{background:linear-gradient(135deg,#0F2B4F,#0A1F3A);color:#fff;padding:26px 30px}\
.amh-sh .hd small{display:block;letter-spacing:.3em;font-size:11px;color:#F9C08C}.amh-sh .hd h4{margin:6px 0 2px;font:700 30px Montserrat,Inter,sans-serif;color:#fff}\
.amh-sh .hd p{margin:0;color:#C9D6E3;font-size:14px}.amh-sh .meta{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:12px;color:#C9D6E3;margin-top:12px}\
.amh-sh .kp{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--b)}.amh-sh .kp div{background:#fff;padding:14px;text-align:center}\
.amh-sh .kp b{display:block;font:700 20px Montserrat,Inter,sans-serif;color:var(--n)}.amh-sh .kp span{font-size:11px;color:#667085;text-transform:uppercase;letter-spacing:.06em}\
.amh-sh .sc{padding:16px 30px 0}.amh-sh .sc h5{margin:0 0 8px;font:700 13px Inter,sans-serif;color:var(--o);letter-spacing:.12em;text-transform:uppercase}\
.amh-sh .sc p{margin:0;font-size:14px;color:#344054}.amh-sh .chips span{display:inline-block;background:var(--l);color:var(--n);border-radius:999px;padding:5px 12px;font-size:13px;margin:0 6px 6px 0}\
.amh-sh .cols{display:grid;grid-template-columns:1fr 1fr;gap:24px}.amh-sh .ft{margin:18px 30px 0;padding-top:12px;border-top:1px solid var(--b);font-size:12px;color:#667085}\
.amh-sh .act{display:flex;flex-wrap:wrap;gap:10px;padding:16px 30px 0}.amh-sh .act a{text-decoration:none;background:var(--o);color:#fff;border-radius:8px;padding:10px 16px;font-weight:600;font-size:14px}\
.amh-sh .act a.alt{background:var(--l);color:var(--n)}\
.amh-img{width:100%;aspect-ratio:1075/1521;background-size:100% auto;background-repeat:no-repeat;background-color:#fff;-webkit-user-drag:none}\
.amh-sh .kv2 td{vertical-align:top}.amh-sh .kv2 td:first-child{width:34%;color:#475467;padding-right:14px}.amh-sh .kv2 td:last-child{text-align:left;font-weight:500;color:#1D2939}\
.amh-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}\
@media print{.amh-m{display:none!important}}\
@media (max-width:900px){.amh-apps{grid-template-columns:repeat(2,1fr)}.amh-facts{grid-template-columns:repeat(2,1fr)}.amh-facts div:last-child{grid-column:span 2}.amh-two,.amh-docs,.amh-cta{grid-template-columns:1fr}.amh-pk{grid-template-columns:1fr}}\
@media (max-width:720px){.amh{padding:36px 16px}.amh h2{font-size:25px}.amh-apps{gap:10px}.amh-app{padding:14px}.amh-app p{display:none}\
.amh-tw table,.amh-tw thead,.amh-tw tbody,.amh-tw tr,.amh-tw td{display:block;width:100%}.amh-tw thead{display:none}.amh-tw tr{border-top:1px solid #EEF2F6;padding:10px 14px;display:grid;grid-template-columns:1fr 1fr;gap:4px 12px}\
.amh-tw td{border:0;padding:2px 0;font-size:13px}.amh-tw td:before{content:attr(data-l);display:block;font-size:10px;text-transform:uppercase;letter-spacing:.06em;color:#98A2B3}\
.amh-tw tr.hit td{background:transparent}.amh-tw td.g{grid-column:1/-1;font-size:16px}.amh-tw td.g:before{display:none}.amh-tw td.ap{grid-column:1/-1}.amh-tw td.v{grid-column:1/-1}.amh-tw td.v:before{display:none}\
.amh-sh .hd,.amh-sh .sc{padding-left:18px;padding-right:18px}.amh-sh .kp{grid-template-columns:repeat(2,1fr)}.amh-sh .cols{grid-template-columns:1fr}.amh-sh .ft{margin:18px}.amh-sh .act{padding:16px 18px 0}}';
 var CSS_T='\
.amt{--n:#0F2B4F;--s:#3B5B78;--o:#F2862E;--l:#F4F7FA;--b:#DCE4EC;font-family:Inter,Poppins,Arial,sans-serif;color:#1D2939;max-width:1180px;margin:0 auto;padding:56px 20px;box-sizing:border-box;line-height:1.55}\
.amt *{box-sizing:border-box}.amt h2{font-family:Montserrat,Inter,sans-serif;color:var(--n);font-size:32px;line-height:1.2;margin:0 0 10px;font-weight:700}\
.amt h3{font-family:Montserrat,Inter,sans-serif;color:var(--n);font-size:20px;margin:0 0 6px}.amt .k{color:var(--o);font-weight:700;letter-spacing:.14em;font-size:12px;text-transform:uppercase;margin-bottom:8px}\
.amt .lead{color:#475467;max-width:780px;margin:0 0 26px;font-size:16px}.amt-blk{margin-top:48px}\
.amt-facts{display:grid;grid-template-columns:repeat(5,1fr);gap:1px;background:var(--b);border:1px solid var(--b);border-radius:14px;overflow:hidden}\
.amt-facts div{background:#fff;padding:20px 12px;text-align:center}.amt-facts b{display:block;font-family:Montserrat,Inter,sans-serif;font-size:22px;white-space:nowrap;color:var(--n)}.amt-facts span{font-size:12px;color:#667085;text-transform:uppercase;letter-spacing:.06em}\
.amt-tw{border:1px solid var(--b);border-radius:14px;overflow:hidden}.amt table{width:100%;border-collapse:collapse;font-size:14px;background:#fff}\
.amt th{background:var(--n);color:#fff;text-align:left;padding:12px 14px;font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.05em}\
.amt th small{display:block;text-transform:none;letter-spacing:0;font-weight:500;opacity:.8}.amt td{padding:12px 14px;border-top:1px solid #EEF2F6;vertical-align:middle}.amt td.g{font-weight:700;color:var(--n);white-space:nowrap}\
.amt td.bar i{display:block;height:6px;border-radius:3px;background:var(--o);margin-top:6px;opacity:.85}\
.amt-v{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:8px;background:var(--l);color:var(--n);font-weight:600;font-size:13px;white-space:nowrap}.amt-v:hover,.amt-v:focus-visible{background:var(--o);color:#fff}\
.amt-note{font-size:13px;color:#667085;margin:10px 0 0}\
.amt-two{display:grid;grid-template-columns:1fr 1fr;gap:20px}.amt-card{background:#fff;border:1px solid var(--b);border-radius:14px;padding:22px}\
.amt-kv{width:100%}.amt-kv td{padding:9px 0;border-top:1px solid #EEF2F6;font-size:14px}.amt-kv td:last-child{text-align:right;font-weight:600;color:var(--n)}\
.amt-chips span{display:inline-block;background:var(--l);color:var(--n);border-radius:999px;padding:6px 14px;font-size:13px;margin:0 6px 8px 0}\
.amt-docs{display:grid;grid-template-columns:1.4fr 1fr;gap:20px}.amt-doc{background:linear-gradient(135deg,#0F2B4F,#0A1F3A);color:#fff;border-radius:16px;padding:26px}\
.amt-doc h3{color:#fff}.amt-doc p{color:#C9D6E3;font-size:14px;margin:0 0 16px}.amt-doc .row{display:flex;flex-wrap:wrap;gap:8px}\
.amt-doc .amt-v{background:rgba(255,255,255,.1);color:#fff}.amt-doc .amt-v:hover,.amt-doc .amt-v:focus-visible{background:var(--o)}\
.amt-lock{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#F9C08C;margin-top:14px}\
.amt-cta{display:block;text-decoration:none;border-radius:16px;padding:26px;background:var(--o);color:#fff}.amt-cta b{display:block;font-size:18px;margin-bottom:6px}.amt-cta span{font-size:14px;opacity:.92}\
.amt-m{position:fixed;inset:0;z-index:2147483000;background:rgba(10,31,58,.78);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:28px 12px}.amt-m.on{display:flex}\
.amt-m .box{position:relative;width:100%;max-width:860px;background:#fff;border-radius:14px;box-shadow:0 30px 80px rgba(0,0,0,.35);overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;font-family:Inter,Poppins,Arial,sans-serif}\
.amt-m .bar{display:flex;align-items:center;gap:10px;background:#F4F7FA;padding:10px 14px;border-bottom:1px solid #DCE4EC;font-size:13px;color:#475467;position:sticky;top:0;z-index:3}\
.amt-m .bar b{color:#0F2B4F}.amt-m .bar .x{all:unset;cursor:pointer;margin-left:auto;font-size:22px;line-height:1;color:#0F2B4F;padding:0 6px}\
.amt-m .wm{position:absolute;inset:0;pointer-events:none;z-index:2;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27340%27 height=%27200%27%3E%3Ctext x=%2710%27 y=%27120%27 transform=%27rotate(-24 170 100)%27 font-family=%27Arial%27 font-size=%2716%27 fill=%27%230F2B4F%27 fill-opacity=%270.07%27%3EVIEW ONLY · manaragrp.com%3C/text%3E%3C/svg%3E")}\
.amt-m .pg{position:relative;z-index:1}.amt-m .im{width:100%;aspect-ratio:1075/1521;background-size:100% auto;background-repeat:no-repeat;background-color:#F4F7FA;-webkit-user-drag:none;display:flex;align-items:center;justify-content:center;text-align:center;color:#667085;font-size:14px;padding:20px}\
.amt-m .im.ok{color:transparent}.amt-m .im button{all:unset;cursor:pointer;margin-top:10px;background:#F2862E;color:#fff;border-radius:8px;padding:9px 16px;font-weight:600}\
.amt-m .act{display:flex;flex-wrap:wrap;gap:10px;padding:16px 24px 0}.amt-m .act a{text-decoration:none;background:#F2862E;color:#fff;border-radius:8px;padding:10px 16px;font-weight:600;font-size:14px}.amt-m .act a.alt{background:#F4F7FA;color:#0F2B4F}\
.amt-m .ft{margin:16px 24px 18px;padding-top:12px;border-top:1px solid #DCE4EC;font-size:12px;color:#667085}\
.amt-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}\
@media print{.amt-m{display:none!important}}\
@media (max-width:900px){.amt-facts{grid-template-columns:repeat(2,1fr)}.amt-facts div:last-child{grid-column:span 2}.amt-two,.amt-docs{grid-template-columns:1fr}}\
@media (max-width:720px){.amt{padding:36px 16px}.amt h2{font-size:25px}\
.amt-tw table,.amt-tw thead,.amt-tw tbody,.amt-tw tr,.amt-tw td{display:block;width:100%}.amt-tw thead{display:none}.amt-tw tr{border-top:1px solid #EEF2F6;padding:10px 14px;display:grid;grid-template-columns:1fr 1fr;gap:4px 12px}\
.amt-tw td{border:0;padding:2px 0;font-size:13px}.amt-tw td:before{content:attr(data-l);display:block;font-size:11px;color:#98A2B3}\
.amt-tw td.g{grid-column:1/-1;font-size:16px}.amt-tw td.g:before,.amt-tw td.v:before{display:none}.amt-tw td.v{grid-column:1/-1}.amt-m .act{padding:14px 16px 0}.amt-m .ft{margin:14px 16px 16px}}';
 var CSS_A='\
.amu-top{display:flex;flex-wrap:wrap;gap:12px 18px;align-items:center;justify-content:space-between;margin:0 0 20px}.amu-seg{display:flex;gap:6px;background:#F4F7FA;border:1px solid #DCE4EC;border-radius:999px;padding:4px}\
.amu-seg button{all:unset;cursor:pointer;padding:8px 16px;border-radius:999px;font-weight:600;font-size:13px;color:#0F2B4F}.amu-seg button.on{background:#0F2B4F;color:#fff}.amu-seg button:focus-visible{outline:2px solid #F2862E}\
.amu-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.amu-c{background:#fff;border:1px solid #DCE4EC;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;transition:.25s}.amu-c:hover{border-color:#F2862E;box-shadow:0 12px 30px rgba(15,43,79,.14);transform:translateY(-3px)}\
.amu-c.off{display:none}.amu-c.on{border-color:#F2862E;box-shadow:0 0 0 2px #F2862E}.amu-im{height:128px;overflow:hidden}.amu-im svg{display:block;width:100%;height:100%}\
.amu-in{padding:14px 16px 16px;display:flex;flex-direction:column;flex:1}.amu-in b{display:block;font-family:Montserrat,Inter,sans-serif;color:#0F2B4F;font-size:15px;line-height:1.3;margin-bottom:6px}.amu-in p{margin:0 0 12px;font-size:13px;color:#667085;line-height:1.5;flex:1}\
.amu-p{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;border-radius:9px;padding:7px 10px;margin-top:6px;font-size:12px;font-weight:600;line-height:1.35}.amu-p:focus-visible{outline:2px solid #0F2B4F}\
.amu-p.ca{background:#EEF3F9;color:#0F2B4F}.amu-p.ca:hover{background:#0F2B4F;color:#fff}.amu-p.tl{background:#FFF1E4;color:#8A4308}.amu-p.tl:hover{background:#F2862E;color:#fff}\
.amu-tcbar{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between;margin-top:56px;margin-bottom:24px}.amu-tcbar h3{margin:0!important}\
.amu-pane .amt{padding:0;max-width:none}\
#amu-tabs,.amu-pane,#caco3-grades,#talc-technical-center,#caco3-documents,#amu-apps{scroll-margin-top:84px}\
body[data-amu="ca"] [data-amp="tl"],body[data-amu="tl"] [data-amp="ca"]{display:none!important}\
.am2-gl .g{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:10px 14px!important}.am2-gl .g h5{grid-column:1/-1;margin:8px 0 0;font:700 12px Inter,Poppins,sans-serif;letter-spacing:.16em;text-transform:uppercase}.am2-gl .g h5:first-child{margin-top:0}.am2-gl .g h5.ca{color:#7DB8F0}.am2-gl .g h5.tl{color:#F2862E}.am2-gl .g b{font-size:23px!important;line-height:1.15}.am2-gl .g span{font-size:12px!important}.am2-gl .g .ft{grid-column:1/-1;margin:6px 0 0;font-size:12px;opacity:.75}@media(max-width:520px){.am2-gl .g{gap:8px 8px!important}.am2-gl .g b{font-size:16px!important;white-space:nowrap}.am2-gl .g span{font-size:11px!important}}\
.amu-ord .amu-st{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.amu-ord .amt-card{position:relative}.amu-ord .amt-card span{display:inline-flex;width:28px;height:28px;border-radius:50%;background:#F2862E;color:#fff;font-weight:700;align-items:center;justify-content:center;margin-bottom:10px;font-size:14px}.amu-ord .amt-card b{display:block;color:#0F2B4F;margin-bottom:4px}.amu-ord .amt-card p{margin:0;font-size:13px;color:#667085}@media(max-width:900px){.amu-ord .amu-st{grid-template-columns:repeat(2,1fr)}}@media(max-width:520px){.amu-ord .amu-st{grid-template-columns:1fr}}\
@keyframes amupulse{0%,100%{box-shadow:0 0 0 0 rgba(242,134,46,0)}40%{box-shadow:0 0 0 6px rgba(242,134,46,.45)}}.amu-pulse{animation:amupulse 1.6s ease 1}\
@media (max-width:1000px){.amu-grid{grid-template-columns:repeat(3,1fr)}}@media (max-width:760px){.amu-grid{grid-template-columns:repeat(2,1fr);gap:12px}}\
@media (max-width:520px){.amu-grid{grid-template-columns:1fr;gap:10px}.amu-c{flex-direction:row}.amu-im{width:104px;height:auto;min-height:100%;flex:none}.amu-in{padding:12px}.amu-in p{font-size:12.5px}.amu-seg button{padding:8px 12px}}';
 var EXTRA='.amh{padding:40px 20px 24px}.amh-v{white-space:nowrap}.am-fs{display:flex;gap:14px;align-items:center;flex-basis:100%}.am-fs a{color:#0F2B4F}.am-fs a:hover{color:#F2862E}';
 /* traduccion de aplicaciones tipicas (las claves en ingles se usan para cruzar datos) */
 var TR={'Plastics':'Kunststoffe','Paints':'Farben','Coatings':'Beschichtungen','Adhesives':'Klebstoffe','Paper':'Papier','Industrial Applications':'Industrielle Anwendungen','Rubber':'Gummi','Waterproofing Membranes':'Abdichtungsbahnen','Construction Chemicals':'Bauchemie','Wall Putties':'Wandspachtel','Glaze':'Keramikglasuren','Paints & Adhesives':'Farben und Klebstoffe','Environmental Protection':'Umweltschutz','Plastic Films':'Kunststofffolien','Plastic Sheets':'Kunststoffplatten','PVC Profiles':'PVC-Profile','Cables':'Kabel','Masterbatch':'Masterbatch','Plastic Molding':'Kunststoff-Formteile','PVC Pipes':'PVC-Rohre','Injection Molding':'Spritzguss'};
 function tr(a){return a.map(function(x){return TR[x]||x;}).join(', ');}
 var APPS=[
  ['film','Kunststofffolien und -platten','Mit Stearinsäure beschichtete Feinsorten verteilen sich gleichmäßig in PE und PP und halten Folien- und Plattenoberflächen glatt.',['Plastic Films','Plastic Sheets'],0,'#0F2B4F','#2F5E8C'],
  ['mb','Füllstoff-Masterbatch','Feine, hydrophobe Sorten für CaCO₃-Füllstoff-Masterbatch und Compounds.',['Masterbatch'],0,'#0F2B4F','#3B5B78'],
  ['pvc','PVC-Rohre und -Profile','Beschichtete Sorten geben Hart-PVC Steifigkeit, Oberflächengüte und Maßhaltigkeit.',['PVC Pipes','PVC Profiles'],0,'#14396B','#0A1F3A'],
  ['cable','Kabel und Leitungen','Feines beschichtetes CaCO₃ für Isolier- und Mantelmischungen aus PVC. Talkum ist ebenfalls für Kabel aufgeführt.',['Cables'],1,'#0A1F3A','#1F4E79'],
  ['plast','Spritzguss, Formteile und Compounds','Beschichtetes und feines unbeschichtetes CaCO₃ als funktioneller Füllstoff in Formteilen und Kunststoff-Compounds. Talkum ist für Kunststoffe aufgeführt.',['Injection Molding','Plastic Molding','Plastics'],1,'#1B3A5C','#0F2B4F'],
  ['paint','Farben und Beschichtungen','Unbeschichtetes GCC als Extender für Weißgrad, Unterstützung der Deckkraft und Kostenkontrolle. Talkum ist für Farben und Beschichtungen aufgeführt.',['Paints','Coatings','Paints & Adhesives'],1,'#2F5E8C','#0F2B4F'],
  ['adh','Klebstoffe, Dichtstoffe und Bau','Rheologiesteuerung in Kleb- und Dichtstoffen sowie für Wandspachtel, Fliesenkleber, Putze und Trockenmischungen.',['Adhesives','Paints & Adhesives','Construction Chemicals','Wall Putties'],0,'#3B5B78','#0F2B4F'],
  ['memb','Abdichtungsbahnen','Mineralischer Füllstoff für Abdichtungsbahnen und Dachbahnmischungen.',['Waterproofing Membranes'],0,'#0F2B4F','#1F6F78'],
  ['paper','Papier','Mineralischer Füllstoff mit hohem Weißgrad für die Papierfüllung. Talkum ist für Papier aufgeführt.',['Paper'],1,'#1F4E79','#0F2B4F'],
  ['rubber','Gummi','Füllstoff für technische Gummiartikel und deren Mischungen.',['Rubber'],0,'#0A1F3A','#2B3F55'],
  ['cer','Keramik','Natürliches Talkum ist für Keramik aufgeführt, in sieben Sorten von 3 bis 11 µm. Einige unbeschichtete CaCO₃-Sorten sind für Glasuren aufgeführt.',['Glaze'],1,'#5B3A1E','#B5651D'],
  ['fert','Düngemittel','Natürliches Talkum, für Düngemittelanwendungen aufgeführt. Welche Sorte sich eignet, klären Sie bitte mit unserem technischen Support.',[],1,'#0F4C4F','#1F6F78']
 ];
   function R(i){var x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);}
  var O='#F2862E', W='#fff', S='#9DB4C9';
  function pel(n,fn){var o='';for(var i=0;i<n;i++)o+=fn(i);return o;}
  var ART={
    film:function(){return '<path d="M70 118C112 56 160 150 205 92S270 70 330 58V102C280 108 250 132 205 142S112 172 70 150Z" fill="#fff" fill-opacity=".88"/><path d="M96 112C130 76 165 128 205 100S275 84 330 74" fill="none" stroke="#9DB4C9" stroke-width="2" stroke-opacity=".7"/><path d="M96 130C130 98 165 148 205 120S275 104 330 92" fill="none" stroke="#9DB4C9" stroke-width="1.5" stroke-opacity=".5"/><circle cx="66" cy="134" r="38" fill="#fff"/><circle cx="66" cy="134" r="28" fill="none" stroke="#9DB4C9" stroke-width="2"/><circle cx="66" cy="134" r="19" fill="none" stroke="#9DB4C9" stroke-width="2"/><circle cx="66" cy="134" r="9" fill="'+O+'"/>';},
    mb:function(){return pel(80,function(i){var x=50+R(i)*220,top=165-86*Math.exp(-Math.pow((x-160)/80,2)),y=top+R(i+99)*(165-top);return '<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="7" ry="4.6" transform="rotate('+Math.round(R(i+7)*180)+' '+x.toFixed(1)+' '+y.toFixed(1)+')" fill="'+[W,O,S][i%3]+'"/>';})+pel(7,function(i){return '<ellipse cx="'+(80+i*30)+'" cy="'+(24+R(i+40)*20)+'" rx="6" ry="4" fill="'+[W,O][i%2]+'" fill-opacity=".8"/>';});},
    pvc:function(){var c=function(x,y,h){return '<circle cx="'+x+'" cy="'+y+'" r="24" fill="'+(h?O:'#E9EEF4')+'"/><circle cx="'+x+'" cy="'+y+'" r="15" fill="#0A1F3A" fill-opacity=".85"/><path d="M'+(x-17)+' '+(y-8)+'A19 19 0 0 1 '+(x-4)+' '+(y-19)+'" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none"/>';},o='';[82,134,186,238].forEach(function(x){o+=c(x,40)+c(x,140);});[108,160,212,264].forEach(function(x){o+=c(x,90,x===160);});return o;},
    cable:function(){var p=function(y,w,c,i){return '<path d="M-10 '+(y)+'C60 '+(y-40)+' 110 '+(y+50)+' 180 '+(y+10)+'S280 '+(y-30)+' 340 '+(y+20)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/><path d="M-10 '+y+'C60 '+(y-40)+' 110 '+(y+50)+' 180 '+(y+10)+'S280 '+(y-30)+' 340 '+(y+20)+'" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="'+(w-9)+'" stroke-linecap="round" transform="translate(0,-2)"/>';};return p(50,15,O)+p(85,15,S)+p(120,15,W)+'<circle cx="262" cy="128" r="32" fill="#fff"/><circle cx="262" cy="128" r="26" fill="#0A1F3A" fill-opacity=".8"/>'+pel(7,function(i){var a=i/7*6.283;return '<circle cx="'+(262+Math.cos(a)*14).toFixed(1)+'" cy="'+(128+Math.sin(a)*14).toFixed(1)+'" r="5.5" fill="#F2A65A"/>';})+'<circle cx="262" cy="128" r="6" fill="#F2A65A"/>';},
    plast:function(){var g='',n=10;for(var i=0;i<n*2;i++){var a=i/(n*2)*6.283,r=(i%2?40:51);var a2=(i+.5)/(n*2)*6.283;g+=(i?'L':'M')+(110+Math.cos(a)*r).toFixed(1)+' '+(88+Math.sin(a)*r).toFixed(1);}return '<path d="'+g+'Z" fill="#fff"/><circle cx="110" cy="88" r="16" fill="#0F2B4F"/><circle cx="110" cy="88" r="28" fill="none" stroke="#9DB4C9" stroke-width="3"/><circle cx="228" cy="104" r="40" fill="'+O+'"/><circle cx="228" cy="104" r="31" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>'+pel(12,function(i){var a=i/12*6.283;return '<rect x="'+(228+Math.cos(a)*35-1.5).toFixed(1)+'" y="'+(104+Math.sin(a)*35-4).toFixed(1)+'" width="3" height="8" rx="1" fill="#fff" fill-opacity=".8" transform="rotate('+Math.round(a*57.3+90)+' '+(228+Math.cos(a)*35).toFixed(1)+' '+(104+Math.sin(a)*35).toFixed(1)+')"/>';})+'<rect x="196" y="38" width="64" height="12" rx="6" fill="#fff" fill-opacity=".85"/>';},
    paint:function(){return '<rect x="24" y="112" width="214" height="38" rx="19" fill="#fff" transform="rotate(-6 130 130)"/><rect x="24" y="112" width="120" height="38" rx="19" fill="'+O+'" transform="rotate(-6 130 130)" fill-opacity=".9"/><rect x="132" y="30" width="116" height="34" rx="9" fill="'+O+'"/><rect x="132" y="30" width="116" height="10" rx="5" fill="#fff" fill-opacity=".3"/><path d="M190 64v20h-34v26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="146" y="106" width="18" height="30" rx="4" fill="#fff"/>'+pel(3,function(i){return '<rect x="'+(262+i*14)+'" y="'+(46+i*6)+'" width="36" height="86" rx="5" fill="'+[W,S,O][i]+'" transform="rotate('+(-8+i*7)+' '+(280+i*14)+' 90)"/>';});},
    adh:function(){var o='';for(var r=0;r<2;r++)for(var c=0;c<4;c++)if(!(r==1&&c==3))o+='<rect x="'+(24+c*72)+'" y="'+(24+r*70)+'" width="66" height="64" rx="5" fill="'+((r+c)%2?'#E9EEF4':W)+'" fill-opacity=".92"/>';return o+pel(7,function(i){return '<rect x="'+(244+(i%2)*0)+'" y="'+(98+i*9)+'" width="52" height="3" rx="1.5" fill="'+O+'"/>';})+'<path d="M200 150L262 120L276 134Z" fill="#9DB4C9"/><rect x="262" y="40" width="9" height="82" rx="4" fill="#fff" transform="rotate(34 266 80)"/>';},
    memb:function(){return '<g transform="skewX(-28) translate(70,0)"><rect x="40" y="84" width="200" height="14" rx="3" fill="#fff"/><rect x="40" y="100" width="200" height="14" rx="3" fill="#9DB4C9"/><rect x="40" y="116" width="200" height="14" rx="3" fill="#0A1F3A" fill-opacity=".8"/><rect x="40" y="132" width="200" height="10" rx="3" fill="'+O+'"/></g>'+pel(4,function(i){var x=80+i*58;return '<path d="M'+x+' '+(18+(i%2)*10)+'c8 12 11 18 0 24c-11-6-8-12 0-24z" fill="#fff" fill-opacity=".9"/>';})+'<path d="M40 74Q160 28 280 74" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 5"/>';},
    paper:function(){var o='';for(var i=0;i<4;i++)o+='<rect x="'+(96+i*9)+'" y="'+(30+i*7)+'" width="128" height="104" rx="5" fill="#fff" fill-opacity="'+(.45+i*.15)+'"/>';return o+'<rect x="123" y="50" width="48" height="8" rx="3" fill="'+O+'"/>'+pel(4,function(i){return '<rect x="123" y="'+(70+i*13)+'" width="'+(96-i*10)+'" height="4" rx="2" fill="#9DB4C9"/>';})+'<path d="M232 128l-26 0 26-26z" fill="#9DB4C9"/><circle cx="54" cy="128" r="22" fill="#fff"/><circle cx="54" cy="128" r="9" fill="'+O+'"/>';},
    rubber:function(){return '<circle cx="124" cy="88" r="66" fill="#141C28"/>'+pel(26,function(i){var a=i/26*6.283,x=124+Math.cos(a)*66,y=88+Math.sin(a)*66;return '<rect x="'+(x-4).toFixed(1)+'" y="'+(y-6).toFixed(1)+'" width="8" height="12" rx="2" fill="#2B3F55" transform="rotate('+Math.round(a*57.3+90)+' '+x.toFixed(1)+' '+y.toFixed(1)+')"/>';})+'<circle cx="124" cy="88" r="42" fill="#9DB4C9"/><circle cx="124" cy="88" r="34" fill="#fff" fill-opacity=".85"/>'+pel(5,function(i){var a=i/5*6.283;return '<line x1="124" y1="88" x2="'+(124+Math.cos(a)*34).toFixed(1)+'" y2="'+(88+Math.sin(a)*34).toFixed(1)+'" stroke="#9DB4C9" stroke-width="5"/>';})+'<circle cx="124" cy="88" r="11" fill="'+O+'"/><circle cx="252" cy="104" r="30" fill="none" stroke="'+O+'" stroke-width="12"/><circle cx="252" cy="104" r="30" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3" transform="translate(-3,-3)"/>';},
    cer:function(){var o='';[['#F6E9D4',0,0],[S,52,0],[O,0,52],['#fff',52,52]].forEach(function(t){o+='<rect x="'+(196+t[1])+'" y="'+(34+t[2])+'" width="48" height="48" rx="3" fill="'+t[0]+'"/>';});return '<path d="M104 24h34c0 18-8 22 8 46c22 30 8 78-25 78s-47-48-25-78c16-24 8-28 8-46z" fill="#F6E9D4"/><path d="M96 74q25 12 50 0M92 98q29 14 58 0M96 122q25 12 50 0" fill="none" stroke="'+O+'" stroke-width="4" stroke-linecap="round"/><path d="M114 40c-2 20-14 40-14 70" stroke="#fff" stroke-opacity=".6" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="121" cy="22" rx="20" ry="5" fill="#fff" fill-opacity=".85"/>';},
    fert:function(){return '<path d="M160 148V84" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M160 98C132 96 118 78 118 56c26 0 44 14 42 42z" fill="#7ED3B2"/><path d="M160 84C184 84 200 68 202 44c-26 2-44 16-42 40z" fill="#B7EBD3"/>'+pel(46,function(i){var x=50+R(i+3)*220,top=170-30*Math.exp(-Math.pow((x-160)/90,2)),y=top+R(i+55)*(168-top);return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(4+R(i)*3).toFixed(1)+'" fill="'+[W,O,S][i%3]+'"/>';});}
  };
  function art(a){var k=a[0];return '<svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="amu-'+k+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+a[5]+'"/><stop offset="1" stop-color="'+a[6]+'"/></linearGradient></defs><rect width="320" height="170" fill="url(#amu-'+k+')"/><circle cx="292" cy="-6" r="78" fill="#fff" fill-opacity=".06"/><circle cx="20" cy="180" r="60" fill="#fff" fill-opacity=".05"/>'+ART[k]()+'</svg>';}
 var TG=[['AM-TL12','3 ± 0.3','12 ± 1','0.29','0.80','56','8',12],['AM-TL15','3.8 ± 0.2','15 ± 1','0.31','0.83','51','9',15],['AM-TL20','4.2 ± 0.2','20 ± 1','0.35','0.88','43','9',20],['AM-TL24','4.8 ± 0.2','24 ± 1','0.39','0.92','40','9',24],['AM-TL30','5.8 ± 0.2','30 ± 1','0.42','0.95','38','9',30],['AM-TL40','8.4 ± 0.2','40 ± 2','0.54','1.05','33','9',40],['AM-TL50','11 ± 0.5','50 ± 2','-','-','29','9',50]];
 var I_DOC='M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',I_EYE='M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 .01 0z',I_LOCK='M6 11h12v10H6zM9 11V8a3 3 0 0 1 6 0v3';
 function ico(p,s){return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+p+'"/></svg>';}
 function kv(o,cl){return '<table class="amh-kv'+(cl?' '+cl:'')+'">'+o.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>';}).join('')+'</table>';}
 function chips(a){return '<div class="am2-ch">'+a.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div>';}
 function range(codes){var g={};codes.forEach(function(c){var p=c.slice(3,5);(g[p]=g[p]||[]).push(c);});return Object.keys(g).map(function(p){var a=g[p];return a[0]+(a.length>1?'–'+a[a.length-1].slice(3):'');}).join(' + ');}
 function gradesFor(kw){return D.grades.filter(function(g){return g.apps.some(function(p){return kw.indexOf(p)>=0;});}).map(function(g){return g.code;});}

 /* ---------- bloques ---------- */
 function topHTML(){
  var h='<section class="am2-hero"><div class="am2-w"><div class="am2-r"><div class="k">AL MANARA MINING &middot; CALCIUMCARBONAT UND TALKUM</div><h1>Calciumcarbonat und Talkum, <span>passend zu Ihrem Verfahren.</span></h1><p class="s">Vierzehn Calciumcarbonat-Sorten und sieben Sorten natürliches Talkum aus Ägypten, mit technischem Datenblatt (TDS) für jede Sorte und Sicherheitsdatenblatt (SDS) für das Calciumcarbonat.</p><a class="am2-b o" href="#caco3-technical-hub" data-go="hub">Technikzentrum öffnen</a><a class="am2-b g" href="'+WA+'" target="_blank" rel="noopener">Angebot anfragen</a></div>';
  function st(b,l){return '<div><b>'+b+'</b><span>'+l+'</span></div>';}
  h+='<div class="am2-gl am2-r"><div class="t">AUF EINEN BLICK</div><div class="g"><h5 class="ca">Calciumcarbonat</h5>'+st('14','Sorten · AM-UC, AM-CN')+st('8 - 45 '+MU+'m','Topcut D98')+st('&ge; 99,0 %','CaCO&#8323;-Reinheit')+'<h5 class="tl">Talkumpulver</h5>'+st('7','Sorten · AM-TL')+st('12 - 50 '+MU+'m','Topcut D97')+st('3 - 11 '+MU+'m','Medianwert D50')+'<p class="ft">TDS für jede Sorte · SDS für Calciumcarbonat · HS 2836.50 / 2526.20 · Ursprung: Ägypten</p></div></div></div></section>';
  h+='<section class="am2-s"><div class="am2-w"><div class="k">PRODUKTLINIEN</div><h2>Drei Linien, ein technischer Standard</h2><p class="lead">Wählen Sie nach Anwendung: unbeschichtete Sorten für Farben, Beschichtungen und Bauchemie, beschichtete Sorten für Kunststoffe und Polymere, Talkum für Anwendungen mit hohem Weißgrad.</p><div class="am2-pg">';
  h+='<div class="am2-c am2-r"><div class="im" style="background-image:url('+B+IMG.ucs+')"><span class="bd">AM-UC</span></div><div class="in"><h3>Unbeschichtetes Calciumcarbonat</h3><p>Sieben unbeschichtete Sorten, AM-UC08 bis AM-UC45 (Topcut 8 - 45 '+MU+'m), für Farben, Beschichtungen, Klebstoffe, Papier, Wandspachtel, Bauchemie und Abdichtungsbahnen.</p>'+chips(['Farben','Beschichtungen','Klebstoffe','Papier','Spachtelmassen','Bahnen'])+'<a class="am2-b n" href="#caco3-grades" data-go="UC">Unbeschichtete Sorten ansehen</a></div></div>';
  h+='<div class="am2-c am2-r"><div class="im" style="background-image:url('+B+IMG.cn+')"><span class="bd">AM-CN</span></div><div class="in"><h3>Beschichtetes Calciumcarbonat</h3><p>Sieben mit Stearinsäure beschichtete Sorten, AM-CN08 bis AM-CN45, für Kunststofffolien und -platten, Masterbatch, PVC-Rohre und -Profile, Kabel und Spritzguss. Die Beschichtung verbessert die Dispergierung und die Verträglichkeit mit Polymeren.</p>'+chips(['Folien','Masterbatch','PVC','Kabel','Spritzguss'])+'<a class="am2-b n" href="#caco3-grades" data-go="CN">Beschichtete Sorten ansehen</a></div></div>';
  h+='<div class="am2-c am2-r"><div class="im" style="background-image:url('+B+IMG.tc+')"><span class="bd">TALKUM</span></div><div class="in"><h3>Talkumpulver</h3><p>Natürliches Talkum in sieben Sorten, mit D50 von 3 bis 11 '+MU+'m und Topcut D97 von 12 bis 50 '+MU+'m: eisenarm, mit gleichbleibendem Weißgrad und weicher Plättchenstruktur. Technisches Datenblatt für jede Sorte verfügbar.</p>'+chips(['Farben','Kunststoffe','Papier','Kabel','Keramik'])+'<a class="am2-b n" href="#talc-technical-center" data-go="TL">Talkum-Datenblätter ansehen</a></div></div>';
  return h+'</div></div></section>';
 }
 function appsHTML(){
  var n=APPS.filter(function(a){return a[3].length;}).length, nt=APPS.filter(function(a){return a[4];}).length;
  return '<div class="amh-blk" id="amu-apps"><div class="k">Anwendungen</div><h3>Wo unser Calciumcarbonat und Talkum eingesetzt werden</h3><p class="lead">Wählen Sie eine Anwendung, um die passenden Sorten zu sehen. Die Calciumcarbonat-Sorten werden in den Tabellen unten hervorgehoben; die Talkum-Datenblätter decken alle sieben Sorten ab.</p>'+
   '<div class="amu-top"><div class="amu-seg" role="group" aria-label="Nach Produkt filtern"><button type="button" class="on" data-f="all">Alle · '+APPS.length+'</button><button type="button" data-f="ca">Calciumcarbonat · '+n+'</button><button type="button" data-f="tl">Talkum · '+nt+'</button></div></div>'+
   '<div class="amu-grid">'+APPS.map(function(a){var codes=gradesFor(a[3]);
     var ca=codes.length?'<button class="amu-p ca" type="button" data-m="ca" data-k="'+a[0]+'">CaCO₃ · '+codes.length+' Sorte'+(codes.length>1?'n':'')+' · '+range(codes)+' →</button>':'';
     var tl=a[4]?'<button class="amu-p tl" type="button" data-m="tl" data-k="'+a[0]+'">Talkum · 7 Sorten · AM-TL12–TL50 →</button>':'';
     return '<div class="amu-c" data-k="'+a[0]+'" data-ca="'+(codes.length?1:0)+'" data-tl="'+a[4]+'"><div class="amu-im">'+art(a)+'</div><div class="amu-in"><b>'+a[1]+'</b><p>'+a[2]+'</p>'+ca+tl+'</div></div>';}).join('')+'</div></div>';
 }
 function row(g){
  var c=g.series==='coated';
  return '<tr data-code="'+g.code+'"><td class="g" data-l="Sorte">'+g.code+'</td><td data-l="Oberkorn D98">'+nf(g.d98)+' µm</td><td data-l="D50">'+nf(g.d50)+' µm</td>'+(c?'<td data-l="Stearinsäure">'+nf(g.coating)+' kg/t</td>':'')+'<td data-l="Weißgrad">≥ '+g.white+' %</td><td data-l="Schüttdichte">'+nf(g.bulk)+' g/cm³</td><td class="ap" data-l="Typische Anwendungen">'+esc(tr(g.apps))+'</td>'+
   '<td class="v"><button class="amh-v" data-tds="'+g.code+'" title="Technisches Datenblatt (TDS) ansehen">'+ico(I_DOC,16)+' TDS '+ico(I_EYE,15)+'</button></td></tr>';
 }
 function table(series){
  var c=series==='coated';
  return '<div class="amh-tw"><table><thead><tr><th>Sorte</th><th>Topcut D98</th><th>D50</th>'+(c?'<th>Stearinsäure</th>':'')+'<th>Weißgrad</th><th>Schüttdichte</th><th>Typische Anwendungen</th><th>Technisches Datenblatt</th></tr></thead><tbody>'+D.grades.filter(function(g){return g.series===series;}).map(row).join('')+'</tbody></table></div>';
 }
 function caHTML(){
  var g0=D.grades[0],ch=g0.chem;
  var CHEM=[['CaCO₃',nf(ch['CaCO₃'])],['MgO',nf(ch['MgO'])],['Fe₂O₃',nf(ch['Fe₂O₃'])],['SiO₂',nf(ch['SiO₂'])],['HCl-Unlösliches',nf(ch['HCl insoluble'])],['Glühverlust (900 °C)',nf(ch['Loss on ignition (900 °C)'])]];
  var PHYS=[['Aussehen','Feines weißes Pulver'],['Relative Dichte','~ 2,7 g/cm³'],['Mohshärte','3'],['Brechungsindex',nf(ch['Refractive index'])],['pH-Wert (10%ige Suspension)','~ 9'],['Feuchte','≤ 0,2 %']];
  return '<div class="amh-facts"><div><b>14</b><span>Sorten</span></div><div><b>8–45 µm</b><span>Topcut D98</span></div><div><b>≥ 99,0 %</b><span>CaCO₃-Reinheit</span></div><div><b>≥ 97 %</b><span>Weißgrad</span></div><div><b>TDS + SDS</b><span>Für jede Sorte</span></div></div>'+
   '<div class="amh-blk" id="caco3-grades"><div class="k">Sorten</div><h3>Technische Daten je Sorte</h3><div class="amh-filter"><span></span><button type="button">Alle anzeigen ✕</button></div>'+
   '<div class="amh-tabs"><button class="amh-tab on" type="button" data-tab="uncoated">Unbeschichtete Serie · AM-UC</button><button class="amh-tab" type="button" data-tab="coated">Beschichtete Serie · AM-CN (Stearinsäure)</button></div>'+
   '<div data-pane="uncoated">'+table('uncoated')+'</div><div data-pane="coated" style="display:none">'+table('coated')+'</div>'+
   '<p class="amh-note">Typische Werte aus dem TDS der jeweiligen Sorte (Rev. 01). Sorte und Spezifikation werden bei jedem Auftrag bestätigt.</p></div>'+
   '<div class="amh-blk"><div class="amh-two"><div class="amh-card"><div class="k">Alle Sorten</div><h3>Typische chemische Analyse</h3>'+kv(CHEM)+'</div><div class="amh-card"><div class="k">Alle Sorten</div><h3>Typische physikalische Eigenschaften</h3>'+kv(PHYS)+'</div></div></div>'+
   '<div class="amh-blk" id="caco3-documents"><div class="k">Dokumentenzentrum</div><h3>Technische Datenblätter und Sicherheitsdatenblätter</h3><p class="lead">Die Dokumente öffnen sich in einer geschützten Ansicht direkt auf dieser Seite. Die technischen Datenblätter (TDS) sind auf Englisch, der internationalen Fachsprache.</p><div class="amh-docs">'+
    '<div class="amh-doc"><h3>TDS · Technische Datenblätter</h3><p>Ein Datenblatt je Sorte: Partikelgrößenverteilung, physikalische und chemische Daten, Anwendungen, Verpackung und Lagerung.</p><div class="row">'+D.grades.map(function(g){return '<button class="amh-v" data-tds="'+g.code+'">'+ico(I_DOC,15)+' '+g.code+'</button>';}).join('')+'</div><div class="amh-lock">'+ico(I_LOCK,14)+' Nur Ansicht · geschützt</div></div>'+
    '<div class="amh-doc"><h3>SDS · Sicherheitsdatenblatt</h3><p>Calciumcarbonat (beschichtete und unbeschichtete Sorten) · GHS-Format mit 16 Abschnitten · Rev. 02. Verfügbar auf Englisch, Französisch, Spanisch und Portugiesisch.</p><div class="row"><a class="amh-v" href="#am-sds-center">'+ico(I_DOC,15)+' SDS in Ihrer Sprache ansehen</a></div></div></div></div>'+
   '<div class="amh-blk"><div class="k">Verpackung und Export</div><h3>Exportfertig aus Ägypten</h3><div class="amh-pk">'+
    '<div><b>Verpackung</b><span>25-kg-Säcke aus PP-Gewebe oder mehrlagigem Papier · Big Bags (FIBC) mit 1000–1375 kg · auf Wunsch palettiert</span></div>'+
    '<div><b>Beladung</b><span>Rund 27,5 t je 20-Fuß-Container in Säcken · HS-Code 2836.50 · Ursprung Ägypten</span></div>'+
    '<div><b>Dokumente</b><span>Handelsrechnung · Packliste · Konnossement · Ursprungszeugnis · TDS und SDS</span></div></div></div>';
 }
 function tlHTML(){
  var rows=TG.map(function(g){return '<tr><td class="g" data-l="Sorte">'+g[0]+'</td><td data-l="Median D50 (µm)">'+nf(g[1])+'</td><td class="bar" data-l="Oberkorn D97 (µm)">'+nf(g[2])+'<i style="width:'+Math.round(g[7]/50*100)+'%"></i></td><td data-l="Ölabsorption (g/100 g)">'+g[5]+'</td><td data-l="Schüttdichte (g/cm³)">'+(g[3]==='-'?'—':nf(g[3]))+'</td><td data-l="pH (ISO 787/9)">'+g[6]+'</td><td class="v"><button class="amt-v" type="button" data-tds="'+g[0]+'">'+ico(I_DOC,15)+' TDS ansehen</button></td></tr>';}).join('');
  var chp=TG.map(function(g){return '<button class="amt-v" type="button" data-tds="'+g[0]+'">'+ico(I_DOC,14)+' '+g[0]+'</button>';}).join('');
  var ORD=[['Beschreiben Sie uns Ihre Anwendung','Verfahren, gewünschte Partikelgröße, Menge und Zielort.'],['Wir bestätigen die Sorte','Sorte und Spezifikation, vor der Verladung mit Ihnen vereinbart.'],['Wir erstellen die Dokumente','TDS der Sorte und Exportdokumente.'],['Verpackt und versandt','25-kg-Säcke oder Big Bags, in vollen Containern verladen.']];
  return '<div class="amt" id="talc-technical-center"><div class="k">Talkumpulver · Technikzentrum</div><h2>Natürliches Talkumpulver in sieben Sorten</h2>'+
   '<p class="lead">Natürliches Magnesiumsilikathydrat mit einer mittleren Partikelgröße (D50) von 3 bis 11 µm. Arm an Eisen und Aluminiumoxid, mit gleichbleibendem Weißgrad und weicher Plättchenstruktur, als funktioneller und verstärkender Füllstoff. Wählen Sie die Sorte nach ihrem Topcut und öffnen Sie das Datenblatt mit einem Klick.</p>'+
   '<div class="amt-facts"><div><b>7</b><span>Sorten</span></div><div><b>3–11 µm</b><span>Medianwert D50</span></div><div><b>12–50 µm</b><span>Topcut D97</span></div><div><b>L* 94</b><span>Helligkeit</span></div><div><b>TDS</b><span>Für jede Sorte</span></div></div>'+
   '<div class="amt-blk"><div class="k">Sorten</div><h3>Technische Daten je Sorte</h3><div class="amt-tw"><table><thead><tr><th>Sorte</th><th>Medianwert D50<small>(µm)</small></th><th>Topcut D97<small>(µm)</small></th><th>Ölabsorption<small>(g/100 g)</small></th><th>Schüttdichte<small>(g/cm³)</small></th><th>pH</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
   '<p class="amt-note">So lesen Sie den Code: AM · TL · Topcut D97 in µm. Beispiel: AM-TL20 = Al-Manara-Talkum mit einem Topcut von rund 20 µm. Partikelgröße durch Sedimentation (Sedigraph III). Typische Werte, keine Spezifikation.</p></div>'+
   '<div class="amt-blk amt-two"><div class="amt-card"><h3>Typische chemische Analyse</h3>'+kv([['Chemische Formel','Mg₃Si₄O₁₀(OH)₂'],['SiO₂','60 – 62 %'],['MgO','31 – 33 %'],['CaO','0,14 – 0,3 %'],['Al₂O₃','0,3 – 0,5 %'],['Fe₂O₃','0,1 – 0,2 %'],['MnO · P₂O₅','je 0,01 %'],['Na₂O · K₂O · TiO₂','jeweils < 0,01 %']]).replace(/amh-kv/,'amt-kv')+'</div>'+
   '<div class="amt-card"><h3>Typische physikalische Eigenschaften</h3>'+kv([['Aussehen','Feines weißes Pulver'],['Dichte (ISO 787/10)','2,7 g/cm³'],['Mohshärte','1'],['Feuchte','≤ 0,2 %'],['Weißgrad Ry','86 ± 1'],['Helligkeit L*','94 ± 1'],['Verpackung','25-kg-Säcke · Big Bags'],['Haltbarkeit','12 Monate']]).replace(/amh-kv/,'amt-kv')+'<p class="amt-note">Für alle Sorten gleich.</p></div></div>'+
   '<div class="amt-blk amt-docs" id="talc-documents"><div class="amt-doc"><h3>Technische Datenblätter für Talkum</h3><p>Ein Datenblatt je Sorte: Partikelgrößenverteilung, physikalische und chemische Daten, Anwendungen, Verpackung und Lagerung.</p><div class="row">'+chp+'</div><div class="amt-lock">'+ico(I_LOCK,14)+' Nur Ansicht · geschützt</div></div>'+
   '<a class="amt-cta" target="_blank" rel="noopener" href="'+wa('Guten Tag, Al-Manara-Team, ich möchte ein Angebot für Talkumpulver anfragen.\nSorte: \nMenge: \nBestimmungshafen: \nVerpackung: ')+'"><b>Angebot für Talkum anfragen</b><span>Nennen Sie uns Sorte, Menge und Bestimmungshafen per WhatsApp.</span></a></div>'+
   '<div class="amt-blk amu-ord"><div class="k">So bestellen Sie</div><h3>Von der Wahl der Sorte bis zu Ihrem Hafen</h3><div class="amu-st">'+ORD.map(function(o,i){return '<div class="amt-card"><span>'+(i+1)+'</span><b>'+o[0]+'</b><p>'+o[1]+'</p></div>';}).join('')+'</div></div></div>';
 }
 function botHTML(){
  var h='<section class="am2-s l" data-amp="ca"><div class="am2-w"><div class="am2-wk"><div class="am2-r"><div class="k">SO ARBEITEN WIR</div><h2>Vom Kalkstein bis zu Ihrem Hafen</h2><p class="lead">Al Manara bezieht Calciumcarbonat aus ausgewählten Kalksteinvorkommen in Oberägypten über qualifizierte Partnermühlen und exportiert es unter der Marke Al Manara Mining.</p><ol class="am2-st"><li><b>Beschreiben Sie uns Ihre Anwendung</b>Verfahren, gewünschte Partikelgröße und Menge.</li><li><b>Wir bestätigen die Sorte</b>Sorte und Spezifikation, vor der Verladung mit Ihnen vereinbart.</li><li><b>Wir erstellen die Dokumente</b>TDS, SDS und Exportdokumente.</li><li><b>Verpackt und versandt</b>Säcke oder Big Bags, verladen und versandt ab ägyptischen Häfen.</li></ol><a class="am2-b o" href="'+WA+'" target="_blank" rel="noopener">Angebot anfragen</a><a class="am2-b n" href="'+CAT+'">Mineralien-Katalog anfordern</a></div><div class="am2-mo am2-r"><div style="background-image:url('+B+IMG.m1+')"></div><div style="background-image:url('+B+IMG.m2+')"></div><div style="background-image:url('+B+IMG.m3+')"></div></div></div>';
  h+='<div class="am2-fx"><div class="am2-r"><b>27,5 t</b><span>je 20-Fuß-Container, in Säcken</span></div><div class="am2-r"><b>25 kg / 1 t</b><span>Gewebe- oder Papiersäcke, Big Bags</span></div><div class="am2-r"><b>HS 2836.50</b><span>Ursprung Ägypten</span></div><div class="am2-r"><b>1 Tag</b><span>Antwortzeit für jede Anfrage</span></div></div></div></section>';
  return h;
 }
 var FAQ_CA=[
  ['Worin unterscheiden sich beschichtetes und unbeschichtetes Calciumcarbonat?','Unbeschichtetes, natürliches gemahlenes Calciumcarbonat wird als Füllstoff und Extender in wasserbasierten Systemen wie Farben, Klebstoffen, Papier und Bauprodukten eingesetzt. Beschichtete Sorten erhalten eine Oberflächenbehandlung mit Stearinsäure, die die Partikel hydrophob macht. Sie verteilen sich dadurch gleichmäßig in Polymeren wie PE, PP und PVC und nehmen weniger Feuchtigkeit auf.','ca'],
  ['Welche Sorte eignet sich für Füllstoff-Masterbatch oder Kunststofffolie?','Üblich sind feine beschichtete Sorten: AM-CN08 und AM-CN10 für Masterbatch, AM-CN08 bis AM-CN15 für Folien und AM-CN08 bis AM-CN25 für Platten. Öffnen Sie oben die einzelnen TDS, um die Partikelgrößenverteilung zu vergleichen, und stimmen Sie die Sorte für Ihr Verfahren mit unserem technischen Support ab.','ca'],
  ['Welche Sorte eignet sich für PVC-Rohre und -Profile?','Die beschichteten Sorten AM-CN20, AM-CN25 und AM-CN45 sind für PVC-Rohre aufgeführt, AM-CN08 bis AM-CN45 für PVC-Profile. Die endgültige Wahl hängt von Ihrer Rezeptur, dem Füllstoffanteil und den Anforderungen an die Oberflächengüte ab.','ca'],
  ['Welche Dokumente stellen Sie bereit?','Jede Sorte hat ein technisches Datenblatt (TDS). Für das Produkt gibt es ein GHS-Sicherheitsdatenblatt (SDS) mit 16 Abschnitten auf Englisch, Französisch, Spanisch und Portugiesisch. Zu Exportlieferungen gehören Handelsrechnung, Packliste, Konnossement (Bill of Lading) und Ursprungszeugnis.','all'],
  ['Wie wird das Produkt verpackt und versandt?','In 25-kg-Säcken aus PP-Gewebe, 25-kg-Säcken aus mehrlagigem Papier oder Big Bags (FIBC) mit 1000–1375 kg. Ein 20-Fuß-Container fasst in der Regel rund 27,5 Tonnen in Säcken. HS-Code 2836.50, Ursprung Ägypten.','ca'],
  ['Sind die Werte im TDS eine Spezifikation?','Nein. Es handelt sich um typische Werte. Sorte, Spezifikation und Verpackung werden bei jedem Auftrag vor dem Versand schriftlich bestätigt.','all'],
  ['Wie fordere ich ein Angebot an?','Senden Sie uns Sorte (oder Anwendung), Menge, Bestimmungshafen und gewünschte Verpackung per WhatsApp an +20 11 4600 6496 oder über die Kontaktseite. Unser technischer Support antwortet innerhalb eines Werktags.','all']
 ];
 var FAQ_TL=[
  ['Welche Talkumsorte sollte ich wählen?','Die Zahl im Sortennamen ist der Topcut D97 in µm: AM-TL12 hat einen D50 von 3 µm, AM-TL50 einen D50 von 11 µm. AM-TL12, AM-TL15 und AM-TL20 sind feine Sorten mit hohem Weißgrad. Nennen Sie uns Ihr Verfahren und die gewünschte Partikelgröße, dann empfiehlt Ihnen unser technischer Support die passende Sorte.','tl'],
  ['Welche Dokumente gibt es für Talkum?','Ein technisches Datenblatt (TDS) für jede Talkumsorte, verfügbar im Technikzentrum oben. Für das Sicherheitsdatenblatt und weitere Dokumente wenden Sie sich bitte an unseren technischen Support.','tl'],
  ['Wie wird Talkum verpackt und gelagert?','In 25-kg-Säcken aus PP-Gewebe, 25-kg-Säcken aus mehrlagigem Papier oder Big Bags (FIBC). Die Haltbarkeit beträgt 12 Monate ab Herstellung in der verschlossenen Originalverpackung. Trocken lagern, geschützt vor Feuchtigkeit und Verunreinigungen.','tl'],
  ['Warum lassen sich die Partikelgrößen von Talkum und Calciumcarbonat nicht direkt vergleichen?','Die Partikelgrößen von Talkum werden durch Sedimentation (Sedigraph III) gemessen, die unseres Calciumcarbonats durch Laserbeugung. Die beiden Wertereihen sind daher nicht direkt vergleichbar.','tl']
 ];
 function tailHTML(){
  return '<div class="amh" id="caco3-faq"><div class="k">HÄUFIGE FRAGEN</div><h2>Häufige Fragen</h2><div class="amh-faq">'+FAQ_TL.concat(FAQ_CA).map(function(q){return '<details data-amp="'+q[2]+'"><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>';}).join('')+'</div>'+
   '<div class="amh-blk amh-cta"><a href="'+wa('Guten Tag, Al-Manara-Team, ich möchte ein Angebot für Calciumcarbonat anfragen.\nSorte / Anwendung: \nMenge: \nBestimmungshafen: \nVerpackung: ')+'" target="_blank" rel="noopener"><b>Angebot anfragen →</b><span>Sorte, Menge und Zielort: Wir antworten innerhalb eines Werktags.</span></a>'+
   '<a href="'+wa('Guten Tag, Al-Manara-Team, ich brauche Hilfe bei der Wahl einer Calciumcarbonat-Sorte.\nAnwendung / Verfahren: ')+'" target="_blank" rel="noopener"><b>Mit dem technischen Support sprechen →</b><span>Hilfe bei der Wahl der passenden Sorte für Ihre Rezeptur.</span></a></div></div>';
 }
 /* ---------- visor protegido (TDS como imagen, solo lectura) ---------- */
 var M,tok=0;
 function block(e){e.preventDefault();return false;}
 function openTds(code){
  var f=D.IMG.map[code]||TIMG[code]; if(!f) return;
  if(!M){M=el('<div class="amh-m" role="dialog" aria-modal="true"><div class="box"><div class="bar">'+ico(I_LOCK,15)+'<b class="t"></b><span>· Nur Ansicht</span><button class="x" type="button" aria-label="Schließen">×</button></div><div class="wm"></div><div class="ct"></div></div></div>');
   document.body.appendChild(M);M.addEventListener('click',function(e){if(e.target===M||e.target.classList.contains('x'))closeM();});
   ['contextmenu','dragstart','selectstart','copy','cut'].forEach(function(ev){M.addEventListener(ev,block);});}
  var tl=/^AM-TL/.test(code),q=tl?'Talkum ':'Calciumcarbonat ';
  M.querySelector('.t').textContent='TDS · '+code;
  M.querySelector('.ct').innerHTML='<div class="amh-sh"><div class="amh-img" style="background-image:url('+B+f+')" role="img" aria-label="Technisches Datenblatt '+code+'"></div><div class="act"><a href="'+wa('Guten Tag, Al-Manara-Team, ich möchte ein Angebot anfragen für '+q+'Sorte '+code+'.\nMenge: \nBestimmungshafen: \nVerpackung: ')+'" target="_blank" rel="noopener">Angebot anfragen für '+code+'</a><a class="alt" href="'+wa('Guten Tag, Al-Manara-Team, ich habe eine Frage zur Sorte '+code+'.')+'" target="_blank" rel="noopener">Technischen Support fragen</a></div><div class="ft">Nur Ansicht · Typische Werte, keine Spezifikation. Das offizielle TDS erhalten Sie mit jedem Angebot. Technisches Dokument auf Englisch.</div></div>';
  M.classList.add('on');M.scrollTop=0;document.documentElement.style.overflow='hidden';
  try{(window.dataLayer=window.dataLayer||[]).push({event:tl?'talc_tds_view':'tds_view',grade:code,lang:'de'});}catch(e){}
 }
 function closeM(){if(M){M.classList.remove('on');M.querySelector('.ct').innerHTML='';document.documentElement.style.overflow='';}}
 document.addEventListener('keydown',function(e){if(!M||!M.classList.contains('on'))return;var k=(e.key||'').toLowerCase();if(k==='escape'){closeM();return;}if((e.ctrlKey||e.metaKey)&&['s','p','c','u','a','x'].indexOf(k)>=0){e.preventDefault();e.stopPropagation();}},true);
 /* ---------- comportamiento ---------- */
 function tab(t){document.body.setAttribute('data-amu',t);A(document.querySelectorAll('#amu-tabs [data-t]')).forEach(function(b){b.classList.toggle('on',b.getAttribute('data-t')===t);});}
 function go(id){var e=document.getElementById(id);if(e){var y=e.getBoundingClientRect().top+scrollY-100;window.scrollTo({top:y,behavior:'smooth'});}}
 function gtab(root,s){A(root.querySelectorAll('.amh-tab')).forEach(function(b){b.classList.toggle('on',b.getAttribute('data-tab')===s);});A(root.querySelectorAll('[data-pane]')).forEach(function(p){p.style.display=p.getAttribute('data-pane')===s?'':'none';});}
 function pickCa(root,k){
  var a=APPS.filter(function(x){return x[0]===k;})[0],codes=gradesFor(a[3]);if(!codes.length)return;
  A(root.querySelectorAll('tr[data-code]')).forEach(function(r){var h=codes.indexOf(r.getAttribute('data-code'))>=0;r.classList.toggle('hit',h);r.classList.toggle('dim',!h);});
  var f=root.querySelector('.amh-filter');f.querySelector('span').innerHTML='Empfohlen für <b>'+a[1]+'</b>: '+codes.join(', ');f.classList.add('on');
  tab('ca');gtab(root,codes[0].indexOf('AM-CN')===0?'coated':'uncoated');setTimeout(function(){go('caco3-grades');},50);
 }
 function pickTl(){tab('tl');setTimeout(function(){go('talc-technical-center');},50);var w=document.querySelector('#talc-technical-center .amt-tw');if(w){w.classList.remove('amu-pulse');void w.offsetWidth;w.classList.add('amu-pulse');}}
 function ld(){
  var all=FAQ_TL.concat(FAQ_CA);
  var s=document.createElement('script');s.type='application/ld+json';s.setAttribute('data-am-min-de','1');
  s.textContent=JSON.stringify({'@context':'https://schema.org','@graph':[
   {'@type':'FAQPage','mainEntity':all.map(function(q){return {'@type':'Question','name':q[0],'acceptedAnswer':{'@type':'Answer','text':q[1]}};})},
   {'@type':'ProductGroup','name':'Gemahlenes Calciumcarbonat (GCC) als Pulver','brand':{'@type':'Brand','name':'Al Manara Mining'},'description':'Gemahlenes Calciumcarbonat, unbeschichtet und mit Stearinsäure beschichtet, Topcut 8–45 µm, CaCO₃ ≥ 99,0 %, Weißgrad ≥ 97 %, exportiert aus Ägypten.','hasVariant':D.grades.map(function(g){return {'@type':'Product','name':g.code+' Calciumcarbonat '+(g.series==='coated'?'beschichtet':'unbeschichtet'),'sku':g.code,'additionalProperty':[{'@type':'PropertyValue','name':'Topcut D98','value':nf(g.d98)+' µm'},{'@type':'PropertyValue','name':'D50','value':nf(g.d50)+' µm'},{'@type':'PropertyValue','name':'Weißgrad','value':'≥ '+g.white+' %'}]};})},
   {'@type':'ProductGroup','name':'Natürliches Talkumpulver','brand':{'@type':'Brand','name':'Al Manara Mining'},'description':'Natürliches Talkum (Magnesiumsilikathydrat) als Pulver, mittlere Partikelgröße D50 3–11 µm, Topcut D97 12–50 µm, exportiert aus Ägypten.','hasVariant':TG.map(function(g){return {'@type':'Product','name':g[0]+' Talkumpulver','sku':g[0],'additionalProperty':[{'@type':'PropertyValue','name':'D50','value':nf(g[1])+' µm'},{'@type':'PropertyValue','name':'Topcut D97','value':nf(g[2])+' µm'}]};})}
  ]});
  document.head.appendChild(s);
 }
 function reveal(w){
  var els=A(w.querySelectorAll('.am2-r'));
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;var i=[].indexOf.call(t.parentNode.children,t);t.style.transitionDelay=(i%4)*70+'ms';t.classList.add('in');io.unobserve(t)}})},{rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e)});
 }
 function fixForm(form){
  if(!form||form.__amF)return;var box=form.querySelector('[class*="_contactInfo_"]');if(!box)return;form.__amF=1;
  var it={};A(box.children).forEach(function(c){var i=c.querySelector('i');if(!i)return;if(/la-map/.test(i.className))it.m=c;else if(/la-phone/.test(i.className))it.p=c;else if(/la-at/.test(i.className))it.e=c;});
  function set(c,l,h){if(!c)return;var a=c.querySelector('h4'),b=c.querySelector('p');if(a)a.textContent=l;if(b)b.innerHTML=h;}
  set(it.m,'Adresse','Hauptsitz: E9 Sky Degla1, Stadt des 10. Ramadan, Ägypten');
  set(it.p,'Telefon','+20 11 4600 6496 (technischer Support, WhatsApp)');
  set(it.e,'E-Mail','waleed@manaragrp.com');
  [it.m,it.p,it.e].forEach(function(c){if(c)box.appendChild(c);});
  var de=form.querySelector('[class*="_sectionDescription_"]');if(de)de.style.display='none';
  var so=document.createElement('div');so.className='am-fs';so.innerHTML='<a href="https://www.linkedin.com/company/al-manara-for-investment-and-commercial-agencies/" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg></a><a href="https://www.youtube.com/channel/UChGF80Wkrd_r7bQpRg-ntqQ" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z"/></svg></a>';box.appendChild(so);
 }
 function mount(){
  if(document.getElementById('am-min-de')) return true;
  var ws=A(document.querySelectorAll('.section-preview-wrapper,.section-editor-wrapper'));
  var foot=ws.filter(function(e){return /^((?:Startseite|Home(?:page)?|Heim|Zuhause)|START)\s*\n?\s*(Über uns|Wir über uns|Über)/i.test((e.innerText||'').trim())||!!(e.querySelector('footer')||e.closest('footer'))}).pop();
  if(!foot) return false;
  var form=ws.filter(function(e){return e!==foot&&e.querySelector('form')})[0];
  var hide=ws.filter(function(e){return e!==foot&&e!==form});
  hide.forEach(function(e){e.style.display='none'});
  var st=document.createElement('style');st.id='am-min-de-css';st.textContent=css+CSS_H+CSS_T+CSS_A+EXTRA;document.head.appendChild(st);
  var root=document.createElement('div');root.id='am-min-de';root.className='am2';
  root.innerHTML=topHTML();
  var hub=el('<div class="amh" id="caco3-technical-hub"><div class="k">Technikzentrum</div><h2>Finden Sie die passende Sorte für Ihr Verfahren</h2><p class="lead">Vierzehn Calciumcarbonat-Sorten und sieben Sorten natürliches Talkum mit typischen Daten aus unseren technischen Datenblättern. Wählen Sie Ihre Anwendung und öffnen Sie das Datenblatt mit einem Klick.</p>'+appsHTML()+
   '<div class="amh-blk amu-tcbar" id="amu-tabs"><h3>Sorten, Daten und Dokumente</h3><div class="amu-seg" role="tablist"><button type="button" role="tab" data-t="ca">Calciumcarbonat · 14 Sorten</button><button type="button" role="tab" data-t="tl">Talkumpulver · 7 Sorten</button></div></div>'+
   '<div class="amu-pane" data-amp="ca">'+caHTML()+'</div><div class="amu-pane" data-amp="tl">'+tlHTML()+'</div></div>');
  root.appendChild(hub);
  var bot=el('<div>'+botHTML()+'</div>');while(bot.firstChild)root.appendChild(bot.firstChild);
  var tail=el(tailHTML());root.appendChild(tail);
  var a=form||foot;while(a.parentElement&&hide.length&&!a.parentElement.contains(hide[0]))a=a.parentElement;
  a.parentElement.insertBefore(root,a);
  reveal(root);fixForm(form);setTimeout(function(){fixForm(form)},2500);
  /* eventos */
  document.addEventListener('click',function(e){
   var t=e.target.closest&&e.target.closest('[data-tds]');if(t&&root.contains(t)){openTds(t.getAttribute('data-tds'));return;}
   var g=e.target.closest&&e.target.closest('[data-go]');if(g&&root.contains(g)){e.preventDefault();var k=g.getAttribute('data-go');
    if(k==='UC'||k==='CN'){tab('ca');gtab(hub,k==='UC'?'uncoated':'coated');setTimeout(function(){go('caco3-grades');},50);}
    else if(k==='TL'){pickTl();}else{go('caco3-technical-hub');}return;}
   var tb=e.target.closest&&e.target.closest('#amu-tabs [data-t]');if(tb){tab(tb.getAttribute('data-t'));return;}
   var gt=e.target.closest&&e.target.closest('.amh-tab');if(gt){gtab(hub,gt.getAttribute('data-tab'));return;}
   var ff=e.target.closest&&e.target.closest('.amh-filter button');if(ff){A(hub.querySelectorAll('tr[data-code]')).forEach(function(r){r.classList.remove('hit','dim');});hub.querySelector('.amh-filter').classList.remove('on');return;}
   var fb=e.target.closest&&e.target.closest('#amu-apps [data-f]');if(fb){var v=fb.getAttribute('data-f');A(hub.querySelectorAll('#amu-apps [data-f]')).forEach(function(b){b.classList.toggle('on',b===fb);});A(hub.querySelectorAll('.amu-c')).forEach(function(c){c.classList.toggle('off',v!=='all'&&c.getAttribute('data-'+v)!=='1');});return;}
   var c=e.target.closest&&e.target.closest('.amu-c');if(c&&hub.contains(c)){var p=e.target.closest('.amu-p');var m=p?p.getAttribute('data-m'):(c.getAttribute('data-ca')==='1'?'ca':'tl');A(hub.querySelectorAll('.amu-c')).forEach(function(x){x.classList.toggle('on',x===c);});if(m==='ca')pickCa(hub,c.getAttribute('data-k'));else pickTl();}
  });
  tab(location.hash==='#talc-technical-center'?'tl':'ca');
  if(location.hash==='#talc-technical-center'||location.hash==='#caco3-grades')setTimeout(function(){go(location.hash.slice(1));},600);
  ld();
  return true;
 }
 var n=0,iv=setInterval(function(){if(mount()||++n>60)clearInterval(iv)},400);
})();
}catch(e){if(window.console)console.warn("AM-DE v4_mining.0",e);}
try{
/* AM-SDS ES (2026-11-04): multilingual SDS center (FR/ES/PT) - protected view-only viewer */
(function(){
 if(window.__amSdsDe) return; window.__amSdsDe=1;
 if(location.pathname.replace(/\/$/,'')!=='/de/mineralien') return;
 var C=String.fromCharCode, B='https://assets.wuiltweb.com/241623/';
 var M={"FR":["sds-fr-r2b-1.webp","sds-fr-r2b-2.webp","sds-fr-r2b-3.webp","sds-fr-r2b-4.webp","sds-fr-r2b-5.webp","sds-fr-r2b-6.webp","sds-fr-r2b-7.webp","sds-fr-r2b-8.webp","sds-fr-r2b-9.webp"],"ES":["sds-es-r2b-1.webp","sds-es-r2b-2.webp","sds-es-r2b-3.webp","sds-es-r2b-4.webp","sds-es-r2b-5.webp","sds-es-r2b-6.webp","sds-es-r2b-7.webp","sds-es-r2b-8.webp"],"PT":["sds-pt-r2b-1.webp","sds-pt-r2b-2.webp","sds-pt-r2b-3.webp","sds-pt-r2b-4.webp","sds-pt-r2b-5.webp","sds-pt-r2b-6.webp","sds-pt-r2b-7.webp","sds-pt-r2b-8.webp"]}; B='https://cdn.jsdelivr.net/gh/wsaqai2030-bit/manara-site@cc195fefbf3f1f5ddb0399612859ca1b050d5225/sds/';
 var L=[
  {k:'FR',n:'Fran'+C(231)+'ais',pair:'Englisch + Fran'+C(231)+'ais',pages:9},
  {k:'ES',n:'Espa'+C(241)+'ol',pair:'Englisch + Espa'+C(241)+'ol',pages:8},
  {k:'PT',n:'Portugu'+C(234)+'s',pair:'Englisch + Portugu'+C(234)+'s',pages:8}
 ];
 var css='.amsds{max-width:1180px;margin:0 auto;padding:8px 20px 56px;box-sizing:border-box;font-family:Inter,Poppins,Arial,sans-serif}'+
 '.amsds *{box-sizing:border-box}'+
 '.amsds .k{color:#F2862E;font-weight:700;font-size:12px;letter-spacing:.12em}'+
 '.amsds h3{font-weight:500;font-family:Montserrat,Inter,sans-serif;color:#0F2B4F;font-size:26px;margin:4px 0 6px;line-height:1.2}'+
 '.amsds .sub{color:#475467;font-size:15px;margin:0 0 20px;max-width:760px}'+
 '.amsds-g{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}'+
 '.amsds-c{position:relative;overflow:hidden;background:linear-gradient(135deg,#0F2B4F,#0A1F3A);color:#fff;border-radius:16px;padding:24px;display:flex;flex-direction:column;gap:6px;min-height:230px;transition:transform .3s ease,box-shadow .3s ease}'+
 '.amsds-c:hover{transform:translateY(-4px);box-shadow:0 14px 30px rgba(15,43,79,.28)}'+
 '.amsds-c:after{content:"";position:absolute;right:-40px;top:-40px;width:150px;height:150px;border-radius:50%;background:rgba(242,134,46,.16)}'+
 '.amsds-c .code{font-family:Montserrat,Inter,sans-serif;font-weight:800;font-size:44px;line-height:1;color:#F2862E}'+
 '.amsds-c .nm{font-size:20px;font-weight:700;margin-top:2px}'+
 '.amsds-c .pr{color:#C9D6E3;font-size:14px}'+
 '.amsds-c .mt{color:#9FB3C8;font-size:12.5px;margin-top:auto}'+
 '.amsds-b{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;margin-top:12px;background:#F2862E;color:#fff;border:0;border-radius:999px;padding:11px 20px;font-weight:700;font-size:14px;cursor:pointer;transition:transform .2s,box-shadow .2s;position:relative;z-index:1}'+
 '.amsds-b:hover{transform:translateY(-2px);box-shadow:0 6px 16px rgba(242,134,46,.4)}'+
 '.amsds-lk{font-size:12px;color:#F9C08C;margin-top:10px}'+
 '.amsds-m{position:fixed;inset:0;z-index:2147483200;background:rgba(10,31,58,.86);display:none;flex-direction:column}'+
 '.amsds-m.on{display:flex}'+
 '.amsds-h{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 16px;background:#0F2B4F;color:#fff}'+
 '.amsds-h .t{font-weight:700;font-size:15px;flex:1;min-width:180px}'+
 '.amsds-tabs{display:flex;gap:6px}'+
 '.amsds-tabs button{border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff;border-radius:999px;padding:7px 14px;font-weight:700;font-size:13px;cursor:pointer}'+
 '.amsds-tabs button.on{background:#F2862E;border-color:#F2862E}'+
 '.amsds-x{border:0;background:rgba(255,255,255,.12);color:#fff;width:36px;height:36px;border-radius:50%;font-size:20px;cursor:pointer}'+
 '.amsds-x:hover{background:#F2862E}'+
 '.amsds-s{flex:1;overflow:auto;padding:18px 10px 40px;-webkit-user-select:none;user-select:none}'+
 '.amsds-s img{display:block;width:100%;max-width:900px;margin:0 auto 14px;border-radius:6px;background:#fff;box-shadow:0 6px 24px rgba(0,0,0,.35);pointer-events:none;-webkit-user-drag:none}'+
 '.amsds-n{text-align:center;color:#C9D6E3;font-size:12.5px;padding:6px 0 0}'+
 '@media(max-width:860px){.amsds-g{grid-template-columns:1fr}.amsds-c{min-height:0}.amsds h3{font-size:22px}}'+
 '@media print{.amsds-m{display:none!important}}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var modal=null;
 function build(){
  modal=document.createElement('div');modal.className='amsds-m';
  modal.innerHTML='<div class="amsds-h"><div class="t"></div><div class="amsds-tabs"></div><button class="amsds-x" aria-label="Schließen">&times;</button></div><div class="amsds-s"></div>';
  document.body.appendChild(modal);
  var tabs=modal.querySelector('.amsds-tabs');
  L.forEach(function(l){var b=document.createElement('button');b.textContent=l.k;b.setAttribute('data-k',l.k);b.onclick=function(){show(l.k)};tabs.appendChild(b)});
  modal.querySelector('.amsds-x').onclick=close;
  modal.addEventListener('click',function(e){if(e.target===modal)close()});
  ['contextmenu','dragstart','copy','cut'].forEach(function(ev){modal.addEventListener(ev,function(e){e.preventDefault()})});
 }
 function show(k){
  var l=L.filter(function(x){return x.k===k})[0],s=modal.querySelector('.amsds-s');
  modal.querySelector('.t').textContent='SDS - Calciumcarbonat | '+l.pair;
  modal.querySelectorAll('.amsds-tabs button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-k')===k)});
  s.innerHTML='';s.scrollTop=0;
  for(var i=0;i<l.pages;i++){var im=new Image();im.alt='Sicherheitsdatenblatt für Calciumcarbonat '+l.pair+' Seite '+(i+1);im.loading='lazy';im.draggable=false;im.src=B+M[k][i];s.appendChild(im)}
  var n=document.createElement('div');n.className='amsds-n';n.textContent='Nur Ansicht. Rev. 02 - 01.09.2026. Die neueste Fassung oder ein unterzeichnetes Exemplar erhalten Sie per WhatsApp unter +20 11 4600 6496.';s.appendChild(n);
 }
 function open(k){if(!modal)build();show(k);modal.classList.add('on');document.documentElement.style.overflow='hidden'}
 function close(){modal.classList.remove('on');document.documentElement.style.overflow=''}
 addEventListener('keydown',function(e){
  if(modal&&modal.classList.contains('on')){
   if(e.key==='Escape')close();
   if((e.ctrlKey||e.metaKey)&&/^[spcu]$/i.test(e.key))e.preventDefault();
  }
 });
 function mount(){
  var docs=document.querySelector('.amh-docs');
  if(!docs||document.getElementById('am-sds-center'))return !!document.getElementById('am-sds-center');
  var w=document.createElement('div');w.id='am-sds-center';w.className='amsds';
  var h='<div class="k">SICHERHEITSDATENBLATT | MEHRSPRACHIG</div><h3>SDS in Ihrer Sprache</h3><p class="sub">Dasselbe GHS-Sicherheitsdatenblatt mit 16 Abschnitten für Calciumcarbonat, auf Englisch und in einer weiteren Sprache, nebeneinander. Hier zum Lesen öffnen.</p><div class="amsds-g">';
  L.forEach(function(l){h+='<div class="amsds-c"><div class="code">'+l.k+'</div><div class="nm">'+l.n+'</div><div class="pr">'+l.pair+'</div><button class="amsds-b" data-k="'+l.k+'">SDS ansehen</button><div class="amsds-lk">Nur Ansicht | geschützt</div><div class="mt">'+l.pages+' Seiten | Rev. 02 | 01.09.2026</div></div>'});
  w.innerHTML=h+'</div>';
  docs.parentNode.insertBefore(w,docs.nextSibling);
  w.querySelectorAll('.amsds-b').forEach(function(b){b.onclick=function(){open(b.getAttribute('data-k'))}});
  return true;
 }
 var n=0,iv=setInterval(function(){if(mount()||++n>60)clearInterval(iv)},500);
})();
}catch(e){if(window.console)console.warn("AM-DE v4_mining.1",e);}
