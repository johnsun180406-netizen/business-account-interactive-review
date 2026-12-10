/* Start in the existing registration screens and retain the original console routes. */
if(new URLSearchParams(location.search).get('flow')==='onboarding' || location.hash==='#lifecycle'){
  const original=new URL(location.href);
  original.searchParams.delete('flow');original.hash='login';location.replace(original.href);
}else{

  const nativeGo=go;
  go=function(next){nativeGo(view==='login'&&next==='activate'?'appConfirm':next);};
  const savedDraftKey='phiz-native-application-draft-v1';
  try{Object.assign(appDraft,JSON.parse(localStorage.getItem(savedDraftKey)||'{}'));}catch{}
  function saveNativeDraft(){try{localStorage.setItem(savedDraftKey,JSON.stringify(appDraft));}catch{}}
  document.addEventListener('input',()=>{if(flowIds.has(view))saveNativeDraft();});
  const priorFlowGo=flowGo;
  flowGo=function(id){priorFlowGo(id);saveNativeDraft();jSave();};
  const originalActivate=activate;
  activate=function(){
    const name=document.getElementById('displayName')?.value.trim();
    if(name&&document.getElementById('consent')?.checked){j.logged=true;j.developer=name;jSave();}
    originalActivate();
  };
  function nativeReview(origin){
    sessionStorage.setItem('phiz-native-review-return',JSON.stringify({origin,app:selectedAppId}));
    reviewUI.tab='apps';reviewUI.selected=null;go('reviewCenter');
  }
  window.nativeReview=nativeReview;
  function historyItem(target,status,reason){
    (target.audit??=[]).push({status,reason,at:new Date().toISOString()});jSave();
  }
  function nativeDecision(kind,id,ok,form){
    if(view!=='reviewCenter')return;
    const reason=form.elements.reason.value.trim();
    if(!ok&&!reason){form.elements.reason.setCustomValidity(bt('请填写驳回原因','Enter a rejection reason','Informe o motivo'));form.elements.reason.reportValidity();return;}
    if(kind==='kyb'){
      const org=demoOrganizations.find(o=>o.id===id);if(org?.status!=='reviewing')return;
      org.status=ok?'verified':'rejected';org.reason=reason;historyItem(org,org.status,reason);
    }else{
      const app=demoApps.find(a=>a.id===id);if(!app)return;
      if(kind==='app'){
        if(app.review!=='PENDING')return;
        app.review=ok?'APPROVED':'REJECTED';app.reason=reason;historyItem(app,app.review,reason);
      }else{
        if(id!==j.appId||j.baStatus!=='PENDING')return;
        if(ok)jBAApprove();else{j.baStatus='REJECTED';bm.ba=false;}
        app.baReason=reason;historyItem(app,'BA_'+j.baStatus,reason);
      }
    }
    render();
  }
  window.nativeDecision=nativeDecision;
  const originalModal=certificationModal;
  certificationModal=function(){
    const org=selectedOrg();if(!org)return originalModal();
    const pending=org.status==='reviewing';
    return '<div class="modal-backdrop"><section class="flow-modal" role="dialog"><h2>'+bt('组织主体认证','Organization KYB','Verificação empresarial')+'</h2><p>'+bx(org.name)+'</p><p>'+bx(org.reason||'')+'</p><form onsubmit="event.preventDefault();nativeKybSubmit(this)"><label>'+bt('企业登记号','Registration number','Registro empresarial')+'<input required name="number" '+(pending?'readonly':'')+' value="'+bx(org.number)+'"></label><label>'+bt('证明材料引用（演示）','Evidence reference (demo)','Referência do comprovante (demo)')+'<input required name="evidence" '+(pending?'readonly':'')+' value="'+bx(org.evidence)+'"></label>'+(pending?'<button type="button" onclick="nativeReview(\'appRequirements\')">'+reviewText.enter()+'</button>':'<button>'+bt('提交认证','Submit KYB','Enviar documentação')+'</button>')+'</form><button onclick="certModal=false;render()">'+bt('返回创建流程','Return to application','Voltar à criação')+'</button></section></div>';
  };
  window.nativeKybSubmit=function(form){const org=selectedOrg();if(!org||org.status==='reviewing')return;org.number=form.elements.number.value.trim();org.evidence=form.elements.evidence.value.trim();if(!org.number||!org.evidence)return;org.reason='';org.status='reviewing';certModal=false;saveNativeDraft();historyItem(org,'reviewing','');render();};
  const nativeCreate=createDemoApp;
  createDemoApp=function(){if(!canNext(5))return;nativeCreate();const a=cApp();if(a&&!a.review){a.review='PENDING';historyItem(a,'PENDING','');}saveNativeDraft();};
  const baseConfig=igConfig;
  igConfig=function(i){
    if(i!==1)return baseConfig(i);
    const a=cApp();
    if(a&&['PENDING','REJECTED'].includes(a.review))return '<section class="ig-panel"><h2>'+bt('应用审核','Application review','Análise do aplicativo')+'</h2><p>'+bx(a.name)+' · '+bx(a.review)+' '+bx(a.reason||'')+'</p>'+(a.review==='PENDING'?jButton(reviewText.enter(),"nativeReview('ba')"):'<form onsubmit="event.preventDefault();nativeAppResubmit(this)"><input required name="description" value="'+bx(a.description)+'"><button>'+bt('补充说明并重提','Revise and resubmit','Corrigir e reenviar')+'</button></form>')+'</section>';
    if(j.baStatus==='PENDING')return '<section class="ig-panel"><h2>'+bx(j.baName)+'</h2><p>'+bt('商业号待审核','Business account under review','Conta comercial em análise')+'</p>'+jButton(reviewText.enter(),"nativeReview('ba')")+'</section>';
    if(j.baStatus==='REJECTED')return '<section class="ig-panel"><p>'+bx(a?.baReason)+'</p><form onsubmit="event.preventDefault();nativeBAResubmit(this)"><input required name="baName" value="'+bx(j.baName)+'"><button>'+bt('修改商业号并重提','Revise and resubmit','Corrigir e reenviar')+'</button></form></section>';
    return baseConfig(i);
  };
  window.nativeAppResubmit=form=>{const a=cApp();if(a?.review!=='REJECTED')return;a.description=form.elements.description.value.trim();if(!a.description)return;a.reason='';a.review='PENDING';historyItem(a,'PENDING','');render();};
  window.nativeBAResubmit=form=>{if(j.baStatus!=='REJECTED')return;j.baName=form.elements.baName.value.trim();if(j.baName)jBASubmit();};
  const originalReviewPage=reviewPage;
  reviewPage=function(){
    const html=originalReviewPage();if(reviewUI.tab!=='apps')return html;
    const items=[];
    const row=(kind,id,name,info)=>'<section class="detail-panel"><h3>'+bx(name)+'</h3><p>'+bx(info)+'</p><form onsubmit="return false"><input name="reason" aria-label="'+reviewText.note()+'" oninput="this.setCustomValidity(\'\')">'+[true,false].map(ok=>'<button onclick="nativeDecision(\''+kind+'\',\''+id+'\','+ok+',this.form)">'+(ok?reviewText.approved():reviewText.rejected())+'</button>').join('')+'</form></section>';
    for(const o of demoOrganizations)if(o.status==='reviewing')items.push(row('kyb',o.id,'KYB · '+o.name,[o.number,o.evidence].join(' · ')));
    for(const a of demoApps)if(a.review==='PENDING')items.push(row('app',a.id,a.name,a.orgName+' · '+a.description));
    if(j.baStatus==='PENDING')items.push(row('ba',j.appId,'Business Account · '+j.baName,j.org+' · '+j.appName));
    return html.replace(/(<\/nav>)<p>[^<]*<\/p>/,'$1'+(items.join('')||'<p>'+bt('暂无待审申请','No pending requests','Nenhuma solicitação pendente')+'</p>'));
  };
  const oldReturn=reviewReturn;
  reviewReturn=function(){const context=JSON.parse(sessionStorage.getItem('phiz-native-review-return')||'null');sessionStorage.removeItem('phiz-native-review-return');if(!context)return oldReturn();certModal=false;if(context.origin==='scope')return igOpen(5);if(context.origin==='ba')return igOpen(1);flowGo('appRequirements');};
  const previousPurposePage=igPurposePage;
  igPurposePage=function(){return previousPurposePage().replace('<details class="ig-details">','<article class="ig-panel"><h2>Marketing</h2>'+jButton(bt('开通营销模板测试权限','Enable marketing template tests','Ativar testes de modelos de marketing'),"igEnable(\'marketing\')",false,!!cState()?.permissions.marketing?.test)+'</article><details class="ig-details">');};
  const originalPurposes=igPurposes;
  igPurposes=function(){const ps=originalPurposes();return cState()?.permissions.marketing?.test?[...ps,'marketing']:ps;};
  const originalTested=igTested;
  igTested=function(p){return !!cState()?.permissions[p]?.templateDelivered||(p!=='marketing'&&originalTested(p));};
  const originalReceipt=tfReceipt;
  tfReceipt=function(failed=false){originalReceipt(failed);const m=j.message,p=m?.category?.toLowerCase();if(!failed&&m?.status==='delivered'&&['utility','marketing'].includes(p)&&cState()?.permissions[p]?.test){const permission=cPermission(p);permission.templateDelivered=m.id;permission.tested=true;jSave();render();}};
  const originalScopePage=reviewPage;
  reviewPage=function(){const html=originalScopePage(),r=cState()?.review;if(reviewUI.tab!=='scopes')return html;const content=r?.status==='PENDING'?'<section class="detail-panel"><h3>'+bx(j.appName)+'</h3><p>'+bx(r.selected.join(', '))+'</p><p>'+bx(r.use)+'</p><p>'+bx(r.evidence)+'</p><form onsubmit="return false"><input name="reason" aria-label="'+reviewText.note()+'">'+[true,false].map(ok=>'<button onclick="nativeScopeDecision('+ok+',this.form)">'+(ok?reviewText.approved():reviewText.rejected())+'</button>').join('')+'</form></section>':'<p>'+bt('暂无待审申请','No pending requests','Nenhuma solicitação pendente')+'</p>';return html.replace(/(<\/nav>)<p>[^<]*<\/p>/,'$1'+content);};
  window.nativeScopeDecision=(ok,form)=>{const r=cState()?.review;if(view!=='reviewCenter'||r?.status!=='PENDING')return;r.reason=form.elements.reason.value.trim();if(!ok&&!r.reason){form.elements.reason.focus();return;}cReview(ok);jSave();render();};
  const nativeLaunch=igLaunchPage;
  igLaunchPage=function(){if(cState()?.review.status==='PENDING')return '<section class="detail-panel"><h2>'+reviewText.scopes()+'</h2><p>'+reviewText.pending()+'</p>'+jButton(reviewText.enter(),"nativeReview('scope')")+'</section>';return nativeLaunch();};
  const beforeNativeReview=window.nativeReview;
  window.nativeReview=function(origin){beforeNativeReview(origin);if(origin==='scope')reviewUI.tab='scopes';};
  const oldFooter=igFooter;
  igFooter=function(i){return oldFooter(i)+(i===3&&igDone(3)?'<div class="ig-footer">'+jButton(bt('申请消息模板','Apply for a message template','Solicitar modelo de mensagem'),'bpMode(true)')+'</div>':'');};
  if(!location.hash)view=j.logged?'workspace':'login';
  render();
}
