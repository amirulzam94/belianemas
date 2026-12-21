(function () {
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const arrow = '<svg class="site-arrow" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M4 52 42 14H20V2H62V44H50V22L12 60Z"/></svg>';
const certifications = [
 {issuer:'ISO',title:'Quality Management System',code:'ISO 9001:2015',expiry:'Valid through 15 August 2027',preview:'iso-9001-2015-preview.jpg',kind:'Management system'},
 {issuer:'ISO',title:'Anti-Bribery Management System',code:'ISO 37001:2025',expiry:'Valid through 24 August 2029',preview:'iso-37001-2025-preview.jpg',kind:'Management system'},
 {issuer:'CIDB',title:'CIDB Contractor Registration',code:'Grade G7 · PPK',expiry:'Valid through 6 December 2028',preview:'cidb-ppk-preview.jpg',kind:'Government registration'},
 {issuer:'CIDB',title:'CIDB Contractors Registration',code:'SPKK',expiry:'Valid through 6 December 2028',preview:'cidb-spkk-preview.jpg',kind:'Government registration'},
 {issuer:'CIDB',title:'CIDB Star Rating Assessment',code:'SCORE · 4★',expiry:'Valid through 1 October 2027',preview:'cidb-score-4-star-preview.jpg',kind:'Performance rating'},
 {issuer:'PKK',title:'Pusat Khidmat Kontraktor',code:'Bumiputera Status',expiry:'Valid through 6 December 2028',preview:'pkk-bumiputera-status-preview.jpg',kind:'Government registration'},
 {issuer:'MOF',title:'Ministry of Finance, Malaysia',code:'Company Registration Certificate',expiry:'Valid through 22 December 2026',preview:'mof-registration-preview.jpg',kind:'Government registration'},
 {issuer:'UPKJ',title:'Sarawak Financial Secretary’s Office',code:'UPKJ-W-021448',expiry:'Valid through 31 July 2027',preview:'upkj-work-preview.jpg',kind:'Government registration'},
 {issuer:'UPKJ',title:'Sarawak Financial Secretary’s Office',code:'UPKJ-M-00106',expiry:'Valid through 12 March 2028',preview:'upkj-mechanical-preview.jpg',kind:'Government registration'},
 {issuer:'UPKJ',title:'Sarawak Financial Secretary’s Office',code:'UPKJ – Bumiputera Status (Works & Mechanical)',expiry:'Works through 31 July 2027 · Mechanical through 12 March 2028',preview:'upkj-stb-preview.jpg',kind:'Government registration'},
 {issuer:'UPKJ',title:'Sarawak Financial Secretary’s Office',code:'Rescue Contractor',expiry:'Valid through 24 November 2027',preview:'upkj-state-rescue-contractor-preview.jpg',kind:'Government registration'},
 {issuer:'PETRONAS',title:'Petronas Nasional Berhad',code:'Petronas License Vendor',expiry:'Valid through 2 December 2028',preview:'petronas-license-preview.jpg',kind:'Vendor license'},
 {issuer:'PETROS',title:'Petroleum Sarawak Berhad',code:'Petros License Vendor P260267',expiry:'Valid through 14 June 2029',preview:'petros-vendor-registration-preview.jpg',kind:'Vendor registration'},
 {issuer:'MAHB',title:'Malaysia Airports Holdings Berhad',code:'Company Registration Certification 105787',expiry:'Valid through 10 November 2027',preview:'mahb-registration-preview.jpg',kind:'Vendor registration'},
 {issuer:'MBAM',title:'Master Builders Association Malaysia',code:'Member certificate · 01103/21',expiry:'2026 certificate',preview:'mbam-2026-preview.jpg',kind:'Industry membership'}

];
const services = [
 {title:'General building & civil engineering',image:'/belianemas/ui/assets/approved/specialize-19.webp',items:[['Institutional & government facilities','Security, training and education facilities, including APMM Kuantan and Kuching Polytechnic.'],['Architectural & structural works','Concrete structures, brickwork and finishes for buildings and staff quarters.'],['M&E integration','Mechanical and electrical services coordinated with civil and structural works.']]},
 {title:'Highway, road & bridge infrastructure',image:'/belianemas/ui/assets/approved/road-15.webp',items:[['Highway construction & upgrading','Earthworks, pavement and drainage for major roads, including Pan Borneo Highway.'],['Structural bridge works','Bridge foundations and superstructures, including Btg Lebaan Bridge.'],['Utilities relocation','Utility diversions and road realignment for highway upgrades.']]},
 {title:'Earthworks, piling & slope stabilization',image:'/belianemas/ui/assets/source-2361.jpg',items:[['Slope protection & stabilization','Slope repair and protection for energy infrastructure, including SEB and SSGP projects.'],['Substructure & piling','Spun piling, sheet piling and concrete works for marine and retaining structures.'],['Bulk earthworks','Site clearing, cut-and-fill and drainage for land and substation development.']]},
 {title:'Marine, port & heavy industrial facilities',image:'/belianemas/ui/assets/approved/specialize-17.webp',items:[['Port & marine infrastructure','Site preparation, culverts and material transport for port facilities.'],['Oil, gas & petrochemical facilities','Pipeline fabrication, installation and commissioning for bulking facilities.'],['Aviation & radar infrastructure','Civil, structural and M&E works for airports and radar systems.']]},
 {title:'Rail transit infrastructure',image:'/belianemas/ui/assets/approved/specialize-16.webp',items:[['Elevated stations & associated works','Elevated station construction for MRT Laluan 2, including Equine Park and Taman Putra Permai.']]}
];
const serviceBody = s => `<div class="service-body">${s.items.map(([t,p],i)=>`<article class="service-detail" style="--service-row-index:${i}"><strong>${t}</strong><p>${p}</p></article>`).join('')}</div>`;
function certificateLabel(c){return c.code.toLowerCase().startsWith(c.issuer.toLowerCase()) ? c.code : `${c.issuer} ${c.code}`}
function certificatePreview(c){return `/belianemas/ui/assets/approved/certifications/previews/${c.preview}?v=20261217`}
function policyText(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$$('.job-opening').forEach(details=>{
 const summary=details.querySelector('summary');
 const content=details.querySelector('.job-detail');
 let expanded=details.open;
 let animation;
 summary.addEventListener('click',event=>{
  if(!content||!details.animate)return;
  event.preventDefault();
  const from=animation?details.getBoundingClientRect().height:summary.getBoundingClientRect().height+(expanded?content.getBoundingClientRect().height:0);
  animation?.cancel();
  expanded=!expanded;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){details.open=expanded;details.style.height='';return}
  details.open=true;
  const to=summary.getBoundingClientRect().height+(expanded?content.getBoundingClientRect().height:0);
  details.style.height=`${from}px`;
  animation=details.animate([{height:`${from}px`},{height:`${to}px`}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)'});
  animation.onfinish=()=>{details.open=expanded;details.style.height='';animation=null};
 });
});
const dialog = $('#detail-dialog');
let previousFocus;
let dialogScroll=0;
let dialogCloseTimer;
function openDialog(content,variant='',trigger=document.activeElement){clearTimeout(dialogCloseTimer);dialog.classList.remove('is-closing');previousFocus=trigger;dialogScroll=window.scrollY;window.siteLenis?.stop();dialog.dataset.variant=variant;if(variant==='current-project')dialog.setAttribute('aria-labelledby','current-project-title');else dialog.removeAttribute('aria-labelledby');dialog.classList.toggle('capability-dialog',variant==='capability');dialog.classList.toggle('certificate-dialog',variant==='certificate');$('#dialog-content').innerHTML=content;if(!dialog.open)dialog.showModal();dialog.scrollTop=0;$('.dialog-close').focus({preventScroll:true});window.scrollTo({top:dialogScroll,behavior:'instant'})}
function closeDialog(){if(!dialog.open||dialog.classList.contains('is-closing'))return;if(dialog.dataset.variant==='certificate'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){dialog.classList.add('is-closing');dialogCloseTimer=setTimeout(()=>dialog.close(),180)}else dialog.close()}
$('.dialog-close').addEventListener('click',closeDialog);
dialog.addEventListener('close',()=>{if(dialog.open)return;clearTimeout(dialogCloseTimer);delete dialog.dataset.variant;dialog.removeAttribute('aria-labelledby');dialog.classList.remove('capability-dialog','certificate-dialog','is-closing');$('#dialog-content').innerHTML='';previousFocus?.focus({preventScroll:true});if(window.siteLenis){window.siteLenis.start();window.siteLenis.scrollTo(dialogScroll,{immediate:true,force:true})}else window.scrollTo({top:dialogScroll,behavior:'instant'})});
dialog.addEventListener('cancel',event=>{event.preventDefault();closeDialog()});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog()}});
document.addEventListener('click',event=>{const link=event.target.closest('[data-certificate]');if(!link||event.defaultPrevented)return;event.preventDefault();const index=Number(link.dataset.certificate),certificate=certifications[index];if(!certificate)return;const title=certificateLabel(certificate);openDialog(`<div class="certificate-dialog-content"><h2>${title}</h2><img src="${certificatePreview(certificate)}" alt="${title} certificate preview" draggable="false"></div>`,'certificate',link)});
dialog.addEventListener('contextmenu',event=>{if(event.target.closest('.certificate-dialog-content'))event.preventDefault()});
// Use the editable row as the source of the completed project dialog too.
$$('.completed-project .project-title-row h2').forEach(heading => {
  const card = heading.closest('article');
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.append(...heading.childNodes);
  heading.append(trigger);
  trigger.addEventListener('click', () => {
    const facts = $$('.ongoing-side > span',card).map(label =>
      '<div><dt>' + label.innerHTML + '</dt><dd>' + label.nextElementSibling.innerHTML + '</dd></div>'
    ).join('');
    openDialog('<div class="dialog-inner"><span class="section-tag">' + $('.status',card).innerHTML +
      '</span><h2>' + trigger.innerHTML + '</h2><dl class="detail-facts">' + facts +
      '</dl><p>' + $('.project-title-row + p',card).innerHTML + '</p></div>','',trigger);
  });
});
function openCurrentProject(button) {
 const photo = $('img',button);
 const {client,photoAlt,projectRef,contractValue} = button.dataset;
 const heading = $('strong',button).textContent;
 const location = $('.project-location',button).textContent;
 const note = projectRef === 'AWBR' ? '<figcaption>Illustrative photo from the BES archive</figcaption>' : '';
 openDialog(`<div class="current-project-layout">
  <figure><img src="${policyText(photo.src)}" alt="${policyText(photoAlt)}">${note}</figure>
  <div class="dialog-inner current-project-info">
   <span class="section-tag">ONGOING PROJECT</span>
   <h2 id="current-project-title">${policyText(heading)}</h2>
   <dl class="detail-facts">
    <div><dt>Contract value</dt><dd>${policyText(contractValue)}</dd></div>
    <div><dt>Location</dt><dd>${policyText(location)}</dd></div>
    <div><dt>Client</dt><dd>${policyText(client)}</dd></div>
    <div><dt>Status</dt><dd>Ongoing</dd></div>
   </dl>
  </div>
 </div>`,'current-project',button);
 $('#dialog-content',dialog).scrollTop=0;
}
$$('[data-ongoing]').forEach(button=>button.addEventListener('click',()=>openCurrentProject(button)));
// Queue project photography as the homepage carousel approaches the viewport.
const portfolioRoot=$('[data-project-loop]');
if(portfolioRoot && 'IntersectionObserver' in window){
 const preparePhotos=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return;
  preparePhotos.disconnect();
  const cards=$$('button[data-ongoing]',portfolioRoot);
  for(const card of cards) $('img',card).loading='eager';
 },{rootMargin:'950px 0px'});
 preparePhotos.observe(portfolioRoot);
}

