'use strict';
// Staff roster transcribed from the supplied image. Demo roles are not job titles.
const staffRoster=[
 {id:'S0037',name:'PREAP TitSopheak',sex:'M',position:'Deputy Head of Technical Department',group:'Ungrouped (source)'},
 {id:'S0114',name:'THACH Chitaproum',sex:'M',position:'Deputy Head of Technical Department',group:'Ungrouped (source)'},
 {id:'S0759',name:'HONG Sovannara',sex:'M',position:'Architectural Manager',group:'Architect'},
 {id:'S0798',name:'CHENG Sopina',sex:'F',position:'Architect',group:'Architect'},
 {id:'S0939',name:'NING Noren',sex:'M',position:'Junior Architect',group:'Architect'},
 {id:'S0004',name:'KIM Sovathana',sex:'M',position:'QS Manager',group:'QS'},
 {id:'S0179',name:'HAN Sovandy',sex:'M',position:'Senior Quantity Surveyor',group:'QS'},
 {id:'S0906',name:'PICH Norin',sex:'M',position:'Environmental Engineer',group:'QS'},
 {id:'S0316',name:'SON Reaksmey',sex:'M',position:'Senior Structural Design Engineer',group:'Structure'},
 {id:'S0900',name:'POK Vichet',sex:'M',position:'Structural Design Engineer',group:'Structure'},
 {id:'S0682',name:'Pheng Longheang',sex:'M',position:'MEP Design Manager',group:'MEP'}
];
const defaultStaffRoles={S0037:'approver',S0114:'controller',S0759:'coordinator',S0798:'architecture',S0939:'architecture',S0004:'qs',S0179:'qs',S0906:'site',S0316:'structure',S0900:'structure',S0682:'mep'};
let selectedStaffId='S0759',staffLastProjectId=activeProjectId,staffSearch='',staffGroup='all';
const staffById=id=>staffRoster.find(s=>s.id===id);
const roleName=id=>roles[id]?.title||id;
const activeMembership=id=>activeProject().staffMembership?.find(m=>m.staffId===id&&m.active);
const activeTeam=()=>activeProject().staffMembership.filter(m=>m.active);
function currentStaffProfile(){
 const member=activeMembership(selectedStaffId),staff=staffById(selectedStaffId);
 if(!member||!staff)return roles[role];
 return {...roles[member.role],name:staff.name,staffId:staff.id,position:staff.position,title:`${roleName(member.role)} · Demo role`};
}
function synchronizeStaffRole(){
 if(!activeProject().staffMembership)return;
 if(staffLastProjectId!==activeProjectId){staffLastProjectId=activeProjectId;if(!activeMembership(selectedStaffId))selectedStaffId=(activeTeam().find(m=>m.role==='coordinator')||activeTeam()[0]).staffId;role=activeMembership(selectedStaffId).role;}
 const current=activeMembership(selectedStaffId);
 if(current&&current.role===role)return;
 const next=activeTeam().find(m=>m.role===role);
 if(next)selectedStaffId=next.staffId;else if(current)role=current.role;
 $('roleSelect').value=role;
}
function chooseStaff(id){
 const member=activeMembership(id);if(!member)return notify('This staff member is not assigned to the current project team.');
 selectedStaffId=id;role=member.role;$('roleSelect').value=role;
 for(const d of document.querySelectorAll('dialog[open]'))d.close();
 if(view==='archive'&&!r().archive){view='dashboard';stateFilter='all';}
 render();
}
function ownerIdFromName(name){return staffRoster.find(s=>s.name===name)?.id||null;}
function authorDiscipline(roleId){return roles[roleId]?.discipline||null;}
function canManageAssignments(){return ['coordinator','approver','controller'].includes(role);}
function staffDocumentCount(id){return docs.filter(d=>canView(d)&&d.ownerStaffId===id).length;}
function staffTrackerCount(id){return Object.values(activeProject().trackers).flat().filter(i=>i.ownerStaffId===id).length;}
function seededActorName(value){return ({'Jamie Davis':'HONG Sovannara','Taylor Brooks':'PREAP TitSopheak','Alex Morgan':'CHENG Sopina','Chris Lee':'SON Reaksmey','Sam Patel':'Pheng Longheang'})[value]||value;}
for(const project of Object.values(workspaces)){
 project.staffMembership=staffRoster.map(s=>({staffId:s.id,active:true,role:defaultStaffRoles[s.id]}));
 let architectureIndex=0,structureIndex=0;
 for(const doc of project.docs){
  if(!doc.external){
   const id=doc.discipline==='Architecture'?['S0798','S0939'][architectureIndex++%2]:doc.discipline==='Structure'?['S0316','S0900'][structureIndex++%2]:'S0682';doc.ownerStaffId=id;doc.owner=staffById(id).name;
  }else doc.ownerStaffId=null;
  if(doc.checkedBy){doc.checkedBy=staffById('S0759').name;doc.checkerStaffId='S0759';}
  if(doc.approvedBy){doc.approvedBy=doc.external?'Client Design Team':staffById('S0037').name;doc.approverStaffId=doc.external?null:'S0037';}
  for(const h of doc.history){h.by=doc.external?'Client Design Team':h.state==='published'?staffById('S0037').name:doc.owner;h.staffId=ownerIdFromName(h.by);}
 }
 for(const t of project.transmittals){t.by=seededActorName(t.by);t.approverStaffId=ownerIdFromName(t.by);}
 for(const a of project.activity){for(const old of ['Alex Morgan','Chris Lee','Sam Patel','Jamie Davis','Taylor Brooks'])a.text=a.text.replaceAll(old,seededActorName(old));}
 for(const [module,items] of Object.entries(project.trackers))for(const [index,item] of items.entries()){
  let id='S0759';
  if(module==='milestones')id=item.status==='In review'?'S0759':'S0037';
  if(module==='procurement')id=['S0004','S0759','S0682'][index];
  if(module==='phases')id=['S0759','S0316','S0906','S0114'][index];
  if(module==='rfis')id=['S0900','S0682','S0316'][index];
  if(module==='variations')id=['S0004','S0179','S0037'][index];
  if(module==='boq')id=['S0004','S0179','S0004'][index];
  item.ownerStaffId=id;item.owner=staffById(id).name;
 }
}
function staffOptions(selectedId,discipline=null){return activeTeam().filter(m=>!discipline||authorDiscipline(m.role)===discipline).map(m=>{const s=staffById(m.staffId);return `<option value="${s.id}" ${s.id===selectedId?'selected':''}>${esc(s.name)} · ${s.id}</option>`;}).join('');}
function addDashboardStaffSelector(){
 if(!$('projectDashboard').querySelector('.dash-controls'))return;
 $('dashboardStaffSelector')?.remove();const label=document.createElement('label');label.id='dashboardStaffSelector';label.innerHTML=`Staff<select id="dashStaff" aria-label="Dashboard staff member">${staffOptions(selectedStaffId)}</select>`;
 $('projectDashboard').querySelector('.dash-controls').append(label);
}
function renderStaffUI(){
 const isStaff=view==='staff';$('staffDirectory').hidden=!isStaff;
 if(isStaff){document.querySelector('.main-grid').hidden=true;document.querySelector('.context-bar').hidden=true;$('lifecycle').hidden=true;$('roleNotice').hidden=true;$('transmittalSection').hidden=true;$('exportBtn').textContent='↓ Export assignments';renderStaffDirectory();}
 $('staffActorBtn').textContent=staffById(selectedStaffId)?.name||'Staff';$('staffActorBtn').title=`${selectedStaffId} · ${staffById(selectedStaffId)?.position} · ${roleName(role)} (demo)`;
 const initials=(staffById(selectedStaffId)?.name||'Staff').split(' ').map(w=>w[0]).slice(0,2).join('');
 for(const avatar of document.querySelectorAll('.member>.avatar,.top-actions>.avatar'))avatar.textContent=initials;
 $('userRole').textContent=`${selectedStaffId} · ${roleName(role)} (demo)`;
 // The roster positions stay unchanged; availability of a persona follows project membership.
 for(const option of $('roleSelect').options)option.disabled=!activeTeam().some(m=>m.role===option.value);
 if(view==='dashboard')addDashboardStaffSelector();
}
function renderStaffDirectory(){
 const list=staffRoster.filter(s=>(staffGroup==='all'||s.group===staffGroup)&&(!staffSearch||[s.id,s.name,s.position,s.group].join(' ').toLowerCase().includes(staffSearch.toLowerCase())));
 $('staffDirectory').innerHTML=`<div class="panel staff-overview"><div><div class="dash-overline">SOURCE STAFF ROSTER / DEMO PROJECT ALLOCATION</div><h2>${staffRoster.length} staff. Three project teams.</h2><p>Names, IDs, sex and professional positions are from your staff list. Project participation, initial owners and permission roles below are illustrative demo assignments.</p></div><div class="staff-overview-stats"><b>${activeTeam().length}<small>on this project</small></b><b>${Object.values(activeProject().trackers).flat().length}<small>project tracker tasks</small></b></div></div><div class="staff-toolbar"><label class="staff-search-label">Search staff<input id="staffSearchInput" value="${esc(staffSearch)}" placeholder="Name, ID, position…" aria-label="Search staff"></label><label>Source group<select id="staffGroupFilter"><option value="all">All groups</option>${['Ungrouped (source)','Architect','QS','Structure','MEP'].map(g=>`<option ${g===staffGroup?'selected':''}>${esc(g)}</option>`).join('')}</select></label><div class="staff-current-project"><small>ACTIVE PROJECT</small><b>${esc(activeProject().name)}</b><span>${esc(activeProject().type)}</span></div></div><section class="panel staff-team-panel"><div class="panel-heading"><div><h2>Staff directory & project assignments</h2><p>Each project has its own team and demo permissions. The source position never changes.</p></div><button id="saveStaffTeam" class="button primary" ${!canManageAssignments()?'disabled':''}>Save project team</button></div><div class="table-scroll"><table class="staff-table"><thead><tr><th>Staff / ID</th><th>Sex</th><th>Source group / Position</th><th>On project</th><th>Demo permission role</th><th>Workload</th><th>Demo identity</th></tr></thead><tbody>${list.map(s=>{
 const m=activeProject().staffMembership.find(x=>x.staffId===s.id);return `<tr data-staff-row="${s.id}"><td><b>${esc(s.name)}</b><small>${s.id}</small></td><td>${s.sex}</td><td><span class="staff-source-group">${esc(s.group)}</span><p>${esc(s.position)}</p></td><td><input type="checkbox" class="team-membership" data-staff-id="${s.id}" aria-label="Assign ${esc(s.name)} to ${esc(activeProject().name)}" ${m.active?'checked':''} ${!canManageAssignments()?'disabled':''}></td><td><select class="team-role" data-staff-id="${s.id}" aria-label="Demo role for ${esc(s.name)}" ${!canManageAssignments()?'disabled':''}>${Object.keys(roles).map(id=>`<option value="${id}" ${id===m.role?'selected':''}>${esc(roleName(id))}</option>`).join('')}</select></td><td><b>${staffDocumentCount(s.id)}</b> visible docs<br><b>${staffTrackerCount(s.id)}</b> project tasks</td><td><button class="button secondary" data-act-staff="${s.id}" ${!m.active?'disabled':''}>${selectedStaffId===s.id?'Active identity':'Act as'}</button></td></tr>`;
 }).join('')}</tbody></table></div>${!list.length?'<p class="queue-empty">No matching staff members.</p>':''}<div class="staff-directory-note">Source list: ${staffRoster.length} staff. Document workloads include only records visible to the selected role (including Archive when authorized). Task workloads use all shared project tracker records. Filtering the directory does not clear hidden team assignments. Save changes before changing search/group filters.</div></section><div class="staff-assignment-notice"><b>Demo allocation, not confirmed duties.</b> The two Deputy Heads have no source group heading. PICH Norin remains an Environmental Engineer in the source QS group; the Site Team persona is only a simulated access choice. An owner assignment does not grant authority to approve or publish.</div>`;
}
function saveStaffTeam(){
 if(!canManageAssignments())return notify('Only Coordinator, Approver or Controller personas can manage the demo team.');
 const proposed=activeProject().staffMembership.map(m=>({...m}));
 for(const row of $('staffDirectory').querySelectorAll('[data-staff-row]')){const m=proposed.find(x=>x.staffId===row.dataset.staffRow);m.active=row.querySelector('.team-membership').checked;m.role=row.querySelector('.team-role').value;}
 if(!proposed.find(m=>m.staffId===selectedStaffId)?.active)return notify('The active identity cannot be removed from its project.');
 for(const m of proposed){
  if(!roles[m.role])return notify('Choose a valid demo role.');
  const owned=docs.filter(d=>d.ownerStaffId===m.staffId),tasks=Object.values(activeProject().trackers).flat().filter(i=>i.ownerStaffId===m.staffId);
  if(!m.active&&(owned.length||tasks.length))return notify(`${staffById(m.staffId).name} owns project records. Reassign those before removing this team member.`);
  if(owned.some(d=>['wip','shared'].includes(d.state)&&authorDiscipline(m.role)!==d.discipline))return notify(`${staffById(m.staffId).name} owns active discipline documents. Reassign those before changing to a different discipline or nonauthoring role.`);
 }
 activeProject().staffMembership=proposed;role=activeMembership(selectedStaffId).role;$('roleSelect').value=role;
 activity.unshift({staffId:selectedStaffId,text:`${staffById(selectedStaffId).name} saved the demo team allocation for ${activeProject().name}.`,state:'shared',status:'S2',discipline:'Architecture',time:now(),kind:'Checked'});saveActiveWorkspace();render();notify('Project team allocation saved for this session.');
}
function openStaffActor(){
 $('staffActorContent').innerHTML=`<p class="settings-description">Choose a member assigned to ${esc(activeProject().name)}. The selection applies that member's demo permissions, not real login credentials.</p><label class="staff-actor-label" for="actorStaffSelect">Project staff member<select id="actorStaffSelect">${staffOptions(selectedStaffId)}</select></label><p class="settings-hint">${esc(staffById(selectedStaffId).position)} · ${esc(roleName(role))} (demo role). Manage allocations in Staff & assignments.</p><div class="dialog-actions"><button class="button secondary" data-close="staffActorDialog">Cancel</button><button id="applyStaffActor" class="button primary">Act as selected staff</button></div>`;$('staffActorDialog').showModal();
}
function addDocumentStaffAssignment(doc){
 const parent=$('detailContent').querySelector('.detail-meta');if(!parent)return;
 const writable=['wip','shared'].includes(doc.state)&&!doc.external&&canView(doc)&&canManageAssignments();
 const box=document.createElement('section');box.className='document-staff-assignment';
 const identity=doc.ownerStaffId?`${doc.owner} · ${doc.ownerStaffId}`:doc.owner;
 box.innerHTML=`<h3>Assigned document owner</h3><p>${esc(identity)}</p>${writable?`<label for="documentOwnerStaff">Assign to project author (${esc(doc.discipline)})</label><select id="documentOwnerStaff">${staffOptions(doc.ownerStaffId,doc.discipline)}</select><button id="saveDocumentOwner" class="button secondary">Save owner assignment</button>`:'<small>Published, archived and external records are locked. Editable owner assignments require Coordinator, Approver or Controller access and visible discipline information.</small>'}`;
 parent.querySelector('.history').insertAdjacentElement('beforebegin',box);
 if($('saveDocumentOwner'))$('saveDocumentOwner').addEventListener('click',()=>{
  if(!canManageAssignments()||!['wip','shared'].includes(doc.state)||doc.external||!canView(doc))return notify('This document owner assignment is locked or inaccessible.');
  const id=$('documentOwnerStaff').value,member=activeMembership(id);if(!member||authorDiscipline(member.role)!==doc.discipline)return notify('Choose an active author in the same discipline.');
  doc.ownerStaffId=id;doc.owner=staffById(id).name;record(doc,'Assigned',`Document owner assigned to ${doc.owner} (${id}).`);saveActiveWorkspace();render();renderDetail(doc);notify('Document owner assignment saved.');
 });
}
function addWorkflowStaffAssignments(){
 const module=workflowTab||activeProject().modules[0];
 for(const article of $('workflowDialog').querySelectorAll('[data-tracker-item]')){
  const item=activeProject().trackers[module].find(i=>i.id===article.dataset.trackerItem);if(!item)continue;
  const block=document.createElement('div');block.className='tracker-staff-assignment';
  block.innerHTML=`<span>Assigned staff: <b>${esc(item.owner)} · ${esc(item.ownerStaffId||'Unassigned')}</b></span>${canManageAssignments()?`<label for="assignee-${item.id}">Project task owner</label><select id="assignee-${item.id}">${staffOptions(item.ownerStaffId)}</select><button class="button secondary" data-save-task-assignee="${item.id}">Save task assignment</button>`:'<small>Changing task owners requires Coordinator, Approver or Controller demo access.</small>'}`;
  article.querySelector('.tracker-linked-drawing').insertAdjacentElement('afterend',block);
 }
}
function saveTaskAssignee(id){
 if(!canManageAssignments())return notify('This persona cannot manage task assignments.');
 const item=activeProject().trackers[workflowTab]?.find(i=>i.id===id),staffId=$('assignee-'+id)?.value;if(!item||!activeMembership(staffId))return notify('Choose an active project team member.');
 item.ownerStaffId=staffId;item.owner=staffById(staffId).name;item.history=item.history||[];item.history.push({status:item.status,by:r().name,staffId:selectedStaffId,time:now(),note:`Task owner assigned to ${item.owner} (${staffId}). Assignment does not grant approval permissions.`});
 activity.unshift({staffId:selectedStaffId,text:`${r().name} assigned ${id} to ${item.owner} (${staffId}).`,state:'shared',status:'S2',discipline:'Architecture',time:now(),kind:'Assigned'});saveActiveWorkspace();render();renderWorkflowDialog();notify('Project task assignment saved.');
}
function staffSnapshot(){return {project:activeProject().name,scope:'Project team allocation and public task workloads; document workloads include only accessible records. Initial allocations are illustrative, not confirmed duties.',activeStaffId:selectedStaffId,team:activeProject().staffMembership.map(m=>({...staffById(m.staffId),onProject:m.active,demoRole:roleName(m.role),visibleDocumentCount:staffDocumentCount(m.staffId),trackerTaskCount:staffTrackerCount(m.staffId)}))};}
function exportStaffAssignments(){downloadText(JSON.stringify(staffSnapshot(),null,2),activeProject().prefix+'-staff-assignments.json','application/json');notify('Active-project staff allocation exported.');}
$('staffActorBtn').addEventListener('click',openStaffActor);
$('staffActorDialog').addEventListener('click',e=>{if(e.target.closest('#applyStaffActor'))chooseStaff($('actorStaffSelect').value);});
$('staffDirectory').addEventListener('input',e=>{if(e.target.id==='staffSearchInput'){const cursor=e.target.selectionStart;staffSearch=e.target.value;renderStaffDirectory();$('staffSearchInput').focus();$('staffSearchInput').setSelectionRange(cursor,cursor);}});
$('staffDirectory').addEventListener('change',e=>{if(e.target.id==='staffGroupFilter'){staffGroup=e.target.value;renderStaffDirectory();}});
$('staffDirectory').addEventListener('click',e=>{if(e.target.closest('#saveStaffTeam'))saveStaffTeam();const button=e.target.closest('[data-act-staff]');if(button)chooseStaff(button.dataset.actStaff);});
$('projectDashboard').addEventListener('change',e=>{if(e.target.id==='dashStaff')chooseStaff(e.target.value);});
$('workflowDialog').addEventListener('click',e=>{const button=e.target.closest('[data-save-task-assignee]');if(button)saveTaskAssignee(button.dataset.saveTaskAssignee);});
// Initial actor and ownership bindings; every project retains its independent allocations.
role='coordinator';$('roleSelect').value=role;render();
