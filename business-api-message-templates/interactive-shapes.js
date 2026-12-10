/* Interactive template components, shared by authoring, review and recipient tests. */
const shapeNames = () => ({
  plain: bt('普通消息','Basic message','Mensagem simples'),
  reply: bt('快捷回复','Reply buttons','Respostas rápidas'),
  list: bt('列表消息','List message','Mensagem de lista'),
  url: bt('打开链接','CTA URL','Abrir link'),
  carousel: bt('轮播卡片','Carousel','Carrossel'),
  mini: bt('小程序','Mini App','Mini App')
});
const fieldNames = () => ({
  label: bt('按钮或选项文案','Action label','Texto da ação'),
  id: bt('回复 ID','Reply ID','ID da resposta'),
  group: bt('分组名称','Section name','Nome da seção'),
  title: bt('卡片标题（可选）','Card title (optional)','Título do cartão (opcional)'),
  image: bt('卡片图片','Card image','Imagem do cartão'),
  text: bt('卡片正文','Card text','Texto do cartão'),
  url: bt('目标 HTTPS URL','Destination HTTPS URL','URL HTTPS de destino'),
  app: bt('已授权小程序（演示）','Approved demo app','Mini App autorizado de teste'),
  path: bt('页面路径及查询参数','Page path and query','Caminho e parâmetros')
});
const shapeFields={plain:[],reply:['label','id'],list:['group','label','id'],url:['label','url'],carousel:['image','title','text','label','url'],mini:['label','app','path']};
function shapeData(t){
  if(t.interactive)return t.interactive;
  const kind=t.format?.includes('reply')?'reply':t.format?.includes('url')?'url':'plain';
  return {kind,entry:'',rows:kind==='plain'?[]:[{label:t.label||'',url:t.url||'',id:'reply_1'}]};
}
function newRow(kind){
  return Object.fromEntries(shapeFields[kind].map(key=>[key,'']));
}
function selectShape(kind){
  const t=bm.editor;
  t.interactive={kind,entry:'',rows:kind==='plain'?[]:[newRow(kind)]};
  t.format=t.format.startsWith('image')?'image':'text';
  t.label='';t.url='';
  tfPersist();render();
}
function editableShape(){
  const t=bm.editor;
  if(!t.interactive){
    t.interactive=shapeData(t);
    t.format=t.format.startsWith('image')?'image':'text';
    t.label='';t.url='';
  }
  return t.interactive;
}
function shapeValue(index,key,value){
  const s=editableShape();
  if(index<0)s.entry=value;
  else s.rows[index][key]=value;
  tfPersist();bupdatePreview();
}
const maxQuickReplies=10;
function replyLimitMessage(){return bt('最多可添加 10 个快捷回复','Up to 10 quick replies','Até 10 respostas rápidas');}
function changeRows(index,action){
  const s=editableShape(),r=s.rows;
  if(action==='add'&&s.kind==='reply'&&r.length>=maxQuickReplies)return tfError(replyLimitMessage());
  if(action==='add')r.push(newRow(s.kind));
  if(action==='remove')r.splice(index,1);
  if(action==='up'&&index>0)[r[index-1],r[index]]=[r[index],r[index-1]];
  if(action==='down'&&index+1<r.length)[r[index+1],r[index]]=[r[index],r[index+1]];
  tfPersist();render();
}
function imageSource(value){
  return validHttps(value)||/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(value||'');
}
const pendingImages=new WeakMap();
function imageField(index,value){
  const chosen=imageSource(value);
  const title=chosen?bt('更换图片','Replace image','Trocar imagem'):bt('上传图片','Upload image','Enviar imagem');
  const preview=chosen?'<img alt="'+bt('当前图片','Current image','Imagem atual')+'" style="max-width:100%;height:100px;object-fit:contain" src="'+bx(value)+'">':'<span aria-hidden="true" style="font-size:30px">▧ ↑</span>';
  return '<label style="display:grid;justify-items:start;gap:8px;border:1px dashed #7c9c96;border-radius:8px;padding:14px">'+preview+'<strong>'+title+'</strong><small>PNG · JPEG · WebP · ≤ 5 MB</small><input type="file" accept="image/png,image/jpeg,image/webp" onchange="uploadTemplateImage('+index+',this.files[0])"></label>';
}
async function uploadTemplateImage(index,file){
  if(!file)return;
  const draft=bm.editor;
  const row=index<0?draft:editableShape().rows[index];
  const field=index<0?'media':'image';
  const token={};pendingImages.set(row,token);
  const current=()=>bm.editor===draft&&pendingImages.get(row)===token&&(index<0?draft.format.startsWith('image'):draft.interactive?.rows.includes(row));
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5242880)return tfError(bt('请选择 5 MB 以内的 PNG、JPEG 或 WebP。','Choose a PNG, JPEG or WebP up to 5 MB.','Escolha PNG, JPEG ou WebP de até 5 MB.'));
  const objectUrl=URL.createObjectURL(file);
  try{
    const img=new Image();img.src=objectUrl;await img.decode();
    if(!current())return;
    const canvas=document.createElement('canvas');
    const ratio=Math.min(1,960/Math.max(img.naturalWidth,img.naturalHeight));
    canvas.width=Math.max(1,Math.round(img.naturalWidth*ratio));canvas.height=Math.max(1,Math.round(img.naturalHeight*ratio));
    canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
    const old=row[field];row[field]=canvas.toDataURL('image/webp',0.78);tfPersist();
    if(j.storageError){row[field]=old;tfPersist();return tfError(bt('浏览器存储空间不足，请使用较小图片。','Browser storage is full. Try a smaller image.','Armazenamento cheio. Tente uma imagem menor.'));}
    bm.error='';render();
  }catch{if(current())tfError(bt('无法读取图片，请重新选择。','Cannot read this image. Choose another file.','Não foi possível ler a imagem. Escolha outro arquivo.'));}
  finally{URL.revokeObjectURL(objectUrl);}
}
// Linked destinations supplied by the synthetic merchant account in this prototype.
function linkedMiniApps(){
  return j.baId==='BA-DEMO-001'?[{id:'demo_store',name:'Demo Store',path:'/store/home?source=business_message'}]:[];
}
function chooseMiniApp(index,id){
  const app=linkedMiniApps().find(item=>item.id===id),row=editableShape().rows[index];
  Object.assign(row,{app:app?.id||'',appName:app?.name||'',path:app?.path||''});
  tfPersist();render();
}
function miniPreview(t){
  const r=shapeData(t).rows[0]||{},live=!!t.deliveryPreview;
  const values=live?j.message?.payload?.template?.parameters:t.examples;
  const display=v=>bx(String(v||'').replace(/\{\{\s*(\w+)\s*\}\}/g,(_,k)=>values?.[k]||'…'));
  const name=r.appName||linkedMiniApps().find(a=>a.id===r.app)?.name||bt('小程序','Mini App','Mini App');
  const cover=t.format.startsWith('image')&&imageSource(t.media)?'<img class="rp-mini-cover" alt="'+bx(name)+'" src="'+bx(t.media)+'">':'';
  const event=live&&j.message?.actionResult;
  const status=event?(event.error?bt('小程序暂不可用','Mini App unavailable','Mini App indisponível'):bt('已打开模拟页面','Demo page opened','Página simulada aberta')+' · '+bx(event.selection)):'';
  return '<section class="rp-panel"><h3>'+bt('小程序预览','Mini App preview','Prévia do Mini App')+'</h3><div class="rp-chat"><header>'+bx(j.baName||'Phiz')+'<small>'+bt('商业号会话','Business chat','Conversa comercial')+'</small></header><div class="rp-thread"><article class="rp-message"><div class="rp-mini-head"><span aria-hidden="true">M</span><strong>'+bx(name)+'</strong></div><div class="rp-copy">'+(t.header?'<strong>'+display(t.header)+'</strong>':'')+'<p>'+display(t.body)+'</p></div>'+cover+'<div class="rp-mini-meta">♧　Mini App'+(t.footer?' · '+display(t.footer):'')+'</div><button type="button" class="rp-action" '+(live?'onclick="shapeAct(0)"':'disabled')+'><span aria-hidden="true">↗</span>'+display(r.label||bt('打开小程序','Open Mini App','Abrir Mini App'))+'</button></article>'+ (status?'<output>'+status+'</output>':'')+'</div></div>'+(live?bbutton(bt('模拟目标不可用','Simulate unavailable target','Simular destino indisponível'),'shapeAct(0,true)'):'')+'</section>';
}
function shapeEditor(t){
  const s=shapeData(t),names=shapeNames(),fields=fieldNames();
  const repeat=['list','carousel','reply'].includes(s.kind);
  const form=s.rows.map((row,i)=>'<fieldset><legend>'+names[s.kind]+' '+(i+1)+'</legend>'+shapeFields[s.kind].map(key=>{
    const change="shapeValue("+i+",'"+key+"',this.value)";
    if(key==='image')return imageField(i,row.image);
    if(key==='app')return '<label>'+bt('已关联的小程序','Linked Mini App','Mini App vinculado')+'<select onchange="chooseMiniApp('+i+',this.value)"><option value="">'+bt('请选择','Select','Selecione')+'</option>'+linkedMiniApps().map(a=>'<option value="'+bx(a.id)+'" '+(a.id===row.app&&a.path===row.path?'selected':'')+'>'+bx(a.name)+'</option>').join('')+'</select></label>';
    if(key==='path')return '<p>'+bt('关联入口','Linked destination','Destino vinculado')+' · <code>'+bx(row.path||'—')+'</code></p>';
    const input='<input value="'+bx(row[key])+'" oninput="'+change+'">';
    return '<label>'+fields[key]+input+'</label>';
  }).join('')+(repeat?['up','down','remove'].map((a,k)=>bbutton([bt('上移','Move up','Subir'),bt('下移','Move down','Descer'),bt('移除','Remove','Remover')][k],"changeRows("+i+",'"+a+"')",false,k===0?i===0:k===1?i===s.rows.length-1:false)).join(''):'')+'</fieldset>').join('');
  return '<label>'+bt('消息形态','Message format','Formato da mensagem')+'<select onchange="selectShape(this.value)">'+Object.entries(names).map(([k,n])=>'<option value="'+k+'" '+(k===s.kind?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+(s.kind==='list'?'<label>'+bt('列表入口文案','List button label','Texto do botão da lista')+'<input value="'+bx(s.entry)+'" oninput="shapeValue(-1,\'entry\',this.value)"></label>':'')+form+(repeat?bbutton(bt('添加一项','Add item','Adicionar item'),"changeRows(0,'add')",false,s.kind==='reply'&&s.rows.length>=maxQuickReplies)+(s.kind==='reply'?'<small>'+s.rows.length+' / '+maxQuickReplies+' · '+replyLimitMessage()+'</small>':''):'');
}
function validHttps(value){try{return new URL(value).protocol==='https:';}catch{return false;}}
function shapeError(t){
  const s=shapeData(t),fields=fieldNames(),ids=new Set(),groups=new Set();
  if(s.kind==='reply'&&s.rows.length>maxQuickReplies)return replyLimitMessage();
  if(s.kind==='plain')return '';
  if(s.kind==='mini'&&!linkedMiniApps().some(a=>a.id===s.rows[0]?.app&&a.path===s.rows[0]?.path))return bt('请选择当前商业号已关联的小程序。','Select a Mini App linked to this account.','Selecione um Mini App vinculado a esta conta.');
  if(!s.rows.length||s.kind==='list'&&!s.entry.trim())return bt('请补全消息条目和入口。','Complete the items and entry label.','Preencha os itens e o botão de entrada.');
  for(const [i,row] of s.rows.entries()){
    for(const k of shapeFields[s.kind]){
      if(k==='title')continue;
      const val=(row[k]||'').trim();
      if(!val||(k==='url'&&!validHttps(val))||(k==='image'&&!imageSource(val))||(k==='id'&&ids.has(val))||(k==='app'&&val!=='demo_store')||(k==='path'&&!/^\/(?!\/)[\w/-]+(?:\?[^\s#]*)?$/.test(val))||(k==='group'&&groups.has(val)&&s.rows[i-1]?.group.trim()!==val))
        return shapeNames()[s.kind]+' '+(i+1)+' · '+fields[k]+' · '+bt('请检查此项','Check this value','Confira este valor');
      if(k==='id')ids.add(val);
      if(k==='group')groups.add(val);
    }
  }
  return '';
}
function shapeView(t,live=false){
  const s=shapeData(t);
  if(s.kind==='plain')return '';
  const vals=live?j.message?.payload?.template?.parameters:t.examples;
  const format=v=>bx(String(v||'').replace(/\{\{\s*(\w+)\s*\}\}/g,(m,k)=>vals?.[k]||m));
  const rows=s.rows.map((r,i)=>{
    const target=r.url||[r.app,r.path].filter(Boolean).join('');
    const click="shapeAct("+i+")";
    const action=live&&validHttps(r.url)?'<a target="_blank" rel="noopener noreferrer" href="'+bx(r.url)+'" onclick="'+click+'">'+format(r.label)+'</a>':live?bbutton(format(r.label),click):'<strong>'+format(r.label)+'</strong>';
    return (r.group&&r.group!==s.rows[i-1]?.group?'<h4>'+format(r.group)+'</h4>':'')+'<div style="'+(s.kind==='carousel'?'min-width:75%;scroll-snap-align:start;':'')+'padding:.6rem">'+(imageSource(r.image)?'<img loading="lazy" referrerpolicy="no-referrer" style="max-width:100%" src="'+bx(r.image)+'" alt="">':'')+(r.text?'<p>'+format(r.text)+'</p>':'')+action+'<small style="display:block;overflow-wrap:anywhere">'+bx(target||r.id)+'</small></div>';
  }).join('');
  const content=s.kind==='carousel'?'<div style="display:flex;overflow-x:auto;scroll-snap-type:x mandatory">'+rows+'</div>':s.kind==='list'?'<details '+(live?'':'open')+'><summary>'+bx(s.entry)+'</summary>'+rows+'</details>':rows;
  const result=live&&j.message.actionResult;
  const miniTest=live&&s.kind==='mini'?bbutton(bt('模拟目标不可用','Simulate unavailable target','Simular destino indisponível'),'shapeAct(0,true)'):'';
  const destination=result&&s.kind==='mini'?'<p>'+ (result.error?bt('小程序暂不可用，请稍后重试。','Mini App unavailable. Try again later.','Mini App indisponível. Tente novamente.'):bt('已打开模拟页面','Demo page opened','Página simulada aberta')+' · '+bx(result.selection))+'</p>':'';
  return '<section><h4>'+shapeNames()[s.kind]+'</h4>'+content+miniTest+destination+(result?'<output>'+bx(JSON.stringify(result))+'</output>':'')+'</section>';
}
function shapeAct(index,unavailable=false){
  const t=jTemplate(),m=j.message;
  if(!m||m.status!=='delivered'||m.payload.template.id!==t.code||m.payload.template.revision!==t.revision)return;
  const s=shapeData(t),r=s.rows[index];
  if(!r||shapeError(t))return;
  m.actionResult={simulated:true,message_id:m.id,type:s.kind,selection:r.id||r.url||r.app+r.path,label:r.label};
  if(unavailable&&s.kind==='mini')m.actionResult.error='target_unavailable';
  jSave();render();
}
const originalKeys=ecKeys;
ecKeys=function(t){const s=shapeData(t);return originalKeys({...t,body:[t.body,...s.rows.flatMap(r=>[r.title,r.text,r.label,r.group])].join(' ')});};
const originalContent=tfContent,originalValidation=bvalidate;
tfContent=t=>originalContent(t)||shapeError(t);
bvalidate=t=>originalValidation(t)||shapeError(t);
const originalReviewDrawer=reviewDrawer;
reviewDrawer=row=>originalReviewDrawer(row).replace('<div class="rc-copy">','<div class="rc-copy">'+shapeView(row.template)+bpreview(row.template));
function externalAction(row,index,display,live){
  const label=display(row.label||bt('打开链接','Open link','Abrir link'));
  const icon='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13 4h7v7m0-7-10 10m-1-8H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg>';
  if(!validHttps(row.url))return '<button class="rp-action" disabled>'+icon+label+'</button>';
  return '<a class="rp-action" href="'+bx(row.url)+'" target="_blank" rel="noopener noreferrer" '+(live?'onclick="shapeAct('+index+')"':'')+'>'+icon+label+'</a>';
}
function carouselCards(rows,display,live){
  return '<div class="rp-carousel" tabindex="0" aria-label="'+shapeNames().carousel+'">'+rows.map((r,i)=>'<article class="rp-message rp-card">'+(imageSource(r.image)?'<img class="rp-media" src="'+bx(r.image)+'" alt="">':'')+'<div class="rp-copy">'+(r.title?'<strong>'+display(r.title)+'</strong>':'')+'<p>'+display(r.text)+'</p></div>'+externalAction(r,i,display,live)+'</article>').join('')+'</div>';
}
function listControls(s,display,live){
  const entry=display(s.entry)||bt('查看选项','View options','Ver opções');
  const options=s.rows.map((row,i)=>(row.group!==s.rows[i-1]?.group?'<h4>'+display(row.group)+'</h4>':'')+'<label><span>'+display(row.label||bt('选项','Option','Opção'))+'</span><input type="radio" name="list-option" value="'+i+'" onchange="this.closest(\'.rp-list-sheet\').querySelector(\'.rp-send\').disabled=false"></label>').join('');
  return '<button type="button" class="rp-action rp-list-entry" onclick="toggleListSheet(this,true)"><span aria-hidden="true">☷</span>'+entry+'</button><section class="rp-list-sheet" hidden><header><strong>'+entry+'</strong><button type="button" aria-label="'+bt('关闭','Close','Fechar')+'" onclick="toggleListSheet(this,false)">×</button></header><div class="rp-list-options">'+options+'</div><button type="button" class="rp-send" disabled onclick="confirmListOption(this,'+live+')">'+bt('发送','Send','Enviar')+'</button></section>';
}
function toggleListSheet(button,open){
  const chat=button.closest('.rp-chat'),sheet=chat.querySelector('.rp-list-sheet');
  sheet.hidden=!open;
  if(open){
    sheet.querySelectorAll('input').forEach(r=>r.checked=false);
    sheet.querySelector('.rp-send').disabled=true;
    sheet.querySelector('header button').focus();
  }else chat.querySelector('.rp-list-entry').focus();
}
function confirmListOption(button,live){
  const radio=button.closest('.rp-list-sheet').querySelector('input:checked');
  if(!radio)return;
  if(live){shapeAct(Number(radio.value));return;}
  const thread=button.closest('.rp-thread');
  let reply=thread.querySelector('.rp-answer');
  if(!reply){reply=document.createElement('aside');reply.className='rp-answer';thread.append(reply);}
  reply.textContent=radio.closest('label').querySelector('span').textContent;
  toggleListSheet(button,false);
}
function messagePreview(t){
  const live=!!t.deliveryPreview, rows=shapeData(t).rows;
  const values=live?j.message?.payload?.template?.parameters:t.examples;
  const display=value=>bx(String(value||'').replace(/\{\{\s*(\w+)\s*\}\}/g,(_,k)=>values?.[k]||'…'));
  const icon='<svg aria-hidden="true" width="19" height="18" viewBox="0 0 22 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M9 2 2 9l7 7v-4c5 0 8 1 11 5 0-7-3-11-11-11z"/></svg>';
  const actions=rows.map((r,i)=>'<button class="rp-action" type="button" '+(live?'onclick="shapeAct('+i+')"':'disabled')+'>'+icon+'<span>'+display(r.label||bt('快捷回复','Quick reply','Resposta rápida'))+'</span></button>').join('');
  const shape=shapeData(t);
  const useSelectionPanel=shape.kind==='list'||rows.length>3;
  const choices=shape.kind==='url'?externalAction(rows[0]||{},0,display,live):useSelectionPanel?listControls(shape,display,live):actions;
  const title=live?bt('收件端效果 · 模拟','Recipient view · simulated','Visão do destinatário · simulação'):bt('模板预览','Template preview','Prévia do modelo');
  const image=t.format.startsWith('image')&&imageSource(t.media)?'<img class="rp-media" alt="'+bt('消息图片','Message image','Imagem da mensagem')+'" src="'+bx(t.media)+'">':'';
  const reply=live&&j.message?.actionResult;
  const bubble='<article class="rp-message">'+image+'<div class="rp-copy">'+(t.header?'<strong>'+display(t.header)+'</strong>':'')+'<p>'+display(t.body)+'</p>'+(t.footer?'<small>'+display(t.footer)+'</small>':'')+'</div><div class="rp-actions">'+(shape.kind==='carousel'?'':choices)+'</div></article>';
  const message=shape.kind==='carousel'?((t.body||t.header||t.footer||image)?bubble:'')+carouselCards(rows,display,live):bubble;
  return '<section class="rp-panel"><h3>'+title+'</h3><div class="rp-chat"><header>'+bx(j.baName||'Phiz')+'<small>'+bt('商业号会话','Business chat','Conversa comercial')+'</small></header><div class="rp-thread">'+message+''+(reply&&['reply','list'].includes(shape.kind)?'<aside class="rp-answer">'+display(reply.label)+'</aside>':'')+'</div></div>'+(reply?'<details><summary>'+bt('模拟回执','Simulated event','Evento simulado')+'</summary><code>'+bx(JSON.stringify(reply))+'</code></details>':'')+'</section>';
}
bpreview=t=>shapeData(t).kind==='mini'?miniPreview(t):messagePreview(t);
