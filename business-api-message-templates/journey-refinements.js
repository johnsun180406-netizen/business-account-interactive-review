/* Full journey audit fixes, 2026-11-25. All state remains local demo state. */
function fjPurpose(){return j.setupPurpose||(['UTILITY','MARKETING'].includes(jTemplate()?.category)?jTemplate().category.toLowerCase():['utility','marketing','service'].find(p=>cState()?.permissions[p]?.test))||'utility';}
function fjHasAccess(){return !!cState()?.added.includes('business')&&['service','utility','marketing'].some(p=>cState().permissions[p]?.test);}
function fjNext(){
 if(!jDone(0))return {label:bt('完成企业入驻','Complete business onboarding','Concluir cadastro'),action:'jOpen(0)'};
 if(!jDone(1))return {label:bt('创建应用','Create app','Criar aplicativo'),action:'jOpen(1)'};
 if(!cState()?.added.includes('business'))return {label:bt('添加消息能力','Add messaging capability','Adicionar mensagens'),action:'cShowAdd()'};
 if(!fjHasAccess())return {label:bt('选择消息用途并开通测试权限','Choose purpose and enable test access','Escolher finalidade e acesso de teste'),action:"cOpen('detail','business','permissions')"};
 for(const [n,label] of [[2,bt('开通商业号','Connect business account','Conectar conta')],[3,bt('配置应用凭据','Configure app credentials','Configurar credenciais')],[4,bt('验证事件回调','Verify callback','Validar callback')]])if(!jDone(n))return {label,action:`jOpen(${n})`};
 const p=fjPurpose(),t=jTemplate();
 if(p==='service')return {label:bt('查看客服能力测试','View service tests','Ver testes de atendimento'),action:"cOpen('tests')"};
 if(!t||t.category.toLowerCase()!==p)return {label:bt('准备消息模板','Prepare a template','Preparar modelo'),action:"bnav('templates')"};
 if(t.review!=='APPROVED'||!t.enabled||!t.bound)return {label:bt('继续模板配置与审核','Continue template setup and review','Continuar configuração e análise'),action:`bm.selected=${t.id};bnav('detail')`};
 if(!cPermission(p).tested)return {label:bt('发送测试并验证送达','Send a test and verify delivery','Enviar teste e verificar entrega'),action:`tfSelectTest(${t.id})`};
 return {label:bt('申请正式权限','Request production access','Solicitar acesso de produção'),action:"cOpen('review')"};
}
function fjContinue(p){
 if(p)j.setupPurpose=p;
 if(!cApp())return jResume();
 if(!cState().added.includes('business')){cOpen();cShowAdd();return;}
 if(!cPermission(fjPurpose()).test)return cOpen('detail','business','permissions');
 jSave();const n=fjNext();if(n.action==='cShowAdd()'){cOpen();cShowAdd();return;}
 // Dispatch only fixed application routes, never user-provided code.
 if(n.action.startsWith('jOpen('))return jOpen(Number(n.action.match(/\d+/)[0]));
 if(fjPurpose()==='service')return cOpen('tests');
 const t=jTemplate();if(!t||t.category.toLowerCase()!==fjPurpose())return bnav('templates');
 if(t.review!=='APPROVED'||!t.enabled||!t.bound){bm.selected=t.id;return bnav('detail');}
 return tfSelectTest(t.id);
}
function fjNextPanel(){const n=fjNext();return `<section class="fj-next"><div><small>${bt('接入进度 · 下一步','Integration progress · Next','Progresso · Próximo passo')}</small><h3>${n.label}</h3><p>${bt('企业入驻 → 应用 → 消息能力 → 接入配置 → 模板 → 测试送达','Business onboarding → App → Messaging access → Setup → Template → Delivery test','Cadastro → Aplicativo → Mensagens → Configuração → Modelo → Teste de entrega')}</p></div>${jButton(bt('继续','Continue','Continuar'),n.action)}</section>`;}
const fjDashboard=cDashboard;
cDashboard=function(){return fjNextPanel()+fjDashboard();};
const fjAdd=cAdd;
cAdd=function(){const added=cu.selection.includes('business')&&!cState().added.includes('business');fjAdd();if(added)cOpen('detail','business','permissions');};
const fjEnable=cEnableTest;
cEnableTest=function(p){fjEnable(p);if(['utility','marketing','service'].includes(p)&&cPermission(p).test){j.setupPurpose=p;jSave();render();}};
const fjConfigure=cConfigure;
cConfigure=function(){if(cu.product==='business')return fjContinue();return fjConfigure();};
const fjCreate=jCreateApp;
jCreateApp=function(){const was=j.appId;fjCreate();if(!was&&j.appId){bm.templates=[];bm.selected=null;bm.editor=null;j.templateId=null;j.templateDraft=null;j.templateTest={};j.message=null;j.events=[];bm.logs=[];jSave();render();}};
const fjDraft=bdraft;
bdraft=function(id){fjDraft(id);if(!id&&bm.editor&&fjPurpose()==='marketing'){tfChange('category','MARKETING');render();}};
const fjContent=jContent;
jContent=function(){let html=fjContent();if(j.step===1)html=html.replace(bt('用途：客服服务、交易与服务通知；Marketing 独立许可。','Customer service and utility notifications; Marketing has separate consent.','Atendimento e avisos Utility; Marketing tem consentimento separado.'),bt('创建应用后选择消息能力与用途；创建应用不会自动开通接口。','Choose messaging capabilities and purposes after creation; creating an app does not grant API access.','Após criar, escolha capacidades e finalidades; criar não concede acesso à API.'));
 if(j.step===2){html=html.replace('Service · Utility · Marketing',bx(['service','utility','marketing'].filter(p=>cState()?.permissions[p]?.test).map(p=>cPerms[p].name()).join(' · ')||'—')).replace(bt('已关联当前应用，消息用途已批准。','Linked to this app; messaging purposes approved.','Vinculada ao aplicativo; finalidades aprovadas.'),bt('已关联当前应用；正式用途权限仍单独审批。','Linked to this app; production purpose access is reviewed separately.','Vinculada ao aplicativo; acesso de produção exige análise separada.'));}
 if(j.step===3)html=html.replace(/<label class="j-check">[\s\S]*?<\/label>/,`<div class="j-selected"><strong>${bt('已开通测试用途','Enabled test purposes','Finalidades de teste ativas')}</strong><p>${bx(['service','utility','marketing'].filter(p=>cState()?.permissions[p]?.test).map(p=>cPerms[p].scope).join(' · ')||'—')}</p>${jButton(bt('管理用途权限','Manage purpose access','Gerenciar permissões'),"cOpen('detail','business','permissions')",false)}</div>`);
 return html;
};
const fjOldConfig=bconfig;
bconfig=function(){let html=fjOldConfig();const k=bm.page;const next={ba:['security',bt('下一步：应用凭据','Next: credentials','Próximo: credenciais')],security:['webhook',bt('下一步：事件订阅','Next: subscriptions','Próximo: assinaturas')],webhook:['templates',bt('下一步：消息模板','Next: templates','Próximo: modelos')]};if(next[k]&&bm[k])html+=`<div class="tf-actions">${bbutton(next[k][1],`bnav('${next[k][0]}')`,true)}</div>`;return html;};
const fjNav=bnav;
bnav=function(p){j.error='';fjNav(p);jSave();};
const fjPreview=bpreview;
bpreview=function(t){let html=fjPreview(t).replace('PhizChat Demo · BA-DEMO-001',`${bx(j.baName||'—')} · ${bx(j.baId||'—')}`);if(t.deliveryPreview)html=html.replace(bt('模板预览','Template preview','Prévia do modelo'),bt('收件端效果 · 模拟','Recipient view · simulated','Visão do destinatário · simulação')).replace(bt('审核示例不作为真实收件人参数。','Review examples are not real recipient parameters.','Exemplos da análise não são parâmetros reais do destinatário.'),bt('按本次实际测试参数展示；未向真实用户发送。','Shows the parameters of this test; no real user was messaged.','Exibe os parâmetros deste teste; nenhum usuário real recebeu.'));return html;};
function fjRecipientBlocked(t){if(!t||!['UTILITY','MARKETING'].includes(t.category))return false;const u=t.category==='UTILITY',state=u?bm.utilityPermission:bm.permission;return state!=='ACTIVE'&&(state!=='NONE'||(u?bm.utilityReserved:bm.reserved));}
function fjConsentNote(t){return fjRecipientBlocked(t)?`<div class="j-pending" role="status">${bt('等待用户接受，暂不能发送第二条。请查看右侧回执；投递失败可重试原消息。','Awaiting user acceptance; a second message is blocked. Check the receipt on the right; retry the same message on failure.','Aguardando aceite; segunda mensagem bloqueada. Confira o recibo à direita; em caso de falha, tente a mesma mensagem.')}</div>`:'';}
function fjCompletion(m){if(m?.status!=='delivered')return '';return `<section class="fj-complete" role="status"><h3>${bt('首条测试消息已送达','First test message delivered','Primeira mensagem de teste entregue')}</h3><p>${bx(m.id)} · ${bx(m.category)} · TEST-001</p><p>${bt('接入主链路已完成。用户 Opt-in 与正式权限仍独立校验。','The integration flow is complete. User consent and production access remain separate checks.','Fluxo concluído. Consentimento e acesso de produção continuam sendo verificações separadas.')}</p><div class="b-actions">${bbutton(bt('查看消息记录','View message records','Ver registros'),"bnav('logs')")}${bbutton(bt('申请正式权限','Request production access','Solicitar acesso de produção'),"cOpen('review')")}</div></section>`;}
const fjRunTest=cRunTest;
cRunTest=function(p){if(p==='marketing'&&(!cPermission(p).test||j.message?.category!=='MARKETING'||j.message?.status!=='delivered'))return cError(bt('请先完成 Marketing 测试发送并取得送达回执。','Send a Marketing test and receive a delivery receipt first.','Envie um teste Marketing e receba o recibo de entrega.'));return fjRunTest(p);};
const fjRetry=jRetry;
jRetry=function(){const t=jTemplate(),m=j.message;const same=t&&m&&m.payload?.template?.id===t.code&&m.payload.template.language===t.language&&m.payload.template.revision===t.revision;if(!same||!tfReady(t))return tfError(bt('请返回原模板并恢复发送配置后重试。','Return to the original template and restore sending setup before retrying.','Volte ao modelo original e restaure a configuração antes de tentar.'));fjRetry();};
// Save and restore the exact console location, including an unfinished template step.
const fjRestore=j.uiRoute?JSON.parse(JSON.stringify(j.uiRoute)):null;
const fjSave=jSave;
jSave=function(){j.uiRoute={view,page:bm.page,cu:{page:cu.page,product:cu.product,tab:cu.tab},templateId:j.templateId};fjSave();};
const fjRender=render;
render=function(){fjRender();if(view==='journey'){
 const nav=document.querySelector('.j-nav');if(nav){const buttons=[...nav.querySelectorAll(':scope > button')];const cap=document.createElement('button');cap.className='fj-cap-step';cap.disabled=!j.appId;cap.innerHTML=`<span class="${fjHasAccess()?'done':''}">${fjHasAccess()?'✓':'3'}</span>${bt('申请消息能力','Messaging access','Acesso a mensagens')}`;cap.onclick=()=>{cOpen('detail','business');if(!cState().added.includes('business'))cShowAdd();};buttons[1]?.after(cap);buttons.forEach((b,n)=>{if(n>=2&&!jDone(n)){const s=b.querySelector('span');if(s)s.textContent=n+2;}});}
 const step=document.querySelector('.j-heading small');if(step)step.textContent=`STEP ${j.step>=2?j.step+2:j.step+1} / 9`;
 }else if(view==='capabilities'&&cu.page==='detail'&&cu.product==='business'&&fjHasAccess()){
 const root=document.querySelector('.c-main');if(root){const box=document.createElement('div');box.innerHTML=fjNextPanel();root.prepend(box);}
 }
 const heading=document.querySelector('h1, .console-title-row h2');if(heading)heading.setAttribute('tabindex','-1');
 if(view==='business'){document.title=bt('Business API · 消息服务','Business API · Messaging','Business API · Mensagens');const root=document.querySelector('.console-inner');if(root&&!root.querySelector('.fj-back')){const back=document.createElement('button');back.className='j-secondary fj-back';back.textContent=bt('查看接入进度','View integration progress','Ver progresso');back.onclick=()=>cOpen();root.prepend(back);}}
 jSave();
};
if(fjRestore&&['business','capabilities'].includes(fjRestore.view)&&location.hash==='#'+fjRestore.view){view=fjRestore.view;bm.page=fjRestore.page||'overview';Object.assign(cu,fjRestore.cu||{});if(view==='business'&&bm.page==='edit'&&j.templateDraft?.appId===selectedAppId){bm.editor=JSON.parse(JSON.stringify(j.templateDraft.editor));tfStep=j.templateDraft.step;}if(bm.page==='edit'&&!bm.editor)bm.page='templates';}
render();