$$('[data-service]').forEach(button=>button.addEventListener('click',()=>{const service=services[Number(button.dataset.service)];openDialog(`<div class="service-dialog"><figure class="service-dialog-hero"><img src="${service.image}" alt="${service.title}"></figure><div class="service-dialog-content"><span class="section-tag">OUR SCOPE</span><h2 class="service-dialog-title" id="service-dialog-title">${service.title}</h2>${serviceBody(service)}</div></div>`,'capability',button)}));
$('#view-projects')?.addEventListener('click',e=>{const expanded=e.currentTarget.getAttribute('aria-expanded')==='true';e.currentTarget.setAttribute('aria-expanded',String(!expanded));$('#all-projects').hidden=expanded;e.currentTarget.innerHTML=`${expanded?'View all 8 selected projects':'Hide selected projects'} ${expanded?arrow:'<span aria-hidden="true">−</span>'}`});
const projectsTabs = $('.projects-tabs .e-n-tabs');
if (projectsTabs) {
  // Keep Escape in the open photo viewer instead of jumping back to the tab heading.
  projectsTabs.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !event.target.closest('.bes-project-gallery')) return;
    const close = $('.elementor-lightbox .dialog-close-button');
    if (!close?.getClientRects().length) return;
    event.preventDefault();
    event.stopPropagation();
    close.click();
  }, true);
  function openProjectTabFromHash() {
    const tab = document.getElementById(window.location.hash.slice(1));
    if (tab?.matches('.projects-tabs [role="tab"]') && tab.getAttribute('aria-selected') !== 'true') {
      tab.click();
    }
  }
  if (projectsTabs.classList.contains('e-activated')) {
    openProjectTabFromHash();
  } else if (window.location.hash) {
    const ready = new MutationObserver(() => {
      if (!projectsTabs.classList.contains('e-activated')) return;
      ready.disconnect();
      openProjectTabFromHash();
    });
    ready.observe(projectsTabs, { attributes: true, attributeFilter: ['class'] });
  }
  window.addEventListener('hashchange', openProjectTabFromHash);
}
const tabs = $$('[role=tab]').filter(tab => !tab.closest('.projects-tabs .e-n-tabs'));
function selectTab(tab){tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;$('#'+t.getAttribute('aria-controls')).hidden=!active})}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectTab(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;if(e.key==='ArrowLeft')next=(i-1+tabs.length)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();selectTab(tabs[next]);tabs[next].focus()}})});
$('.menu-toggle').addEventListener('click',()=>{const open=$('.menu-toggle').getAttribute('aria-expanded')!=='true';$('.menu-toggle').setAttribute('aria-expanded',String(open));$('.menu-toggle').setAttribute('aria-label',open?'Close navigation':'Open navigation');$('#mobile-menu').hidden=!open});
$$('#mobile-menu a').forEach(a=>a.addEventListener('click',()=>{$('#mobile-menu').hidden=true;$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label','Open navigation')}));
const aboutDropdown=$('.nav-dropdown');
const aboutDropdownToggle=$('.nav-dropdown-toggle');
function setAboutDropdown(open){aboutDropdown?.classList.toggle('is-open',open);aboutDropdownToggle?.setAttribute('aria-expanded',String(open));aboutDropdownToggle?.setAttribute('aria-label','About Us pages')}
aboutDropdownToggle?.addEventListener('click',e=>{e.preventDefault();setAboutDropdown(true)});
aboutDropdown?.addEventListener('mouseenter',()=>setAboutDropdown(true));
aboutDropdown?.addEventListener('focusin',e=>{if(e.target!==aboutDropdownToggle)setAboutDropdown(true)});
aboutDropdown?.addEventListener('mouseleave',()=>{if(!aboutDropdown.contains(document.activeElement))setAboutDropdown(false)});
aboutDropdown?.addEventListener('focusout',e=>{if(!aboutDropdown.contains(e.relatedTarget))setAboutDropdown(false)});
document.addEventListener('click',e=>{if(!aboutDropdown?.contains(e.target))setAboutDropdown(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&aboutDropdownToggle?.getAttribute('aria-expanded')==='true'){setAboutDropdown(false);aboutDropdownToggle.focus()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#mobile-menu').hidden){$('#mobile-menu').hidden=true;$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label','Open navigation');$('.menu-toggle').focus()}});
$$('.back-top').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(window.siteLenis)window.siteLenis.scrollTo(0);else window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}));
const enquiryForm=$('#enquiry-form');
if(enquiryForm&&new URLSearchParams(location.search).get('topic')==='career')enquiryForm.elements.namedItem('topic').value='career';
const departmentFor=topic=>topic==='career'?'careers team':topic==='project'?'projects team':'general enquiries team';
const enquirySubmit=enquiryForm?.querySelector('button[type="submit"]');
const updateEnquirySubmit=()=>{if(!enquiryForm||!enquirySubmit)return;if(['sending','success'].includes(enquiryForm.dataset.enquiryState)){enquirySubmit.disabled=true;return}const name=enquiryForm.elements.namedItem('name').value.trim();const message=enquiryForm.elements.namedItem('message').value.trim();enquirySubmit.disabled=!(enquiryForm.checkValidity()&&name&&message.length>=10)};
enquiryForm?.addEventListener('input',()=>{if(!['sending','success'].includes(enquiryForm.dataset.enquiryState))$('#form-status').textContent='';updateEnquirySubmit()});
enquiryForm?.addEventListener('change',()=>{if(!['sending','success'].includes(enquiryForm.dataset.enquiryState))$('#form-status').textContent='';updateEnquirySubmit()});
updateEnquirySubmit();
if(location.hash){requestAnimationFrame(()=>{const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target){if(window.siteLenis)window.siteLenis.scrollTo(target,{immediate:true});else target.scrollIntoView()}})}

// Motion stops while someone reads, focuses a card, or opens its details.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

// Count each company figure once, preserving its original text and any separate plus sign.
const statFigures = $$('.stats .stat strong');
if (statFigures.length && !reducedMotion.matches && 'IntersectionObserver' in window) {
  const counters = new Map();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      counters.get(entry.target)?.start();
    }
  });

  for (const figure of statFigures) {
    const text = figure.firstChild;
    if (text?.nodeType !== Node.TEXT_NODE) continue;
    const original = text.data;
    const match = original.match(/^(\D*)(\d+)(\.\d+)?(\D*)$/);
    if (!match) continue;
    const [, prefix, integer, fraction = '', suffix] = match;
    const precision = fraction.slice(1).length;
    const scale = 10 ** precision;
    const target = Math.round(Number(integer + fraction) * scale);

    // Screen readers get the final value throughout the animation.
    const label = document.createElement('span');
    label.className = 'sr-only';
    label.textContent = figure.textContent;
    figure.after(label);
    figure.setAttribute('aria-hidden', 'true');

    let frame;
    function draw(step) {
      const value = prefix + (step / scale).toFixed(precision) + suffix;
      if (text.data !== value) text.data = value;
    }
    function finish() {
      cancelAnimationFrame(frame);
      text.data = original;
      figure.removeAttribute('aria-hidden');
      label.remove();
      counters.delete(figure);
    }
    function start() {
      const from = performance.now();
      function tick(now) {
        const progress = Math.max(0, (now - from) / 1450);
        if (progress >= 1) return finish();
        draw(Math.floor(target * (1 - (1 - progress) ** 2)));
        frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }
    draw(0);
    counters.set(figure, {start, finish});
    observer.observe(figure);
  }
  reducedMotion.addEventListener('change', () => {
    observer.disconnect();
    counters.forEach(counter => counter.finish());
  }, {once:true});
}

