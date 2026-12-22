document.querySelectorAll('.bes-machinery').forEach(widget => {
const root = widget.querySelector('.machine-register');
const machinery = JSON.parse(widget.querySelector('script[type="application/json"]').textContent);
if (!root) return;

  const total=item=>item.models.reduce((sum,model)=>sum+model[1],0);
  const groups=['All equipment', ...new Set(machinery.map(item => item.group))];
  const photoPath=file=>escapeHtml(file);
  const search=root.querySelector('#machine-search');
  const filterBox=root.querySelector('.machine-filters');
  const list=root.querySelector('#machine-category-list');
  const detail=root.querySelector('#machine-detail');
  let activeGroup='All equipment';
  let activeId=machinery.some(item=>item.id===location.hash.slice(1))?location.hash.slice(1):'excavator';
  let activePhoto=0;
  const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  // Share the desktop filter state and keep the native pickers mounted for keyboard focus.
  const mobileFilters=document.createElement('div');
  mobileFilters.className='machine-pickers';
  filterBox.after(mobileFilters);
  function picker(label){
    const field=document.createElement('label');
    field.textContent=label;
    const value=document.createElement('span');
    value.setAttribute('aria-hidden','true');
    const select=document.createElement('select');
    field.append(value,select);
    mobileFilters.append(field);
    return {select,value};
  }
  const groupPicker=picker('Group');
  const categoryPicker=picker('Category');
  groups.forEach(group=>groupPicker.select.add(new Option(group,group)));

  function syncPickers(items){
    groupPicker.select.value=activeGroup;
    groupPicker.value.textContent=activeGroup;
    categoryPicker.select.replaceChildren(...items.map(item=>new Option(item.name+' ('+total(item)+')',item.id)));
    categoryPicker.select.disabled=!items.length;
    categoryPicker.select.value=activeId;
    categoryPicker.value.textContent=items.find(item=>item.id===activeId)?.name || 'No matches';
  }

  function visibleItems(){const term=search.value.trim().toLocaleLowerCase();return machinery.filter(item=>(activeGroup==='All equipment'||item.group===activeGroup)&&(!term||item.name.toLocaleLowerCase().includes(term)||item.group.toLocaleLowerCase().includes(term)||item.models.some(model=>model[0].toLocaleLowerCase().includes(term))))}
  function renderFilters(){filterBox.innerHTML=groups.map(group=>`<button type="button" class="machine-filter ${group===activeGroup?'is-active':''}" data-group="${escapeHtml(group)}" aria-pressed="${group===activeGroup}">${escapeHtml(group)}</button>`).join('')}
  function renderList(items){list.innerHTML=items.map(item=>`<button type="button" class="machine-category ${item.id===activeId?'is-active':''}" data-id="${item.id}" aria-current="${item.id===activeId?'true':'false'}"><span class="machine-category-name">${escapeHtml(item.name)}</span><span class="machine-category-qty">${total(item)} <small>${total(item)===1?'unit':'units'}</small></span></button>`).join('')}
  function renderDetail(item){
    if(!item){detail.innerHTML='<div class="machine-empty"><span>NO MATCHES</span><h3>No equipment found.</h3><p>Try a different model, brand or equipment type.</p><button type="button" id="machine-clear">Clear search and filters <span aria-hidden="true">↗</span></button></div>';return}
    const term=search.value.trim().toLocaleLowerCase();
    const matchingModels=term&&!item.name.toLocaleLowerCase().includes(term)&&!item.group.toLocaleLowerCase().includes(term)?item.models.filter(model=>model[0].toLocaleLowerCase().includes(term)):item.models;
    const images=item.photos||[];
    const selected=images[Math.min(activePhoto,images.length-1)];
    detail.innerHTML=`<div class="machine-detail-top"><div><p class="machine-detail-group">${escapeHtml(item.group)} / EQUIPMENT</p><h3>${escapeHtml(item.name)}</h3></div><span class="machine-units">${total(item)} ${total(item)===1?'unit':'units'}</span></div>${selected?`<div class="machine-photo"><figure class="machine-photo-stage"><img src="${photoPath(selected[0])}" alt="${escapeHtml(selected[1])}" loading="lazy"><figcaption class="machine-photo-note">Images are for illustration purposes only and may differ from the actual machine.</figcaption></figure>${images.length>1?`<div class="machine-photo-choices" aria-label="Equipment images">${images.map((photo,i)=>`<button type="button" class="machine-photo-choice ${i===activePhoto?'is-active':''}" data-photo="${i}" aria-label="Show ${escapeHtml(photo[1])}" aria-pressed="${i===activePhoto}"><img src="${photoPath(photo[0])}" alt="" loading="lazy"></button>`).join('')}</div>`:''}</div>`:`<div class="machine-photo-unavailable"><span>PLANT & MACHINERY</span><strong>${escapeHtml(item.name)}</strong><span>MODEL REGISTER BELOW <i aria-hidden="true">↘</i></span></div>`}<div class="machine-models-heading"><span>MODEL REGISTER</span><span>${matchingModels.length} ${matchingModels.length===1?'MODEL':'MODELS'}</span></div><div class="machine-models">${matchingModels.map(model=>`<div class="machine-model"><span>${escapeHtml(model[0])}</span><strong>${model[1]} <small>${model[1]===1?'unit':'units'}</small></strong></div>`).join('')}</div>`;

  }
  function render(){const items=visibleItems();if(items.length&&!items.some(item=>item.id===activeId)){activeId=items[0].id;activePhoto=0}renderFilters();renderList(items);syncPickers(items);renderDetail(items.find(item=>item.id===activeId))}
  function chooseGroup(group){
    activeGroup=group;
    render();
  }
  function chooseCategory(id){
    activeId=id;
    activePhoto=0;
    history.replaceState(null,'','#'+id);
    render();
  }
  groupPicker.select.addEventListener('change',()=>chooseGroup(groupPicker.select.value));
  categoryPicker.select.addEventListener('change',()=>chooseCategory(categoryPicker.select.value));
  filterBox.addEventListener('click',event=>{
    const button=event.target.closest('[data-group]');
    if(button)chooseGroup(button.dataset.group);
  });
  list.addEventListener('click',event=>{
    const button=event.target.closest('[data-id]');
    if(!button)return;
    chooseCategory(button.dataset.id);
    const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;const headerOffset=(document.querySelector('.site-header')?.getBoundingClientRect().height || 0)+24;if(window.siteLenis)window.siteLenis.scrollTo(detail,{offset:-headerOffset,immediate:reducedMotion});else window.scrollTo({top:detail.getBoundingClientRect().top+window.scrollY-headerOffset,behavior:reducedMotion?'instant':'smooth'})});
  detail.addEventListener('click',event=>{const choice=event.target.closest('[data-photo]');if(choice){activePhoto=Number(choice.dataset.photo);renderDetail(machinery.find(item=>item.id===activeId))}if(event.target.closest('#machine-clear')){search.value='';activeGroup='All equipment';activeId='excavator';activePhoto=0;render();search.focus()}});
  search.addEventListener('input',render);
  document.addEventListener('keydown',event=>{if(event.key==='/'&&!/input|textarea|select/i.test(document.activeElement?.tagName)){event.preventDefault();search.focus()}});
  addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(machinery.some(item=>item.id===id)){activeId=id;activePhoto=0;activeGroup='All equipment';search.value='';render()}});
  render();

});
