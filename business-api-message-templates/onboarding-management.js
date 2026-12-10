/* End-to-end merchant and reviewer journey. Uses an isolated local demo record. */
const lifecycleMode=new URLSearchParams(location.search).get('flow')==='onboarding';
let lifecycleRole='merchant', lifecycleError='';
function lcData(){return j.onboarding||(j.onboarding={registration:null,application:{},kyb:{},account:{},history:[]});}
function lcText(){return {
 registration:bt('注册与企业入驻','Register and onboard','Cadastro empresarial'),
 application:bt('应用申请','Application request','Solicitação de aplicativo'),
 kyb:bt('企业 KYB','Business verification','Verificação empresarial'),
 account:bt('商业号申请','Business Account request','Solicitação de conta comercial'),
 setup:bt('消息能力与 API 配置','Messaging access and API setup','Acesso a mensagens e configuração da API'),
 templates:bt('模板申请与审核','Template application and review','Solicitação e análise de modelos'),
 test:bt('启用、测试与回执','Enable, test and receive results','Ativação, teste e recibos'),
 launch:bt('正式权限与启用','Production access and launch','Acesso de produção e ativação'),
 merchant:bt('企业端','Merchant','Empresa'),reviewer:bt('平台审核端','Platform review','Análise da plataforma'),
 DRAFT:bt('待填写','Draft','Rascunho'),PENDING:bt('待审核','Pending review','Em análise'),
 APPROVED:bt('已通过','Approved','Aprovado'),REJECTED:bt('已驳回','Rejected','Recusado')
};}
function lcFields(){return {
 registration:[['developer',bt('开发者名称','Developer name','Nome do desenvolvedor')],['email',bt('联系邮箱','Contact email','E-mail de contato')],['org',bt('企业名称','Organization name','Nome da empresa')]],
 application:[['name',bt('应用名称','Application name','Nome do aplicativo')],['purpose',bt('应用场景','Use case','Caso de uso')]],
 kyb:[['legal',bt('主体法定名称','Legal name','Razão social')],['number',bt('企业登记号','Registration number','Registro empresarial')],['evidence',bt('证明材料引用（演示）','Evidence reference (demo)','Referência do comprovante (demo)')]],
 account:[['name',bt('商业号展示名称','Display name','Nome de exibição')],['description',bt('服务说明','Service description','Descrição do serviço')]]
};}
function lcAllowed(key){const d=lcData();return key==='registration'||(!!d.registration&&(key==='application'||(key==='kyb'&&!!d.application.status)||(key==='account'&&j.appId&&d.kyb.status==='APPROVED'&&d.application.status==='APPROVED')));}
function lcLog(key,status,note=''){
 const d=lcData();d.history.push({key,status,note,at:new Date().toISOString(),role:lifecycleRole,fields:{...d[key].fields}});
 jSave();render();
}
function lcSubmit(key,form){
 if(lifecycleRole!=='merchant'||!lcAllowed(key))return;
 const d=lcData(),old=d[key];
 if(old&&['PENDING','APPROVED'].includes(old.status))return;
 const fields=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,String(v).trim()]));
 if(lcFields()[key].some(([k])=>!fields[k]))return;
 d[key]={fields,status:key==='registration'?'APPROVED':'PENDING',reason:''};
 if(key==='registration'){j.logged=true;j.developer=fields.developer;j.org=fields.org;}
 if(key==='application')j.appName=fields.name;
 if(key==='kyb')jOrgSubmit();
 if(key==='account'){j.baName=fields.name;jBASubmit();}
 lcLog(key,d[key].status);
}
function lcDecision(key,ok,form){
 const d=lcData(),item=d[key];if(lifecycleRole!=='reviewer'||item?.status!=='PENDING')return;
 const reason=form.elements.reason.value.trim();
 if(!ok&&!reason){form.elements.reason.setCustomValidity(bt('请填写驳回原因','Enter a rejection reason','Informe o motivo'));form.elements.reason.reportValidity();return;}
 if(ok&&key==='application'&&d.kyb.status!=='APPROVED')return;
 item.status=ok?'APPROVED':'REJECTED';item.reason=reason;
 if(key==='kyb'){if(ok)jOrgApprove();else j.orgStatus='REJECTED';}
 if(key==='application'&&ok){jCreateApp();go('lifecycle');}
 if(key==='account'){if(ok)jBAApprove();else j.baStatus='REJECTED';}
 lcLog(key,item.status,reason);
}
function lcCard(key){
 const d=lcData(),item=d[key]||{},fields=lcFields()[key],t=lcText(),enabled=lcAllowed(key),edit=lifecycleRole==='merchant'&&enabled&&(!item.status||item.status==='REJECTED');
 const input=fields.map(([k,label])=>'<label class="j-field">'+label+'<input name="'+k+'" '+(edit?'required':'readonly')+(k==='email'?' type="email"':'')+' value="'+bx(item.fields?.[k]||(key==='kyb'&&k==='legal'?j.org:''))+'"></label>').join('');
 let body='';
 if(enabled||item.status)body='<form onsubmit="event.preventDefault();lcSubmit(\''+key+'\',this)">'+input+(edit?'<button class="j-primary">'+bt('提交','Submit','Enviar')+'</button>':'')+'</form>';
 if(item.status==='PENDING'&&lifecycleRole==='reviewer'){
 const wait=key==='application'&&d.kyb.status!=='APPROVED';
 body+='<form onsubmit="return false"><label>'+bt('审核意见','Review notes','Parecer')+'<input name="reason" oninput="this.setCustomValidity(\'\')"></label><button '+(wait?'disabled':'')+' onclick="lcDecision(\''+key+'\',true,this.form)">'+bt('通过','Approve','Aprovar')+'</button> <button onclick="lcDecision(\''+key+'\',false,this.form)">'+bt('驳回','Reject','Recusar')+'</button></form>'+(wait?'<small>'+bt('请先完成 KYB 审核','Approve KYB first','Aprove primeiro o KYB')+'</small>':'');
 }
 return '<section class="detail-panel"><h2>'+t[key]+'</h2><p>'+t[item.status||'DRAFT']+'</p>'+(item.reason?'<p>'+bx(item.reason)+'</p>':'')+body+'</section>';
}
function lcOpenTemplates(){if(!jDone(2)||!cState()?.added.includes('business'))return;bpMode(true);}
function lcTemplateTest(id){
 const t=bm.templates.find(row=>row.id===id);
 if(lifecycleRole==='merchant'&&t?.review==='APPROVED'&&tfReady(t))tfEnableTest(id);
}
function lcSetup(form){
 if(!jDone(2)||lifecycleRole!=='merchant')return;
 cu.selection=['business'];if(!cState().added.includes('business'))cAdd();
 cEnableTest(form.elements.purpose.value);
 j.token=true;j.scope=true;jSet('ip',form.elements.ip.value.trim());jSecurity();
 if(jDone(3)){jSet('callback',form.elements.callback.value.trim());jVerifyCallback();}
 lifecycleError=j.error;go('lifecycle');render();
}
function lcLaunch(form){
 const s=cState(),r=s?.review,purpose=j.message?.category?.toLowerCase();
 if(lifecycleRole!=='merchant'||j.message?.status!=='delivered'||!['utility','marketing'].includes(purpose)||!tfReady({category:j.message.category})||!['DRAFT','REJECTED'].includes(r?.status))return;
 bp().future=true;cRunTest(purpose);r.selected=[purpose];r.use=form.elements.use.value.trim();r.evidence=form.elements.evidence.value.trim();cSubmit();jSave();render();
}
function lcLaunchPanel(){
 const s=cState(),r=s?.review,t=lcText();
 if(!r)return '—';
 const status='<p>'+bx(t[r.status]||r.status)+(r.reason?' · '+bx(r.reason):'')+'</p>';
 if(s.live)return status+jSuccess(bt('应用已启用（模拟）','Application active (demo)','Aplicativo ativo (demo)'));
 if(r.status==='PENDING'&&lifecycleRole==='reviewer')return status+'<form onsubmit="return false"><label>'+bt('审核意见','Review notes','Parecer')+'<input name="reason"></label>'+jButton(t.APPROVED,'lcProductionDecision(true,this.form)',true)+jButton(t.REJECTED,'lcProductionDecision(false,this.form)',false)+'</form>';
 if(lifecycleRole==='reviewer'||r.status==='PENDING')return status;
 if(r.status==='APPROVED')return status+jButton(t.launch,'cLive();jSave();render()');
 return status+'<form onsubmit="event.preventDefault();lcLaunch(this)"><fieldset '+(j.message?.status==='delivered'?'':'disabled')+'><label>'+bt('用途说明','Use case','Finalidade')+'<input required name="use" value="'+bx(r.use)+'"></label><label>'+bt('复核步骤','Review instructions','Instruções de revisão')+'<input required name="evidence" value="'+bx(r.evidence)+'"></label><button>'+bt('申请本次已测试用途的正式权限','Request production access for tested purpose','Solicitar acesso de produção para a finalidade testada')+'</button></fieldset></form>';
}
function lcProductionDecision(ok,form){
 if(lifecycleRole!=='reviewer'||cState()?.review.status!=='PENDING')return;
 cState().review.reason=form.elements.reason.value.trim();cReview(ok);jSave();render();
}
function lcPage(){
 const d=lcData(),t=lcText(),review=lifecycleRole==='reviewer',enabled=jDone(2),ready=jDone(3)&&jDone(4),selected=jTemplate();
 const stage=(name,content)=>'<section class="detail-panel"><h2>'+t[name]+'</h2>'+content+'</section>';
 const btn=(label,action,disabled)=>jButton(label,action,true,disabled);
 const list=(bm.templates||[]).filter(x=>x.submittedAt||x.review==='DRAFT');
 const testActions=list.filter(t=>t.review==='APPROVED').map(t=>btn(t.name+' · R'+t.revision+' · '+lcText().test,'lcTemplateTest('+t.id+')',review||!ready||!tfReady(t))).join('');
 const setup=review?'':`<form onsubmit="event.preventDefault();lcSetup(this)"><fieldset ${enabled?'':'disabled'}><label>${bt('测试用途','Test purpose','Finalidade de teste')} <select name="purpose"><option value="marketing">Marketing</option><option value="utility">Utility</option><option value="service">Service</option></select></label><label>IPv4 <input required name="ip" value="${bx(j.ip)}"></label><label>Webhook <input required type="url" name="callback" value="${bx(j.callback)}"></label><button>${bt('开通测试权限并校验配置（模拟）','Enable test access and verify (demo)','Ativar acesso e verificar (demo)')}</button></fieldset></form>`;
 const history=d.history.map(e=>'<li>'+bx(new Date(e.at).toLocaleString())+' · '+t[e.key]+' · '+t[e.status]+' · '+t[e.role]+(e.note?' · '+bx(e.note):'')+'<details><summary>'+bt('提交资料','Submitted details','Dados enviados')+'</summary>'+Object.values(e.fields).map(bx).join(' · ')+'</details></li>').join('');
 return '<main class="lc-main"><header><h1>'+bt('商业消息接入全流程','Business messaging onboarding','Integração de mensagens empresariais')+'</h1><p>'+bt('本地演示，请使用虚构企业资料。','Local demo. Use fictional business details.','Demo local. Use dados empresariais fictícios.')+'</p><select aria-label="Language" onchange="jLang(this.value)">'+[['zh','中文'],['en','English'],['pt','Português']].map(([v,n])=>'<option '+(platformLocale===v?'selected':'')+' value="'+v+'">'+n+'</option>').join('')+'</select> '+btn(t.merchant,"lcRole('merchant')",!review)+' '+btn(t.reviewer,"lcRole('reviewer')",review)+'</header><div class="lc-grid">'+['registration','application','kyb','account'].map(lcCard).join('')+
 stage('setup',setup+'<p>API · '+(jDone(3)?'✓':'—')+'　Webhook · '+(jDone(4)?'✓':'—')+'</p>'+bx(lifecycleError))+
 stage('templates',list.map(x=>'<p>'+bx(x.name)+' · R'+x.revision+' · '+(t[x.review]||x.review)+'</p>').join('')+btn(review?t.reviewer:t.templates,review?"go('reviewCenter')":"lcOpenTemplates()",!enabled||(!review&&!cState()?.added.includes('business'))))+
 stage('test','<p>'+bx(j.message?.id||'')+' '+bx(j.message?.status||'—')+'</p>'+(testActions||bt('模板审核通过后，在此启用并测试。','Approve a template to enable and test it here.','Após aprovação, ative e teste o modelo aqui.'))) +
 stage('launch',lcLaunchPanel()+'<p role="status">'+bx(cu.error||'')+'</p>')+'</div><details><summary>'+bt('申请与审核记录','Application and review history','Histórico de solicitações e análises')+'</summary><ol>'+history+'</ol></details></main>';
}
function lcRole(role){lifecycleRole=role;render();}
views.push(['lifecycle','Business messaging onboarding']);
const lcRender=render;
render=function(){
 if(lifecycleMode&&view==='lifecycle'){document.getElementById('app').innerHTML=lcPage();return;}
 lcRender();
 const root=document.getElementById('app');
 if(root&&!root.querySelector('.lc-entry')){
 const a=document.createElement('a');a.className='lc-entry';a.href='?flow=onboarding#lifecycle';a.textContent=bt('接入全流程','Onboarding progress','Etapas da integração');
 if(lifecycleMode)a.onclick=e=>{e.preventDefault();go('lifecycle');};
 root.prepend(a);
 }
};
