/* Platform reviewer workspace in the local prototype. The enterprise and reviewer
   views share the same submitted template record within this browser tab. */
const reviewUI = { tab: 'templates', query: '', status: 'PENDING', selected: null, examples: false };
const reviewText = {
  center: () => bt('审核中心','Review center','Central de análise'),
  templates: () => bt('模板审核','Template review','Análise de modelos'),
  apps: () => bt('应用审核','Application review','Análise de aplicativos'),
  scopes: () => bt('授权审批','Access requests','Aprovação de acesso'),
  details: () => bt('详情','Details','Detalhes'),
  note: () => bt('审核意见','Review notes','Parecer'),
  enter: () => bt('平台审核演示','Platform reviewer demo','Demonstração da revisão'),
  pending: () => bt('待审核','Pending','Pendente'),
  approved: () => bt('已通过','Approved','Aprovado'),
  rejected: () => bt('已拒绝','Rejected','Recusado')
};
function reviewStatus(status) {
  return ({PENDING:reviewText.pending, APPROVED:reviewText.approved, REJECTED:reviewText.rejected})[status]?.() || status;
}
function reviewDate(value) {
  return value ? bx(new Date(value).toLocaleString(({zh:'zh-CN',en:'en-US',pt:'pt-BR'})[platformLocale])) : '—';
}
const reviewExample = { id:1, code:'DEMO-MKT', name:'summer_offer', revision:1, category:'MARKETING', language:'pt_BR', format:'text', body:'Olá, {{nome}}! Confira a oferta desta semana.', examples:{nome:'Ana'}, review:'PENDING', history:[] };
function reviewRows() {
  const rows = [];
  for (const app of demoApps) {
    const current = app.id === j.appId;
    const state = current ? bm : app.integration?.bm;
    const context = current ? j : app.integration?.j;
    for (const template of state?.templates || []) {
      if (['PENDING','APPROVED','REJECTED'].includes(template.review)) {
        rows.push({app:app.id, name:app.name, org:context?.org || app.orgName, ba:context?.baId, template});
      }
    }
  }
  if (reviewUI.examples) rows.push({app:'demo-example',name:'Demo Store',org:'Demo',ba:'DEMO-BA',template:reviewExample});
  return rows.sort((a,b)=>(b.template.submittedAt||'').localeCompare(a.template.submittedAt||''));
}
function reviewKey(row) { return JSON.stringify([row.app,row.template.id]); }
function reviewSelect(index) {
  const row=reviewRows()[index];
  reviewUI.selected=row ? reviewKey(row) : null;
  render();
}
function reviewClose() { reviewUI.selected=null; render(); }
function reviewShowExample() { reviewUI.examples=true; reviewUI.selected=reviewKey({app:'demo-example',template:reviewExample}); render(); }
function reviewHistory(t) {
  if (!t.history?.length) return '';
  return '<ol class="rc-history">'+t.history.map(h=>`<li><strong>${bx(reviewStatus(h.status))}</strong> · ${reviewDate(h.at)} ${bx(h.actor)}<br>${bx(h.note)}</li>`).join('')+'</ol>';
}
function reviewDecide(approved) {
  if(view!=='reviewCenter') return;
  const row=reviewRows().find(r=>reviewKey(r)===reviewUI.selected);
  if(!row || row.template.review!=='PENDING' || row.template.category==='AUTHENTICATION') return;
  const input=document.getElementById('rc-reason');
  const reason=input.value.trim();
  if(!approved && !reason) {
    input.setCustomValidity(bt('请填写拒绝原因。','Enter a reason for rejection.','Informe o motivo da recusa.'));
    input.reportValidity(); return;
  }
  const t=row.template;
  t.review=approved?'APPROVED':'REJECTED';
  t.reason=reason;
  t.finalCategory=approved?t.category:null;
  (t.history??=[]).push({status:t.review,at:new Date().toISOString(),actor:'Platform Admin · DEMO',note:reason});
  if(t!==reviewExample) jSave();
  render();
}
function reviewDrawer(row) {
  const t=row.template;
  const info=[[bt('所属组织','Organization','Organização'),row.org],[bt('应用名称','Application','Aplicativo'),row.name],['App ID',row.app],['Business Account',row.ba],[bt('模板 / 版本','Template / revision','Modelo / revisão'),t.code+' · R'+t.revision],[bt('用途 / 语言','Purpose / language','Finalidade / idioma'),t.category+' · '+t.language]];
  const examples=Object.entries(t.examples||{}).map(([k,v])=>'<li>'+bx(k)+' = '+bx(v)+'</li>').join('');
  const body=t.body||'';
  const preview=body.replace(/\{\{\s*([\w]+)\s*\}\}/g,(m,k)=>t.examples?.[k]||m);
  const media=t.media && /^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(t.media) ? '<img class="rc-media" alt="'+bt('样例图片','Sample image','Imagem de exemplo')+'" src="'+t.media+'">' : '';
  return `<div class="rc-shade"><section class="rc-drawer" role="dialog" aria-modal="true" aria-labelledby="rc-title"><header><h2 id="rc-title">${reviewText.templates()} · ${reviewText.details()}</h2><button autofocus onclick="reviewClose()" aria-label="${bt('关闭','Close','Fechar')}">×</button></header><h3>${bx(t.name)}</h3><span class="rc-badge">${reviewStatus(t.review)}</span><dl>${info.map(([k,v])=>'<dt>'+k+'</dt><dd>'+bx(v||'—')+'</dd>').join('')}</dl><h3>${bt('送审内容','Submitted content','Conteúdo enviado')}</h3><div class="rc-copy">${media}<strong>${bx(t.header)}</strong><p>${bx(body)}</p>${bx(t.footer)}<p>${bx(t.label)} ${bx(t.url)}</p></div><h3>${bt('变量样例与预览','Examples and preview','Exemplos e prévia')}</h3><ul>${examples}</ul><p class="rc-copy">${bx(preview)}</p>${reviewHistory(t)}${t.category==='AUTHENTICATION'?`<p>${tfAuthUnavailable()}</p>`:t.review==='PENDING'?`<label>${reviewText.note()}<textarea id="rc-reason" oninput="this.setCustomValidity('')" placeholder="${bt('拒绝时必填','Required for rejection','Obrigatório para recusar')}"></textarea></label><footer><button onclick="reviewDecide(false)">${bt('拒绝','Reject','Recusar')}</button><button class="rc-primary" onclick="reviewDecide(true)">${bt('通过','Approve','Aprovar')}</button></footer>`:`<p>${reviewText.note()} · ${bx(t.reason||'—')}</p>`}</section></div>`;
}
function reviewTable() {
  const all=reviewRows();
  const query=reviewUI.query.toLowerCase();
  const lines=all.map((r,index)=>{
    const t=r.template;
    if(reviewUI.status && t.review!==reviewUI.status) return '';
    if(![t.name,t.code,r.name,r.app,r.org].join(' ').toLowerCase().includes(query)) return '';
    return `<tr><td><strong>${bx(t.name)}</strong><small>${bx(t.code)} · R${bx(t.revision)}</small></td><td>${bx(r.name)}<small>${bx(r.org)}</small></td><td>${bx(t.category)}<small>${bx(t.language)}</small></td><td>${reviewStatus(t.review)}</td><td>${reviewDate(t.submittedAt)}</td><td><button onclick="reviewSelect(${index})">${reviewText.details()}</button></td></tr>`;
  }).join('');
  const labels=[bt('模板名称','Template','Modelo'),bt('应用 / 组织','App / organization','Aplicativo / organização'),bt('用途 / 语言','Purpose / language','Finalidade / idioma'),bt('状态','Status','Estado'),bt('提交时间','Submitted','Envio'),bt('操作','Action','Ação')];
  return `<form class="rc-tools" onsubmit="event.preventDefault();reviewUI.query=this.elements.q.value.trim();render()"><input name="q" value="${bx(reviewUI.query)}" aria-label="${bt('搜索模板或应用','Search templates or apps','Buscar modelos ou aplicativos')}" placeholder="${bt('搜索模板、应用或组织','Search template, app or organization','Buscar modelo, aplicativo ou organização')}"><select aria-label="${labels[3]}" onchange="reviewUI.status=this.value;render()">${['PENDING','APPROVED','REJECTED',''].map(v=>'<option value="'+v+'" '+(reviewUI.status===v?'selected':'')+'>'+ (v?reviewStatus(v):bt('全部状态','All statuses','Todos os estados'))+'</option>').join('')}</select><button>${bt('查询','Search','Buscar')}</button><button type="button" onclick="reviewUI.query='';reviewUI.status='PENDING';render()">${bt('重置','Reset','Redefinir')}</button></form><div class="rc-table"><table><thead><tr>${labels.map(v=>'<th>'+v+'</th>').join('')}</tr></thead><tbody>${lines||'<tr><td colspan="6">'+bt('没有符合条件的申请。企业提交模板后会出现在这里。','No matching requests. Submitted templates appear here.','Nenhuma solicitação correspondente. Modelos enviados aparecem aqui.')+'</td></tr>'}</tbody></table></div><button class="rc-link" onclick="reviewShowExample()">${bt('查看独立演示样例','Open isolated demo example','Ver exemplo isolado')}</button>`;
}
function reviewPage() {
  const selected=reviewRows().find(r=>reviewKey(r)===reviewUI.selected);
  const governance=bt('安全与治理','Security & governance','Segurança e governança');
  const back=bt('返回企业端','Return to enterprise','Voltar à empresa');
  return `<div class="rc-shell"><aside><h2>PHIZ${bt('开发者中心',' Developer Center',' Central do Desenvolvedor')}</h2><p>${governance}</p><strong>${reviewText.center()}</strong><hr><button onclick="reviewReturn()">${back}</button></aside><div><header class="rc-top"><span>${governance} / ${reviewText.center()}</span><span>Platform Admin · DEMO <select aria-label="Language" onchange="jLang(this.value)">${[['zh','中文'],['en','English'],['pt','Português']].map(([v,l])=>'<option value="'+v+'" '+(v===platformLocale?'selected':'')+'>'+l+'</option>').join('')}</select></span></header><section class="rc-main"><h1>${reviewText.center()}</h1><div class="rc-card"><nav>${['apps','scopes','templates'].map(k=>`<button aria-pressed="${reviewUI.tab===k}" onclick="reviewUI.tab='${k}';reviewUI.selected=null;render()">${reviewText[k]()}</button>`).join('')}</nav>${reviewUI.tab==='templates'?reviewTable():`<p>${bt('此页签由 UAT 现有审核中心提供。','This tab is available in the existing UAT review center.','Esta aba está na central de análise do UAT.')} </p>`}</div></section></div>${selected?reviewDrawer(selected):''}</div>`;
}
function reviewReturn() {
  reviewUI.selected=null;
  if(cApp()) {bpMode(true);return;}
  go('workspace');
}
const reviewBaseSave=tfSave;
tfSave=function(submit) {
  const draft=bm.editor;
  if(!draft) return;
  const prior=bm.templates.find(t=>t.id===draft.id);
  const history=prior?.review==='APPROVED'?[]:[...(prior?.history||[])];
  reviewBaseSave(submit);
  if(submit && !bm.editor && bcurrent()?.review==='PENDING') {
    const t=bcurrent();
    t.submittedAt=new Date().toISOString();
    t.history=[...history,{status:'PENDING',at:t.submittedAt,actor:cApp()?.name||'',note:''}];
    jSave();render();
  }
};
const reviewMerchantDetail=bdetail;
bdetail=function() {
  const html=reviewMerchantDetail();
  return bcurrent()?.history?.length ? html+'<section class="detail-panel"><h3>'+bt('审核记录','Review history','Histórico de análise')+'</h3>'+reviewHistory(bcurrent())+'</section>' : html;
};
const reviewBaseRender=render;
views.push(['reviewCenter','PHIZ · Review Center']);
render=function(){
  if(view==='reviewCenter'){
    document.title=reviewText.center()+' · PHIZ';
    document.getElementById('app').innerHTML=reviewPage();return;
  }
  if(view==='business' && bm.page==='review'){go('reviewCenter');return;}
  reviewBaseRender();
  if(['workspace','business','capabilities'].includes(view)){
    const host=document.querySelector('.ig-sidebar, .console-sidebar, .console-header');
    if(host && !host.querySelector('.rc-entry')) host.insertAdjacentHTML('beforeend','<button class="rc-entry" onclick="go(\'reviewCenter\')">'+reviewText.enter()+' ↗</button>');
  }
};
if(location.hash==='#reviewCenter') view='reviewCenter';
render();

