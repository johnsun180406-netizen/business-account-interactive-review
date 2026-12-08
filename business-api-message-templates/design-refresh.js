/* V0.7 visual system. Presentation only; existing onboarding state and actions are retained. */
function uiIcon(name){
  const paths={grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',book:'<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Z"/><path d="M12 5v15"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',shield:'<path d="m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6Z"/><path d="m8 11 3 3 5-5"/>',code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>',arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>'};
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||paths.grid)+'</svg>';
}
function connectionArtwork(){return `<div class="connection-art" aria-hidden="true"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="orbit orbit-c"></div><svg class="connection-lines" viewBox="0 0 440 270"><path d="M100 90H160Q180 90 180 110V135H250M330 65H300Q280 65 280 95V135H250M125 225H175Q195 225 195 200V135H250M340 210H305Q285 210 285 185V135H250"/><circle cx="100" cy="90" r="4"/><circle cx="330" cy="65" r="4"/><circle cx="125" cy="225" r="4"/><circle cx="340" cy="210" r="4"/></svg><div class="art-hub"><img src="assets/phizchat-icon.svg" alt=""></div><div class="art-node node-code">${uiIcon('code')}<span>API</span></div><div class="art-node node-app">${uiIcon('grid')}</div><div class="art-node node-chat"><i></i><i></i><i></i></div><div class="art-node node-shield">${uiIcon('shield')}</div><span class="art-spark spark-a">✳</span><span class="art-spark spark-b">+</span></div>`;}
function accountFrame(stage){
  const root=document.getElementById('app'),bar=root.querySelector('.prototype-bar');
  const heading=stage.querySelector('h2'),description=stage.querySelector('.sub');
  const descriptionCopy=description?.cloneNode(true);descriptionCopy?.querySelectorAll('br').forEach(br=>br.replaceWith(' '));
  const title=heading?.textContent||'帐号与绑定',subtitle=descriptionCopy?.textContent||'';
  stage.querySelector('.back')?.remove();stage.querySelector('.kicker')?.remove();heading?.remove();description?.remove();
  const profile=stage.querySelector('.account');if(profile)profile.remove();
  stage.className='account-content';stage.removeAttribute('id');
  root.innerHTML=`<div class="console-shell account-shell"><header class="console-header"><div class="console-brand"><img src="assets/phizchat-wordmark.svg" alt="PhizChat"><span>开发者中心</span></div><div class="console-user"><button onclick="toast('公开文档入口')">文档中心 ↗</button><button onclick="go('workspace')">返回控制台</button><span>Demo Developer</span><div class="console-avatar">D</div></div></header><div class="console-layout"><aside class="console-sidebar"><div class="side-caption">WORKSPACE</div><button onclick="go('workspace')"><span class="side-symbol">▦</span>我的应用</button><button onclick="toast('接入指南入口')"><span class="side-symbol">▤</span>接入指南</button><button onclick="toast('开发者通知入口')"><span class="side-symbol">♧</span>开发者通知</button><div class="side-bottom"><button class="active" onclick="go('settings')"><span class="side-symbol">⚙</span>帐号设置</button><span class="console-tiny">© 2026 PhizChat</span></div></aside><section class="console-main"><div class="console-inner"><div class="console-breadcrumb"><button onclick="go('workspace')">开发者中心</button><span>/</span><span>帐号设置</span></div><div class="console-title-row"><div><div class="section-eyebrow">ACCOUNT & CONNECTIONS</div><h1>${safe(title)}</h1><p>${safe(subtitle)}</p></div><span class="privacy-badge">${uiIcon('shield')}<span>统一 PhizChat 身份</span></span></div><div class="profile-slot"></div><div class="account-grid"><section class="account-panel"><div class="panel-heading"><h2>${view==='settings'?'登录与联系方式':'邮箱绑定'}</h2><span class="panel-marker">${uiIcon(view==='settings'?'user':'mail')}</span></div><div class="account-content-slot"></div></section><aside class="identity-panel"><div class="identity-art" aria-hidden="true"><span class="identity-ring"></span><span class="identity-ring ring-two"></span><div><img src="assets/phizchat-icon.svg" alt=""></div><span class="identity-check">✓</span></div><span class="section-eyebrow">ONE ACCOUNT. MORE POSSIBILITIES.</span><h2>一个帐号，统一身份</h2><p>开发者身份将关联至当前 PhizChat 帐号。组织认证和应用权限在开通后单独管理。</p><div class="identity-divider"></div><div class="identity-status">${uiIcon('shield')}<span>PhizChat 帐号</span><b>已连接</b></div><div class="identity-status">${uiIcon('mail')}<span>邮箱</span><b>${emailBound?'已绑定':'可选绑定'}</b></div></aside></div></div></section></div></div>`;
  root.querySelector('.account-content-slot').replaceWith(stage);
  if(profile){profile.classList.add('profile-hero');profile.querySelector('.avatar').innerHTML=uiIcon('user');root.querySelector('.profile-slot').replaceWith(profile);}else root.querySelector('.profile-slot').remove();
  if(bar)root.appendChild(bar);
  stage.querySelectorAll('.binding-row').forEach((row,i)=>{const icon=document.createElement('span');icon.className='binding-symbol';icon.innerHTML=uiIcon(i===0?'shield':'mail');row.prepend(icon);});
}
function enhancePlatformDesign(){
  const root=document.getElementById('app');root.dataset.screen=view;
  document.body.classList.toggle('is-console',flowIds.has(view)||['settings','email','emailSuccess'].includes(view));
  if(['settings','email','emailSuccess'].includes(view)){const stage=root.querySelector('.stage');if(stage)accountFrame(stage);}
  const brand=root.querySelector('.brand');
  if(brand){
    brand.classList.add('brand-editorial');
    const h1=brand.querySelector('h1');if(h1){const parts=h1.innerHTML.split('<br>');h1.innerHTML=parts.length>1?parts[0]+'<br><span>'+parts.slice(1).join('<br>')+'</span>':h1.innerHTML;}
    const list=brand.querySelector('.brand-list');if(list)list.outerHTML=connectionArtwork();
    const foot=brand.querySelector('.brand-foot');if(foot)foot.innerHTML='<span>© 2026 PhizChat</span><span>BUILD. CONNECT. GROW.</span>';
    const eye=brand.querySelector('.eyebrow');if(eye)eye.innerHTML='<span class="live-indicator"></span>PHIZCHAT FOR DEVELOPERS';
    const stage=root.querySelector('.stage');if(stage)stage.classList.add('auth-stage');
  }
  root.querySelectorAll('.side-symbol').forEach(el=>{el.innerHTML=uiIcon(({'▦':'grid','▤':'book','♧':'bell','⚙':'user'})[el.textContent]||'grid');});
  root.querySelectorAll('.case-icon').forEach((el,i)=>el.innerHTML=uiIcon(['code','grid','plus'][i]));
  const sidebar=root.querySelector('.console-sidebar');if(sidebar){const help=document.createElement('div');help.className='sidebar-guide';help.innerHTML=`<span class="guide-icon">${uiIcon('book')}</span><h3>从这里开始构建</h3><p>了解平台能力与接入流程</p><button onclick="toast('公开文档入口')">查看开发文档 ${uiIcon('arrow')}</button>`;sidebar.insertBefore(help,sidebar.querySelector('.side-bottom'));}
  const empty=root.querySelector('.empty-drawing');if(empty){empty.className='app-illustration';empty.setAttribute('aria-hidden','true');empty.innerHTML='<div class="app-layer layer-back"></div><div class="app-layer layer-mid"></div><div class="app-layer layer-front"><span>'+uiIcon('grid')+'</span><i></i><i></i></div><span class="app-orbit-dot"></span>';}
  const banner=root.querySelector('.console-banner');if(view==='workspace'&&banner)banner.classList.add('workspace-welcome');
  const bar=root.querySelector('.prototype-bar');if(bar){const note=bar.querySelector('.proto-note');if(note)note.textContent='V0.7 · 视觉与布局优化';}
}
const renderBeforeDesignRefresh=render;
render=function(){renderBeforeDesignRefresh();enhancePlatformDesign();};
render();
