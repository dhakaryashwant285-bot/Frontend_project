document.addEventListener('DOMContentLoaded',()=>{
 const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
 const toast=(msg)=>{const t=$('#toast');if(!t)return;t.textContent=msg;t.classList.add('show');clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>t.classList.remove('show'),2400)};
 $('#menuToggle')?.addEventListener('click',()=>$('#mainNav')?.classList.toggle('open'));
 const savedTheme=localStorage.getItem('terrawatch-theme');if(savedTheme==='light')document.body.classList.add('light');
 $('#themeToggle')?.addEventListener('click',()=>{document.body.classList.toggle('light');localStorage.setItem('terrawatch-theme',document.body.classList.contains('light')?'light':'dark');toast('Display theme updated')});
 // Map layer controls
 $$('[data-toggle]').forEach(input=>input.addEventListener('change',()=>{const layer=$('.'+input.dataset.toggle);if(layer)layer.style.display=input.checked?'block':'none'}));
 $$('[data-info]').forEach(pin=>pin.addEventListener('click',()=>{const box=$('#mapInfo');if(box)box.textContent=pin.dataset.info}));
 // Alert filtering + search + review actions
 const alertCards=$$('.alert'), filterButtons=$$('#filters button');let activeFilter='all';
 function filterAlerts(){const term=($('#alertSearch')?.value||'').toLowerCase();alertCards.forEach(card=>{const matchesLevel=activeFilter==='all'||card.dataset.level===activeFilter;const matchesText=card.textContent.toLowerCase().includes(term);card.style.display=matchesLevel&&matchesText?'flex':'none'})}
 filterButtons.forEach(btn=>btn.addEventListener('click',()=>{filterButtons.forEach(b=>b.classList.remove('chosen'));btn.classList.add('chosen');activeFilter=btn.dataset.filter;filterAlerts()}));
 $('#alertSearch')?.addEventListener('input',filterAlerts);
 $$('.review').forEach(btn=>btn.addEventListener('click',()=>{btn.classList.toggle('done');const done=btn.classList.contains('done');btn.textContent=done?'✓ Reviewed':'Mark reviewed';btn.closest('.alert')?.classList.toggle('reviewed',done);toast(done?'Alert marked as reviewed':'Review status removed')}));
 $('#markAll')?.addEventListener('click',()=>{$$('.review').forEach(btn=>{btn.classList.add('done');btn.textContent='✓ Reviewed';btn.closest('.alert')?.classList.add('reviewed')});toast('All visible alerts marked reviewed')});
 // Preparedness checklist
 const checks=$$('#supplyList input[type=checkbox]');
 function updateChecklist(){const count=checks.filter(c=>c.checked).length;const label=$('#checkCount'),bar=$('#checkProgress');if(label)label.textContent=`${count} / ${checks.length} READY`;if(bar)bar.style.width=`${count/checks.length*100}%`}
 checks.forEach(c=>c.addEventListener('change',updateChecklist));
 $('#resetChecklist')?.addEventListener('click',()=>{checks.forEach(c=>c.checked=false);updateChecklist();toast('Checklist reset')});updateChecklist();
 // Dashboard chart range changes data visualization
 $('#chartRange')?.addEventListener('change',e=>{const sets={'7':[38,53,45,68,58,82,72],'30':[30,45,60,48,75,66,88],'90':[22,35,42,70,55,78,95]};const values=sets[e.target.value];$$('#activityBars div').forEach((bar,i)=>bar.style.height=values[i]+'%');toast(`Showing sample ${e.target.value}-day trend`)});
 // Downloadable text briefing
 $('#exportReport')?.addEventListener('click',()=>{const report=`TERRAWATCH — DISASTER MONITORING BRIEF\n27 November 2026 | Demonstration dataset\n\nACTIVE INCIDENTS: 12\nHIGH-RISK ZONES: 04\nTEAMS DEPLOYED: 28\nRESPONSE READINESS: 86%\n\nINCIDENT DISTRIBUTION\nFlood: 5\nWildfire: 3\nStorm: 2\nSeismic: 2\n\nREGIONAL WATCHLIST\nAssam — Flooding — High — Validate gauges and prepare evacuation routes.\nOdisha — Severe weather — High — Check shelters and official forecasts.\nUttarakhand — Landslide — Medium — Inspect slopes and vulnerable roads.\nMadhya Pradesh — Wildfire — Low — Ground-verify thermal signals.\n\nDISCLAIMER: Fictional sample data from an educational front-end prototype. Not for emergency decisions.`;const blob=new Blob([report],{type:'text/plain'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='TerraWatch_Disaster_Brief.txt';a.click();URL.revokeObjectURL(url);toast('Briefing exported')});
 // Smooth page entry
 document.body.classList.add('ready');
});