// Elementor keeps its body classes after closing the viewer. Watch the dialog itself.
const projectReels = $$('.ongoing-card .bes-project-gallery .gallery');
const viewerChanges = new EventTarget();
let viewerOpen = false;
if (projectReels.length) {
  let viewer;
  const updateViewer = () => {
    const open = Boolean(viewer?.getClientRects().length);
    if (open === viewerOpen) return;
    viewerOpen = open;
    viewerChanges.dispatchEvent(new Event('change'));
  };
  const viewerObserver = new MutationObserver(updateViewer);
  const findViewer = () => {
    const current = $('.elementor-lightbox.dialog-widget');
    if (current === viewer) return;
    viewerObserver.disconnect();
    viewer = current;
    if (viewer) viewerObserver.observe(viewer,{attributes:true,attributeFilter:['style','class']});
    updateViewer();
  };
  new MutationObserver(findViewer).observe(document.body,{childList:true});
  findViewer();
}
// Keep Elementor's links in their original order so lightbox indices stay stable.
projectReels.forEach(track => {
  const slides = $$('.gallery-item', track);
  const count = slides.length;
  if (count <= 3) return;

  const root = track.closest('.elementor-image-gallery');
  const project = track.closest('article').id;
  root.classList.add('project-reel');
  root.setAttribute('role','group');
  root.setAttribute('aria-roledescription','carousel');
  root.setAttribute('aria-label',project + ' photos');
  let first = 0, progress = 0, step = 0, frame = 0, lastTime = 0;
  let visible = false, hovered = false, start = null, swiped = false;
  let speed = 0, destination = null;

  // Rotate the grid by one column at the seam without cloning gallery links.
  function arrange() {
    slides.forEach((slide,index) => {
      const slot = (index - first + count) % count;
      slide.style.order = slot;
      slide.inert = slot > 3;
      $('a',slide).tabIndex = slot < 3 ? 0 : -1;
    });
  }
  function paint() {
    track.style.transform = `translate3d(${-progress * step}px,0,0)`;
  }
  function tick(time) {
    const elapsed = lastTime ? Math.min(time - lastTime,64) : 0;
    lastTime = time;
    if (destination !== null) {
      progress += (destination - progress) * (1 - Math.exp(-elapsed / 64));
      if (Math.abs(destination - progress) < .002) {
        progress = destination;
        destination = null;
      }
    } else {
      progress += elapsed * speed;
    }
    if (progress >= 1 && destination !== 0) {
      progress -= 1;
      first = (first + 1) % count;
      arrange();
    }
    paint();
    if (destination === null && paused()) sync();
    else frame = requestAnimationFrame(tick);
  }
  function paused() {
    return hovered || start || reducedMotion.matches || root.querySelector(':focus-visible');
  }
  function sync() {
    cancelAnimationFrame(frame);
    lastTime = 0;
    if (!visible || !step || document.hidden || viewerOpen) return;
    if (destination !== null || !paused()) frame = requestAnimationFrame(tick);
  }
  function move(direction) {
    if (destination !== null) return;
    if (direction < 0) {
      first = (first + count - 1) % count;
      progress += 1;
      arrange();
    }
    destination = direction > 0 ? 1 : 0;
    if (reducedMotion.matches) {
      if (direction > 0) first = (first + 1) % count;
      progress = 0;
      destination = null;
      arrange();
      paint();
    }
    sync();
  }
  root.addEventListener('keydown',event=>{
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (viewerOpen) return;
    event.preventDefault();
    event.stopPropagation();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const index = slides.indexOf(event.target.closest('.gallery-item'));
    if (index < 0 || destination !== null) return;
    // Advance focus with the strip, even when wrapping to the first link.
    const target = slides[(index + direction + count) % count];
    move(direction);
    $('a',target).focus({preventScroll:true});
  });
  root.addEventListener('pointerenter',event=>{
    if (event.pointerType !== 'touch') {hovered = true;sync()}
  });
  root.addEventListener('pointerleave',event=>{
    hovered = false;
    if (event.pointerType === 'mouse') start = null;
    sync();
  });
  root.addEventListener('focusin',sync);
  root.addEventListener('focusout',()=>requestAnimationFrame(sync));
  document.addEventListener('visibilitychange',sync);
  viewerChanges.addEventListener('change',sync);
  reducedMotion.addEventListener('change',sync);
  new IntersectionObserver(([entry])=>{
    visible = entry.isIntersecting;
    sync();
  }).observe(root);
  new ResizeObserver(()=>{
    step = slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    speed = Math.min(1 / 5500,.035 / step);
    paint();
    sync();
  }).observe(root);
  root.addEventListener('dragstart',event=>event.preventDefault());
  root.addEventListener('pointerdown',event=>{
    start = event.isPrimary ? event : null;
    swiped = false;
    sync();
  });
  root.addEventListener('pointercancel',()=>{start=null;sync()});
  root.addEventListener('pointerup',event=>{
    if (!start || event.pointerId !== start.pointerId) return;
    const dx = event.clientX - start.clientX, dy = event.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) {
      swiped = true;
      move(dx < 0 ? 1 : -1);
    }
    sync();
  });
  root.addEventListener('click',event=>{
    if (swiped && event.detail) {
      event.preventDefault();
      event.stopPropagation();
    }
    swiped = false;
  },true);
  arrange();
});
$$('[data-project-loop]').forEach(root=>{
 const track=$('.carousel-track',root),viewport=$('.carousel-window',root);
 let offset=0,frame=0,lastTime=0,visible=false,keyboardFocus=false,hovered=viewport.matches(':hover') && matchMedia('(any-hover: hover)').matches;
 function render(){
  const width=track.firstElementChild.getBoundingClientRect().width;
  const step=width+parseFloat(getComputedStyle(track).columnGap||0);
  if(!step)return;
  while(offset>=step){track.append(track.firstElementChild);offset-=step}
  track.style.transform=`translateX(-${offset}px)`;
  $$('.carousel-slide',track).forEach((slide,index)=>{
   const start=index*step-offset,hidden=start+width<=0||start>=viewport.clientWidth;
   slide.inert=hidden;
   slide.setAttribute('aria-hidden',String(hidden));
  });
 }
 function tick(time){
  if(lastTime)offset+=Math.min(time-lastTime,64)*.035;
  lastTime=time;
  render();
  frame=requestAnimationFrame(tick);
 }
 function sync(){
  cancelAnimationFrame(frame);
  lastTime=0;
  const paused=!visible||document.hidden||dialog.open||hovered||keyboardFocus||reducedMotion.matches;
  root.classList.toggle('is-paused',paused);
  if(!paused)frame=requestAnimationFrame(tick);
 }
 viewport.addEventListener('pointerenter',event=>{
  if(event.pointerType==='touch')return;
  hovered=true;
  sync();
 });
 viewport.addEventListener('pointerleave',event=>{
  if(event.pointerType==='touch')return;
  hovered=false;
  sync();
 });
 root.addEventListener('focusin',()=>{keyboardFocus=Boolean(root.querySelector(':focus-visible'));sync()});
 root.addEventListener('focusout',()=>requestAnimationFrame(()=>{keyboardFocus=Boolean(root.querySelector(':focus-visible'));sync()}));
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.1}).observe(viewport);
 new ResizeObserver(()=>{offset=0;render()}).observe(viewport);
 new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']});
 document.addEventListener('visibilitychange',sync);
 reducedMotion.addEventListener('change',sync);
 viewport.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
  event.preventDefault();
  if(event.key==='ArrowLeft')track.prepend(track.lastElementChild);
  else track.append(track.firstElementChild);
  offset=0;render();
  $('button',track.firstElementChild).focus({preventScroll:true});
 });
 render();
});
$$('[data-carousel]').forEach(root=>{
 const track=$('.carousel-track',root), viewport=$('.carousel-window',root), slides=$$('.carousel-slide',track), pause=$('[data-pause]',root), status=$('.carousel-status',root);
 let first=0, busy=false, manualPause=reducedMotion.matches||root.dataset.carousel==='accreditations', hovered=false, focused=false, visible=false, timer, finishTimer, pointerStart=null, dragged=false;
 const count=slides.length, isProjects=root.dataset.carousel==='projects', interval=isProjects?6500:4800;
 function shown(){return Number(getComputedStyle(root).getPropertyValue('--visible-slides'))||3}
 const grouped=root.dataset.carousel==='accreditations';
 if(grouped){
  status?.setAttribute('aria-label','Visible certificates');
  viewport.addEventListener('dragstart',event=>event.preventDefault());
  $('[data-prev]',root).setAttribute('aria-label','Previous certificates');
  $('[data-next]',root).setAttribute('aria-label','Next certificates');
 }
 let pageSize=0;
 function update(){
  const visibleCount=Math.min(count,shown());
  // Keep the current certificate on screen when the page size changes.
  if(grouped&&visibleCount&&!busy&&visibleCount!==pageSize){
   pageSize=visibleCount;
   const aligned=Math.min(Math.floor(first/visibleCount)*visibleCount,count-visibleCount);
   if(aligned!==first){
    track.prepend(...slides.slice(aligned,first));
    first=aligned;
   }
  }
  $$('.carousel-slide',track).forEach((s,i)=>{
   s.inert=i>=visibleCount;
   s.setAttribute('aria-hidden',String(s.inert));
  });
  if(status){
   const pad=n=>String(n).padStart(2,'0');
   const range=grouped&&visibleCount>1?pad(first+1)+'–'+pad(first+visibleCount):pad(first+1);
   const position=range+' / '+pad(count);
   if(status.textContent!==position)status.textContent=position;
  }
  if(pause){
   pause.textContent=manualPause?'▶':'Ⅱ';
   pause.setAttribute('aria-label',(manualPause?'Play':'Pause')+' '+(isProjects?'project':'accreditation')+' carousel');
   pause.setAttribute('aria-pressed',String(manualPause));
  }
  root.classList.toggle('is-paused',manualPause||hovered||focused||!visible||document.hidden||dialog.open);
 }
 function schedule(){clearTimeout(timer);update();if(!manualPause&&!hovered&&!focused&&visible&&!document.hidden&&!dialog.open)timer=setTimeout(()=>move(1,false),interval)}
 function move(direction,manual=true){
  if(busy||count<=1)return;
  if(manual)manualPause=true;
  clearTimeout(timer);
  const size=grouped?pageSize:1;
  if(count<=size)return;
  // A short last page shares the final card of the preceding page.
  const last=count-size;
  const next=direction>0
   ? (first===last?0:Math.min(first+size,last))
   : (first===0?last:Math.floor((first-1)/size)*size);
  const amount=(direction*(next-first)+count)%count;
  const step=track.firstElementChild.getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap||0);
  const offset='translateX(-'+(step*amount)+'px)';
  busy=true;
  const finish=()=>{
   clearTimeout(finishTimer);
   track.style.transition='none';
   if(direction>0)track.append(...Array.from(track.children).slice(0,amount));
   track.style.transform='translateX(0)';
   first=next;
   busy=false;
   schedule();
  };
  track.style.transition='none';
  if(direction<0)track.prepend(...Array.from(track.children).slice(-amount));
  if(reducedMotion.matches){finish();return}
  track.style.transform=direction<0?offset:'translateX(0)';
  void track.offsetWidth;
  track.style.transition='transform 700ms cubic-bezier(.22,.61,.36,1)';
  track.style.transform=direction>0?offset:'translateX(0)';
  finishTimer=setTimeout(finish,720);
 }
 $('[data-prev]',root).addEventListener('click',()=>move(-1));$('[data-next]',root).addEventListener('click',()=>move(1));if(pause)pause.addEventListener('click',()=>{manualPause=!manualPause;schedule()});
 viewport.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}});
 root.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){hovered=true;schedule()}});root.addEventListener('pointerleave',()=>{hovered=false;schedule()});
 root.addEventListener('focusin',e=>{focused=viewport.contains(e.target);schedule()});root.addEventListener('focusout',()=>requestAnimationFrame(()=>{focused=viewport.contains(document.activeElement);schedule()}));
 viewport.addEventListener('pointerdown',e=>{pointerStart={x:e.clientX,y:e.clientY};dragged=false});viewport.addEventListener('pointerup',e=>{if(!pointerStart)return;const dx=e.clientX-pointerStart.x,dy=e.clientY-pointerStart.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){dragged=true;move(dx<0?1:-1)}pointerStart=null});viewport.addEventListener('pointercancel',()=>pointerStart=null);viewport.addEventListener('click',e=>{if(dragged){e.preventDefault();e.stopPropagation();dragged=false}},true);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule()},{threshold:.2}).observe(root);
 new ResizeObserver(()=>{if(!busy)update()}).observe(viewport);
 document.addEventListener('visibilitychange',schedule);dialog.addEventListener('close',schedule);new MutationObserver(schedule).observe(dialog,{attributes:true,attributeFilter:['open']});reducedMotion.addEventListener('change',()=>{manualPause=reducedMotion.matches||root.dataset.carousel==='accreditations';schedule()});update();
});
const logoRows=$('.client-marquees');
if(logoRows){const updateLogos=()=>logoRows.classList.toggle('paused',reducedMotion.matches);reducedMotion.addEventListener('change',updateLogos);new IntersectionObserver(e=>logoRows.classList.toggle('offscreen',!e[0].isIntersecting)).observe(logoRows);document.addEventListener('visibilitychange',()=>logoRows.classList.toggle('page-hidden',document.hidden));updateLogos()}
const legacy=$('#legacy'),legacyImage=$('.legacy>img'),hero=$('.hero'),heroImage=$('.hero-bg');
if(!reducedMotion.matches){let frame=0;const sceneImages='.capability-spotlight>img';const queueScenes=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(hero&&heroImage){const top=hero.getBoundingClientRect().top;heroImage.style.setProperty('--hero-shift',`${Math.max(-110,Math.min(0,top*.14))}px`)}if(legacy&&legacyImage){const r=legacy.getBoundingClientRect(),progress=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));legacyImage.style.setProperty('--legacy-parallax',`${-progress*150}px`)}$$(sceneImages).forEach(img=>{const r=img.parentElement.getBoundingClientRect(),offset=innerHeight/2-(r.top+r.height/2);img.style.setProperty('--scene-shift',`${Math.max(-36,Math.min(36,offset*.055))}px`)})})};addEventListener('scroll',queueScenes,{passive:true});addEventListener('resize',queueScenes);reducedMotion.addEventListener('change',e=>{if(e.matches){heroImage?.style.removeProperty('--hero-shift');legacyImage?.style.removeProperty('--legacy-parallax');$$(sceneImages).forEach(img=>img.style.removeProperty('--scene-shift'))}else queueScenes()});queueScenes()}
if(!reducedMotion.matches&&'IntersectionObserver' in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});$$('.capability-spotlight,.capability-option').forEach((el,i)=>{el.classList.add('cinematic-reveal');el.style.setProperty('--reveal-delay',`${(i%5)*80}ms`);revealObserver.observe(el)})}

})();
