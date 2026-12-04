'use strict';
// All three project workspaces are isolated in memory. No browser storage or backend.
const sampleStatusDate='2026-12-04';
let activeProjectId='design',workflowTab=null;
const projectDefinitions=[
 {id:'design',name:'Riverside Tower',code:'PRJ–2026–014',prefix:'RT',avatar:'R',type:'Design Consultancy',stage:'Mixed-use · Stage 4 · Technical design',preview:'sample-design.svg',tagline:'From design intent to coordinated approval.',focus:'Design calculations · Specifications · Drawing approval · Milestone sign-off',workflow:'Design consultancy projects focus on design calculation, design specification, drawing approval and design milestone sign-off.',modules:['milestones']},
 {id:'design-build',name:'Harbour Exchange',code:'PRJ–2026–022',prefix:'HX',avatar:'H',type:'Design–Build',stage:'Commercial hub · Design development + construction',preview:'sample-design-build.svg',tagline:'One team. Design through delivery.',focus:'Design + construction · Procurement packages · Delivery milestones',workflow:'Design–Build combines design and construction workflows, procurement and delivery milestones.',modules:['procurement','phases']},
 {id:'build',name:'Civic Library',code:'PRJ–2026–031',prefix:'CL',avatar:'C',type:'Build Only',stage:'Public building · Client-issued design · Site execution',preview:'sample-build.svg',tagline:'Build from approved information. Resolve site changes.',focus:'RFIs · Variation Orders (VOs) · BOQ verification',workflow:'Build Only uses client-issued baseline drawings and contractor shop drawings, with RFIs, VOs and BOQ verification.',modules:['rfis','variations','boq']}
];
const workspaces={};
const originalDocuments=JSON.parse(JSON.stringify(docs));
const originalActivity=JSON.parse(JSON.stringify(activity));
const originalTransmittals=JSON.parse(JSON.stringify(transmittals));
const activeProject=()=>workspaces[activeProjectId];
function buildSampleDocumentSet(project){
 const list=JSON.parse(JSON.stringify(originalDocuments));
 for(const d of list){d.id=project.id+'-'+d.id;d.number=d.number.replace(/^RT-/,project.prefix+'-');d.external=false;}
 if(project.id==='design'){
  list[1].title='Architectural design specification';list[1].format='PDF';
  list[2].title='Level 04 — Structural design calculations';list[2].format='PDF';
  list[6].title='Fire & life-safety design specification';
 }
 if(project.id==='design-build'){
  const titles=['Level 05 — Design development plan','Facade design & specification','Foundation — Construction release','Level 05 — Electrical coordination','Steel connection — Design review','Plant room — Combined services','Facade — Approved shop drawing','Level 02 — General arrangement','Steel frame — Erection drawing','Federated construction model','Level 02 — General arrangement','Steel frame — Preliminary connection study'];
  list.forEach((d,i)=>d.title=titles[i]);
  for(const index of [2,6,9]){const d=list[index];d.state='published';d.status='A1';d.revision='C01';d.locked=true;d.checked=true;d.coordinated=true;d.approvedBy='Taylor Brooks';}
  list[2].format='PDF';list[6].format='PDF';
 }
 if(project.id==='build'){
  const titles=['Joinery — Contractor shop drawing','Inspection & test plan','Stair reinforcement — Shop drawing','Lighting — Contractor shop drawing','Canopy steel — Shop drawing review','Fire services — Contractor coordination','Joinery — Approved shop drawing','Client GA — Level 02 baseline','Client foundation — Approved baseline','Client services — Approved baseline','Client GA — Superseded baseline','Client foundation — Superseded preliminary'];
  list.forEach((d,i)=>d.title=titles[i]);
  list[1].state='shared';list[1].status='S2';list[1].checked=true;list[1].coordinated=true;list[1].format='PDF';
  list[6].state='published';list[6].status='A1';list[6].revision='C01';list[6].locked=true;list[6].checked=true;list[6].coordinated=true;list[6].approvedBy='Taylor Brooks';
  list[9].discipline='MEP';list[9].status='A1';
  for(const i of [7,8,9,10,11]){list[i].external=true;list[i].owner='Client Design Team';list[i].format='PDF';}
  for(const i of [0,2,3,4,5])list[i].format='PDF';
 }
 for(const d of list){d.history=[{revision:d.revision,state:d.state,status:d.status,time:d.updated,by:d.external?'Client Design Team':d.state==='published'?'Taylor Brooks':d.owner,note:d.external?'Client-issued sample baseline; read-only to the contractor.':d.state==='published'?'Approved sample issue.':d.state==='archived'?'Superseded sample revision retained.':'Illustrative project record.'}];}
 return list;
}
const trackers={
 design:{milestones:[
  {id:'RT-MS-01',title:'Concept design sign-off',owner:'Project Approver',due:'2026-10-16',status:'Signed off',note:'Sample client concept acceptance recorded.',linked:'design-d08'},
  {id:'RT-MS-02',title:'Schematic design sign-off',owner:'Project Approver',due:'2026-11-06',status:'Signed off',note:'Sample multidisciplinary schematic approved.',linked:'design-d08'},
  {id:'RT-MS-03',title:'Detailed design & calculations review',owner:'BIM Coordinator',due:'2026-12-11',status:'In review',note:'Coordinate calculations and specifications before formal gate approval.',linked:'design-d03'},
  {id:'RT-MS-04',title:'Construction drawing package sign-off',owner:'Project Approver',due:'2026-12-18',status:'Pending',note:'Next package gate; not a live programme.',linked:'design-d01'}]},
 'design-build':{procurement:[
  {id:'HX-PK-01',title:'Structural steel package',owner:'Procurement Team',supplier:'Sample Steelworks',due:'2026-12-08',status:'Ordered',note:'Order placed against approved erection design.',linked:'design-build-d09'},
  {id:'HX-PK-02',title:'Facade glazing package',owner:'Facade Lead',supplier:'Sample Glazing Co.',due:'2026-12-14',status:'Pending',note:'Await final technical procurement release.',linked:'design-build-d07'},
  {id:'HX-PK-03',title:'HVAC plant package',owner:'MEP Lead',supplier:'Sample Mechanical',due:'2026-12-02',status:'Delivered',note:'Received; acceptance inspection remains outstanding.',linked:'design-build-d06'}],phases:[
  {id:'HX-PH-01',title:'Design development & coordination',owner:'Design Manager',due:'2026-12-11',status:'In progress',note:'Continuing design releases for upper floors.',linked:'design-build-d01'},
  {id:'HX-PH-02',title:'Foundation construction',owner:'Site Team',due:'2026-12-09',status:'Complete',note:'Sample foundation phase completion recorded.',linked:'design-build-d03'},
  {id:'HX-PH-03',title:'Steel frame erection',owner:'Site Team',due:'2026-12-23',status:'In progress',note:'Proceed only on current published drawings.',linked:'design-build-d09'},
  {id:'HX-PH-04',title:'Systems testing & client handover',owner:'Delivery Manager',due:'2027-03-19',status:'Planned',note:'Future sample delivery milestone.',linked:'design-build-d10'}]},
 build:{rfis:[
  {id:'CL-RFI-001',title:'Clarify canopy connection to existing wall',owner:'Site Engineer',due:'2026-12-07',status:'Open',note:'Site query issued to the client design team.',linked:'build-d05'},
  {id:'CL-RFI-002',title:'Confirm revised services penetration',owner:'MEP Engineer',due:'2026-12-03',status:'Answered',note:'Sample design response received; site closure confirmation pending.',linked:'build-d10'},
  {id:'CL-RFI-003',title:'Confirm pile cap founding level',owner:'Site Engineer',due:'2026-11-30',status:'Closed',note:'Clarification incorporated into the approved baseline.',linked:'build-d09'}],variations:[
  {id:'CL-VO-001',title:'Additional canopy support steel',owner:'Quantity Surveyor',due:'2026-12-10',status:'Draft',note:'Scope being assessed; no price or contractual approval assumed.',linked:'build-d05'},
  {id:'CL-VO-002',title:'Revised joinery finish',owner:'Contract Administrator',due:'2026-12-12',status:'Submitted',note:'Sample variation submitted for client decision.',linked:'build-d07'},
  {id:'CL-VO-003',title:'Client-requested services relocation',owner:'Project Approver',due:'2026-12-01',status:'Approved',note:'Illustrative approved scope; not an instruction to build.',linked:'build-d10'}],boq:[
  {id:'CL-BQ-001',title:'Concrete to foundation pile caps',owner:'Quantity Surveyor',due:'2026-12-08',status:'Pending',contractQty:120,measuredQty:128,unit:'m³',note:'8 m³ discrepancy requires reconciliation.',linked:'build-d09'},
  {id:'CL-BQ-002',title:'Joinery wall lining area',owner:'Quantity Surveyor',due:'2026-12-08',status:'Pending',contractQty:340,measuredQty:340,unit:'m²',note:'Sample measured quantity matches the BOQ.',linked:'build-d07'},
  {id:'CL-BQ-003',title:'Lighting fixture count',owner:'Quantity Surveyor',due:'2026-12-08',status:'Discrepancy flagged',contractQty:96,measuredQty:102,unit:'nr',note:'6 additional fittings flagged for scope confirmation.',linked:'build-d10'}]}
};
for(const def of projectDefinitions){
 const projectDocs=buildSampleDocumentSet(def);
 const projectIssues=projectDocs.filter(d=>d.state==='published').map((d,i)=>({id:`${def.prefix}-TR-2026-${String(i+1).padStart(3,'0')}`,number:d.number,title:d.title,revision:d.revision,status:d.status,by:d.external?'Client Design Team':'Taylor Brooks',time:d.updated,note:d.external?'Client-issued baseline reference. Verify current issue before construction.':'Illustrative approved project issue.'})).sort((a,b)=>new Date(b.time)-new Date(a.time));
 workspaces[def.id]={...def,docs:projectDocs,transmittals:projectIssues,activity:projectDocs.filter(d=>['shared','published','archived'].includes(d.state)).slice(0,5).map(d=>({text:`${d.owner} recorded ${d.title} (${d.revision}) in ${stateName(d.state)}.`,time:d.updated,state:d.state,status:d.status,discipline:d.discipline,kind:d.state==='published'?'Published':d.state==='archived'?'Archived':'Shared'})),trackers:JSON.parse(JSON.stringify(trackers[def.id]))};
}
function saveActiveWorkspace(){if(!activeProject())return;activeProject().docs=docs;activeProject().activity=activity;activeProject().transmittals=transmittals;}
function switchProject(id){
 if(!workspaces[id])return;
 for(const dialog of document.querySelectorAll('dialog[open]'))dialog.close();
 saveActiveWorkspace();activeProjectId=id;
 docs=activeProject().docs;activity=activeProject().activity;transmittals=activeProject().transmittals;
 dashboardDiscipline='all';stateFilter='all';workflowTab=null;clearFilters(false);view='dashboard';render();window.scrollTo({top:0,behavior:'auto'});
 // Active workspace is already confirmed by selected cards and project headings.
 $('toast').classList.remove('visible');
}
function renderProjectChrome(){
 const project=activeProject();if(!project)return;
 $('sidebarProjectName').textContent=project.name;$('sidebarProjectCode').textContent=project.type.toUpperCase();$('projectAvatar').textContent=project.avatar;
 $('breadcrumbProject').textContent=project.name;$('contextProjectName').textContent=project.name;$('contextProjectStage').textContent=project.stage;
 $('sampleProjectStrip').innerHTML=projectDefinitions.map(p=>`<button class="sample-project-card ${p.id===project.id?'selected':''}" data-project="${p.id}" aria-pressed="${p.id===project.id}"><span class="sample-project-type">${esc(p.type)}</span><b>${esc(p.name)}</b><span class="sample-project-focus">${esc(p.focus)}</span><span class="sample-project-open">${p.id===project.id?'Active workspace':'Open sample project'} ${dashboardIcon('arrow')}</span></button>`).join('');
 $('sampleProjectStrip').hidden=view!=='dashboard';
}
function openProjectSelector(){
 $('projectSelectCards').innerHTML=projectDefinitions.map(p=>`<button class="project-choice ${activeProjectId===p.id?'selected':''}" data-project="${p.id}"><span class="project-choice-avatar">${p.avatar}</span><span><small>${esc(p.type)} · ${esc(p.code)}</small><b>${esc(p.name)}</b><p>${esc(p.workflow)}</p></span><span>${dashboardIcon('arrow')}</span></button>`).join('');
 $('projectSelectDialog').showModal();
}
const moduleTitles={milestones:'Design milestone sign-off',procurement:'Procurement packages',phases:'Construction & delivery milestones',rfis:'Requests for Information (RFIs)',variations:'Variation Orders (VOs)',boq:'BOQ quantity verification'};
const moduleDescriptions={milestones:'Design gates keep calculations, specifications and drawing releases aligned. Milestone sign-off is separate from formal document publication.',procurement:'Track package release, delivery and acceptance alongside current approved design information.',phases:'Design development and construction run in parallel. Phase status is an illustrative categorical tracker—not a physical-progress percentage.',rfis:'Resolve site questions against client-issued information. An answered RFI remains open for closure confirmation.',variations:'Control scope changes through submission and approval. No variation prices, valuation or real contractual authority is included.',boq:'Compare contract and sample measured quantities in the same unit. Exact matching quantities may be verified; mismatches must be flagged and reconciled.'};
function workflowSnapshot(){
 return {scope:'Active project, all disciplines, shared illustrative tracker metadata. Independent of document role/discipline filters.',sampleStatusDate,trackers:activeProject().trackers};
}
function projectOperationsMetrics(){
 const t=activeProject().trackers;
 if(activeProjectId==='design')return [{label:'Design gates signed off',value:t.milestones.filter(i=>i.status==='Signed off').length,total:t.milestones.length,module:'milestones'},{label:'Gates in review',value:t.milestones.filter(i=>i.status==='In review').length,module:'milestones'}];
 if(activeProjectId==='design-build')return [{label:'Packages awaiting acceptance',value:t.procurement.filter(i=>i.status!=='Accepted').length,module:'procurement'},{label:'Delivery phases complete',value:t.phases.filter(i=>i.status==='Complete').length,total:t.phases.length,module:'phases'}];
 return [{label:'RFIs awaiting closure',value:t.rfis.filter(i=>i.status!=='Closed').length,module:'rfis'},{label:'VOs awaiting approval',value:t.variations.filter(i=>i.status!=='Approved').length,module:'variations'},{label:'BOQ discrepancies',value:t.boq.filter(i=>i.contractQty!==i.measuredQty).length,module:'boq'}];
}
function renderProjectOperations(){
 const project=activeProject();if(!project||!$('projectDashboard'))return;
 $('projectOperations')?.remove();
 const panel=document.createElement('section');panel.id='projectOperations';panel.className='panel project-operations';
 panel.innerHTML=`<div class="panel-heading"><div><div class="dash-overline">${esc(project.type.toUpperCase())} / DELIVERY WORKFLOW</div><h2>${esc(project.tagline)}</h2><p>${esc(project.workflow)}</p></div><span class="tracker-scope">Project-wide sample · ${sampleStatusDate}</span></div><div class="operations-metrics">${projectOperationsMetrics().map(m=>`<button data-workflow-module="${m.module}" class="operations-metric"><span>${esc(m.label)}</span><b>${m.value}${m.total?`<small>/ ${m.total}</small>`:''}</b><span>Open ${esc(moduleTitles[m.module].toLowerCase())} ${dashboardIcon('arrow')}</span></button>`).join('')}</div><div class="operations-links">${project.modules.map(m=>`<button data-workflow-module="${m}" class="button secondary">${esc(moduleTitles[m])} ${dashboardIcon('arrow')}</button>`).join('')}</div><p class="operations-footnote">Delivery tracker counts use shared illustrative metadata for this project, across all disciplines. The document filters below do not alter these project-wide counts. Tracker actions do not authorize construction or replace document approval.</p>`;
 const hero=$('projectDashboard').querySelector('.dashboard-hero');hero.insertAdjacentElement('afterend',panel);
}
function nextWorkflowAction(module,item){
 if(module==='milestones'){
  if(item.status==='Pending'&&role==='coordinator')return {next:'In review',label:'Send milestone for review'};
  if(item.status==='In review'&&role==='approver')return {next:'Signed off',label:'Record milestone sign-off'};
 }
 if(module==='procurement'&&['coordinator','controller','approver'].includes(role)){
  const next={Pending:'Ordered',Ordered:'Delivered',Delivered:'Accepted'}[item.status];if(next)return {next,label:`Record as ${next.toLowerCase()}`};
 }
 if(module==='phases'&&['coordinator','site','approver'].includes(role)){
  const next={Planned:'In progress','In progress':'Complete'}[item.status];if(next)return {next,label:`Record phase ${next.toLowerCase()}`};
 }
 if(module==='rfis'){
  if(item.status==='Open'&&['coordinator','approver'].includes(role))return {next:'Answered',label:'Record design response'};
  if(item.status==='Answered'&&role==='approver')return {next:'Closed',label:'Confirm RFI closure'};
 }
 if(module==='variations'){
  if(item.status==='Draft'&&['coordinator','controller','qs'].includes(role))return {next:'Submitted',label:'Submit variation for approval'};
  if(item.status==='Submitted'&&role==='approver')return {next:'Approved',label:'Record variation approval'};
 }
 if(module==='boq'&&item.status==='Pending'&&['qs','coordinator','approver'].includes(role))return item.contractQty===item.measuredQty?{next:'Verified',label:'Verify matching quantity'}:{next:'Discrepancy flagged',label:'Flag quantity discrepancy'};
 return null;
}
function trackerStatusClass(status){return ['Signed off','Accepted','Complete','Closed','Approved','Verified'].includes(status)?'published':['Discrepancy flagged','Open','Draft','Pending','Planned'].includes(status)?'wip':'shared';}
function linkedDrawingHTML(item){
 const doc=docs.find(d=>d.id===item.linked);
 return doc&&canView(doc)?`<button class="text-button" data-workflow-doc="${doc.id}">Open drawing ${esc(doc.number)} ${dashboardIcon('arrow')}</button>`:'<span class="restricted-link">Linked drawing not accessible in this role</span>';
}
function openProjectWorkflow(module=activeProject().modules[0]){
 if(!activeProject().modules.includes(module))module=activeProject().modules[0];workflowTab=module;renderWorkflowDialog();if(!$('workflowDialog').open)$('workflowDialog').showModal();
}
function renderWorkflowDialog(){
 const project=activeProject(),module=workflowTab||project.modules[0],items=project.trackers[module];
 $('workflowContent').innerHTML=`<div class="workflow-header"><div><div class="eyebrow">${esc(project.name)} · ${esc(project.type)}</div><h2 id="workflowTitle">${esc(moduleTitles[module])}</h2><p>${esc(moduleDescriptions[module])}</p></div><button class="icon-btn" data-close="workflowDialog" aria-label="Close workflow tracker">×</button></div><div class="workflow-tabs" role="group" aria-label="Project tracker modules">${project.modules.map(m=>`<button data-workflow-tab="${m}" class="button ${m===module?'primary':'secondary'}" aria-pressed="${m===module}">${esc(moduleTitles[m])}</button>`).join('')}</div><div class="workflow-context">${items.length} project-wide sample records · View as ${esc(r().title)} · Sample status date ${sampleStatusDate}. Shared tracker metadata is visible to all simulated project roles.</div><div class="tracker-items">${items.map(item=>{
 const action=nextWorkflowAction(module,item);const diff=module==='boq'?item.measuredQty-item.contractQty:null;
 const qty=module==='boq'?`<div class="boq-comparison"><div><small>BOQ / contract</small><b>${item.contractQty} ${esc(item.unit)}</b></div><div><small>Sample measured</small><b>${item.measuredQty} ${esc(item.unit)}</b></div><div><small>Difference</small><b class="${diff?'quantity-mismatch':''}">${diff>0?'+':''}${diff} ${esc(item.unit)}</b></div></div>`:'';
 return `<article class="tracker-item" data-tracker-item="${esc(item.id)}"><div class="tracker-item-heading"><div><small>${esc(item.id)} · Due ${esc(item.due)}</small><h3>${esc(item.title)}</h3></div><span class="state-badge ${trackerStatusClass(item.status)}">${esc(item.status)}</span></div><div class="tracker-item-meta">Owner: ${esc(item.owner)}${item.supplier?` · Supplier: ${esc(item.supplier)}`:''}</div>${qty}<p class="tracker-item-note">${esc(item.note)}</p><div class="tracker-linked-drawing">${linkedDrawingHTML(item)}</div>${item.history?.length?`<details class="tracker-history"><summary>Session history (${item.history.length})</summary>${item.history.map(h=>`<p><b>${esc(h.by)}</b> · ${esc(h.status)} · ${dateFull(h.time)}<br>${esc(h.note)}</p>`).join('')}</details>`:''}${action?`<div class="tracker-update"><label for="note-${esc(item.id)}">${module==='rfis'&&action.next==='Answered'?'Design response':'Action / sign-off note'} (required)</label><textarea id="note-${esc(item.id)}" maxlength="500" placeholder="Record the scope and basis of this sample action…"></textarea><button class="button primary" data-workflow-action="${esc(item.id)}">${esc(action.label)}</button></div>`:`<p class="tracker-permission">${['Signed off','Accepted','Complete','Closed','Approved','Verified','Discrepancy flagged'].includes(item.status)?'Recorded sample status. No further action in this demonstration.':'Switch to the appropriate Coordinator, Approver, QS, Controller or Site role for the next workflow action.'}</p>`}</article>`;
 }).join('')}</div><div class="workflow-footer">Illustrative project records only. Required notes simulate decisions, not legally signed approvals. All project updates are retained in memory until reload.</div>`;
 if(typeof addWorkflowStaffAssignments==='function')addWorkflowStaffAssignments();
}
function updateWorkflowItem(id){
 const module=workflowTab,item=activeProject().trackers[module]?.find(i=>i.id===id);if(!item)return;
 const action=nextWorkflowAction(module,item);if(!action)return notify('This role cannot perform the next tracker action.');
 const note=$('note-'+id).value.trim();if(!note)return notify('Please enter an action or sign-off note.');
 item.status=action.next;item.note=note;item.history=item.history||[];item.history.push({status:item.status,note,by:r().name,staffId:r().staffId||null,time:now()});
 activity.unshift({staffId:r().staffId||null,text:`${r().name} recorded ${id} as ${item.status}: ${note}`,time:now(),state:'shared',status:'S2',discipline:'Architecture',kind:'Checked'});
 saveActiveWorkspace();render();renderWorkflowDialog();notify(`${id}: ${item.status}`);
}
$('projectSwitchBtn').addEventListener('click',openProjectSelector);
$('sampleProjectStrip').addEventListener('click',e=>{const button=e.target.closest('[data-project]');if(button)switchProject(button.dataset.project);});
$('projectSelectCards').addEventListener('click',e=>{const button=e.target.closest('[data-project]');if(button)switchProject(button.dataset.project);});
$('projectDashboard').addEventListener('click',e=>{const button=e.target.closest('[data-workflow-module]');if(button)openProjectWorkflow(button.dataset.workflowModule);});
$('workflowDialog').addEventListener('click',e=>{const tab=e.target.closest('[data-workflow-tab]');if(tab)openProjectWorkflow(tab.dataset.workflowTab);const action=e.target.closest('[data-workflow-action]');if(action)updateWorkflowItem(action.dataset.workflowAction);const link=e.target.closest('[data-workflow-doc]');if(link){$('workflowDialog').close();openDocument(link.dataset.workflowDoc);}});
// Bind the initial workspace without saving the original single-project fallback data.
docs=activeProject().docs;activity=activeProject().activity;transmittals=activeProject().transmittals;render();
