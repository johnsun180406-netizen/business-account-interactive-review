/* Authentication template design. No live OTP transport, validation or permission grant. */
function tfAuthText(t,zh,en,pt){return ({'zh-CN':zh,en,'pt-BR':pt})[t.language]||en;}
function tfAuthBuild(t){t.auth??={security:true,showExpiry:true,minutes:5,otpType:'COPY_CODE',scenario:'login'};const a=t.auth;t.format='text-reply';t.header='';t.media='';t.url='';t.body=tfAuthText(t,'{{code}} 是您的验证码。','{{code}} is your verification code.','{{code}} é seu código de verificação.')+(a.security?tfAuthText(t,' 请勿将验证码告知他人。',' Do not share this code.',' Não compartilhe este código.'):'');t.footer=a.showExpiry?tfAuthText(t,`验证码将在 ${a.minutes} 分钟后失效。`,`This code expires in ${a.minutes} minutes.`,`Este código expira em ${a.minutes} minutos.`):'';t.label=tfAuthText(t,'复制验证码','Copy code','Copiar código');t.examples={code:t.examples?.code||''};}
const taChange=tfChange;
tfChange=function(k,v){const t=bm.editor;if(k==='category'&&v!==t.category){if(v==='AUTHENTICATION'){t.generalContent={body:t.body,header:t.header,footer:t.footer,format:t.format,media:t.media,url:t.url,label:t.label,examples:{...t.examples}};t.category=v;tfAuthBuild(t);}else if(t.category==='AUTHENTICATION'){Object.assign(t,t.generalContent||{body:'',header:'',footer:'',format:'text',media:'',url:'',label:'',examples:{}});t.category=v;}else t.category=v;tfPersist();render();return;}taChange(k,v);if(t.category==='AUTHENTICATION'&&k==='language'){tfAuthBuild(t);tfPersist();render();}};
function tfAuthSet(k,v){bm.editor.auth[k]=v;tfAuthBuild(bm.editor);tfPersist();render();}
function tfAuthFields(t){if(!t.auth)tfAuthBuild(t);return `<h3>${bt('Authentication 专用配置','Authentication settings','Configuração de Authentication')}</h3><p>${bt('正文由平台按消息语言生成，不填写自由正文、图片、营销链接或快捷回复。','The platform generates text in the message language. No custom body, images, marketing links or quick replies.','A plataforma gera o texto no idioma da mensagem. Sem texto livre, imagens, links promocionais ou respostas rápidas.')}</p><label>${bt('验证场景（内部记录）','Verification scenario (internal)','Cenário (registro interno)')}<select onchange="tfAuthSet('scenario',this.value)">${[['login',bt('登录验证','Login','Login')],['signup',bt('注册验证','Signup','Cadastro')],['recovery',bt('找回帐号','Account recovery','Recuperação de conta')]].map(([v,l])=>`<option value="${v}" ${t.auth.scenario===v?'selected':''}>${l}</option>`).join('')}</select></label><label class="ta-check"><input type="checkbox" ${t.auth.security?'checked':''} onchange="tfAuthSet('security',this.checked)"> ${bt('显示“请勿分享验证码”安全提示','Show the security notice','Mostrar aviso de segurança')}</label><label class="ta-check"><input type="checkbox" ${t.auth.showExpiry?'checked':''} onchange="tfAuthSet('showExpiry',this.checked)"> ${bt('显示验证码有效期提示','Show code expiration notice','Mostrar aviso de validade')}</label>${t.auth.showExpiry?`<label>${bt('有效期提示（分钟）','Expiration notice (minutes)','Aviso de validade (minutos)')}<input aria-label="${bt('有效期提示（分钟）','Expiration notice (minutes)','Aviso de validade (minutos)')}" type="number" min="1" max="90" value="${bx(t.auth.minutes)}" onchange="tfAuthSet('minutes',Number(this.value))"></label>`:''}<label>${bt('验证码操作','Code action','Ação do código')}<select disabled><option>${bt('复制验证码','Copy code','Copiar código')}</option></select></label><p class="b-muted">${bt('当前可评审方案采用复制验证码。一键填充与免点击验证需要客户端集成，另列后续方案。有效期提示不是服务器校验器，也不是消息投递 TTL。','This reviewable proposal uses copy code. One-tap and zero-tap require client integration and are separate follow-ups. The expiration notice is neither server validation nor message delivery TTL.','A proposta usa copiar código. Preenchimento automático e zero toque exigem integração do cliente. O aviso não valida o código nem define o TTL da mensagem.')}</p>`;}
const taValidate=bvalidate;
bvalidate=function(t){if(t.category!=='AUTHENTICATION')return taValidate(t);if(!t.name.trim())return bt('请填写模板名称。','Enter a template name.','Informe o nome.');if(!t.auth||t.auth.otpType!=='COPY_CODE')return bt('请选择支持的验证码操作。','Choose a supported code action.','Escolha uma ação compatível.');if(t.auth.showExpiry&&(!Number.isInteger(t.auth.minutes)||t.auth.minutes<1||t.auth.minutes>90))return bt('有效期提示需为 1–90 分钟整数（参考配置范围）。','Expiration notice must be 1–90 whole minutes (reference range).','O aviso deve ser de 1 a 90 minutos inteiros (faixa de referência).');if(!/^[a-zA-Z0-9]{1,15}$/.test(t.examples?.code||''))return bt('请填写 1–15 位字母或数字的虚构验证码示例。','Enter a fictional alphanumeric code of 1–15 characters.','Informe um código fictício alfanumérico de 1 a 15 caracteres.');const expected=JSON.parse(JSON.stringify(t));tfAuthBuild(expected);if(t.body!==expected.body||t.header||t.media||t.url||t.footer!==expected.footer||t.label!==expected.label)return bt('身份验证模板只能使用平台生成内容。','Authentication requires platform-generated content.','Authentication exige conteúdo gerado pela plataforma.');return '';};
const taContent=tfContent;
tfContent=function(t){if(t.category!=='AUTHENTICATION')return taContent(t);const copy=JSON.parse(JSON.stringify(t));copy.examples={code:'123456'};return bvalidate(copy);};
const taList=blist;
blist=function(){return taList().replace('</select></div><div id="b-list-results">',`<option value="AUTHENTICATION" ${bm.filter==='AUTHENTICATION'?'selected':''}>AUTHENTICATION</option></select></div><div id="b-list-results">`);};
const taNext=tfNextLabel;
tfNextLabel=function(t){return t.category==='AUTHENTICATION'&&t.review==='APPROVED'?bt('查看验证接入要求','Verification integration requirements','Requisitos de integração'):taNext(t);};
const taSelect=tfSelectTest,taEnableTest=tfEnableTest;
tfSelectTest=function(id){const t=bm.templates.find(x=>x.id===id);if(t?.category==='AUTHENTICATION'){bm.selected=id;j.templateId=id;jSave();bnav('test');return;}taSelect(id);};
tfEnableTest=function(id){const t=bm.templates.find(x=>x.id===id);if(t?.category==='AUTHENTICATION'){tfSelectTest(id);return;}taEnableTest(id);};
const taEdit=bedit;
bedit=function(){let html=taEdit();if(bm.editor?.category==='AUTHENTICATION'){html=html.replace(bt('提交后内容锁定。审核结果在本模板详情中查看；驳回后保留内容并显示原因。通过后仍需启用，才能进入测试。','Submission locks the content. Check the result here; rejection keeps your content and explains why. Approval must be followed by enablement before testing.','O envio bloqueia o conteúdo. Confira o resultado aqui; a rejeição preserva o conteúdo e informa o motivo. Após aprovação, ative para testar.'),bt('提交后锁定验证码模板。通过后可查看接入要求；真实验证码下发与校验需要独立完成。','Submission locks this code template. After approval, view integration requirements; real code delivery and verification require separate implementation.','O envio bloqueia o modelo. Após aprovação, veja os requisitos; envio e validação reais exigem implementação separada.'));}return html;};
const taDetail=bdetail;
bdetail=function(){const t=bcurrent();let html=taDetail();if(t?.category==='AUTHENTICATION'){html=html.replace(bt('内容审核已通过。下一步启用当前商业号使用，并发送测试消息。','Content approved. Enable it for this account and send a test.','Conteúdo aprovado. Ative nesta conta e envie um teste.'),bt('验证码模板内容审核已通过；可以查看接入要求。下发权限、验证请求及客户端协议需独立实现。','Code template content approved; view integration requirements. Sending access, verification requests and client protocols require separate implementation.','Conteúdo aprovado; veja os requisitos. Permissão de envio, solicitações e protocolos exigem implementação separada.'));}return html;};
const taTest=btest;
btest=function(){const t=jTemplate();if(t?.category!=='AUTHENTICATION')return taTest();return `${tfContext()}<h2>${bt('Authentication · 验证接入要求','Authentication · integration requirements','Authentication · requisitos')}</h2><div class="b-editor"><section class="detail-panel"><h3>${bx(t.name)} · ${t.language}</h3><p>${bt('本轮已纳入模板创建、审核与预览。以下发送链路为待实现方案，不使用 Utility / Marketing 首条额度，不授予真实下发权限。','This update includes template creation, review and preview. The sending flow below is a proposal, uses no Utility / Marketing allowance and grants no real sending access.','Esta atualização inclui criação, análise e prévia. O fluxo de envio é uma proposta, não usa cotas Utility / Marketing nem concede acesso real.')}</p><ol class="ta-flow"><li>${bt('用户在企业业务中发起验证，并选择 PhizChat 接收渠道。','User requests verification and chooses PhizChat delivery.','Usuário solicita verificação e escolhe PhizChat.')}</li><li>${bt('企业建立验证请求：关联接收用户、用途、请求 ID、有效期及尝试次数。','Business creates a request tied to recipient, purpose, request ID, expiry and attempt limit.','Empresa cria solicitação com destinatário, finalidade, ID, validade e limite de tentativas.')}</li><li>${bt('校验 Authentication 权限、可用模板、请求有效性、限流与幂等后发送。','Check Authentication access, template, request validity, rate limit and idempotency before sending.','Validar permissão, modelo, solicitação, limite e idempotência antes do envio.')}</li><li>${bt('用户复制验证码；企业验证成功、过期或失败。消息送达不代表验证成功。','User copies the code; business verifies success, expiry or failure. Delivery is not successful authentication.','Usuário copia o código; empresa valida sucesso, expiração ou falha. Entrega não significa autenticação concluída.')}</li></ol><p class="b-muted">${bt('待冻结：独立权限范围、验证码生成/校验责任、重发频率、尝试上限、阻断与同意规则、日志脱敏。','To finalize: permission scope, code generation/validation ownership, resend rate, attempt limit, blocking/consent rules and log redaction.','A definir: escopo, geração/validação, reenvio, tentativas, bloqueio/consentimento e proteção dos logs.')}</p>${bbutton(bt('返回模板详情','Back to template','Voltar ao modelo'),`bm.selected=${t.id};bnav('detail')`,true)}</section>${bpreview(t)}</div>`;};
const taReady=tfReady;
tfReady=function(t){return t?.category!=='AUTHENTICATION'&&taReady(t);};
const taSend=jSend;
jSend=function(){if(jTemplate()?.category==='AUTHENTICATION')return jFail(bt('Authentication 下发协议尚未接入；不能沿用营销发送路径。','Authentication transport is not integrated; the marketing path cannot be used.','O envio Authentication não está integrado; não use o fluxo de Marketing.'));taSend();};
function tfAuthUnavailable(){
  return bt('本轮暂未开放','Unavailable in this release','Indisponível nesta versão');
}
function taOpenTemplates(){return tfError(tfAuthUnavailable());}
function isAuthenticationTemplate(id){
  return bm.templates.find(template=>template.id===id)?.category==='AUTHENTICATION';
}
const authReleaseChange=tfChange, authReleaseDraft=bdraft, authReleaseCopy=bcopy;
const authReleaseResume=tfResume, authReleaseSave=bsave, authReleaseEnable=benable;
const authReleaseSelectTest=tfSelectTest, authReleaseEnableTest=tfEnableTest;
const authReleaseDecision=bdecision, authReleaseDetail=bdetail, authReleaseTest=btest;
tfChange=function(key,value){
  if(key==='category' && value==='AUTHENTICATION') return tfError(tfAuthUnavailable());
  return authReleaseChange(key,value);
};
bdraft=function(id){
  if(isAuthenticationTemplate(id)) return tfError(tfAuthUnavailable());
  return authReleaseDraft(id);
};
bcopy=function(id){
  if(isAuthenticationTemplate(id)) return tfError(tfAuthUnavailable());
  return authReleaseCopy(id);
};
tfResume=function(){
  if(j.templateDraft?.editor?.category==='AUTHENTICATION') return tfError(tfAuthUnavailable());
  return authReleaseResume();
};
bsave=function(submit){
  if(bm.editor?.category==='AUTHENTICATION') return tfError(tfAuthUnavailable());
  return authReleaseSave(submit);
};
benable=function(id){
  if(isAuthenticationTemplate(id)) return tfError(tfAuthUnavailable());
  return authReleaseEnable(id);
};
bdecision=function(id,approved){
  if(isAuthenticationTemplate(id)) return tfError(tfAuthUnavailable());
  return authReleaseDecision(id,approved);
};
tfSelectTest=function(id){
  if(isAuthenticationTemplate(id)) return tfError(tfAuthUnavailable());
  return authReleaseSelectTest(id);
};
tfEnableTest=function(id){
  if(isAuthenticationTemplate(id)) return tfError(tfAuthUnavailable());
  return authReleaseEnableTest(id);
};
function authReadOnly(template){
  return `${tfContext()}<div class="console-title-row"><h2>${bx(template.name)}</h2>${bbutton(bt('返回模板列表','Back to templates','Voltar aos modelos'),"bnav('templates')")}</div><p class="b-notice tf-unavailable">AUTHENTICATION · ${tfAuthUnavailable()}</p>${bpreview(template)}`;
}
bdetail=function(){
  const template=bcurrent();
  return template?.category==='AUTHENTICATION'?authReadOnly(template):authReleaseDetail();
};
btest=function(){
  const template=jTemplate();
  return template?.category==='AUTHENTICATION'?authReadOnly(template):authReleaseTest();
};
render();
