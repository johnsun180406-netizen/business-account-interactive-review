# Business Account · 版本更新记录 / Changelog / Histórico

当前设计版本 / Current design / Design atual: **v65**

vN 是设计版本，不代表 App 或 API 发布。发布日期按北京时间；历史验证未留存时明确标记。

## v65 · 2026-12-09 · 合并 Lens 与图片搜索

### 中文

合并 Lens 与图片搜索

二期图片搜索、图片长按/详情菜单、快速预览与功能清单

- 依据确认的现有实现，Lens 与 Search 使用同一 API 和流程，合并为“图片搜索”；F086/F088 合并计一项，二期栏目由12项调整为11项。
- 普通图片长按、图片详情搜索和原示例链接复用同一交互，保留加载、结果、失败重试与返回原图；提取文字入口仍独立。

33组回归检查通过，包括唯一栏目、旧入口兼容、提取文字页面转入共享搜索并返回同一原图、取消与迟到结果保护。

页面为本地交互示例，未调用正式图片搜索 API。此次只合并交互稿，不代表修改服务端实现或 Jira。

### English

Merge Lens and Image Search

Phase 2 image search, image menus, quick preview and feature list

- Per the confirmed implementation, Lens and Search share one API and flow. Keep Image Search once; consolidate F086/F088 into one item, reducing the Phase 2 list from 12 to 11.
- Image hold, detail Search and legacy preview links use one flow with loading, results, retry and return to the source. Text extraction stays separate.

33 regression groups passed, including one feature entry, legacy alias, shared Search from the text-extraction view, same-image return, cancellation and late-result protection.

This is a local interaction sample without production API calls. This revision merges prototype flows, not backend implementation or Jira issues.

### Português (BR)

Unificar Lens e Busca por imagem

Busca por imagem da fase 2, menus, prévia e lista de recursos

- Conforme implementação confirmada, Lens e Search usam a mesma API e fluxo. Manter Busca por imagem uma vez; F086/F088 contam como um item, reduzindo a lista de 12 para 11.
- Toque longo, busca nos detalhes e links anteriores usam um fluxo com carregamento, resultados, repetição e retorno. Extração de texto permanece separada.

33 grupos aprovados: item único, alias anterior, busca compartilhada na extração, mesma imagem no retorno, cancelamento e proteção contra resultados tardios.

Exemplo local sem chamar API de produção. A revisão unifica fluxos do protótipo, não implementação de servidor nem Jira.

### Español (México)

Unificar Lens y Búsqueda por imagen

Búsqueda por imagen de fase 2, menús, vista previa y lista

- Según implementación confirmada, Lens y Search usan la misma API y flujo. Conservar Búsqueda por imagen una vez; F086/F088 cuentan como un elemento, reduciendo la lista de 12 a 11.
- Pulsación, búsqueda en detalles y enlaces anteriores usan un flujo con carga, resultados, reintento y regreso. Extracción de texto permanece independiente.

33 grupos aprobados: elemento único, alias anterior, búsqueda compartida desde extracción, misma imagen al regresar, cancelación y protección contra resultados tardíos.

Ejemplo local sin llamar API de producción. Esta revisión unifica flujos del prototipo, no implementación de servidor ni Jira.

## v64 · 2026-12-09 · 补齐普通图片 Lens 可操作示例

### 中文

补齐普通图片 Lens 可操作示例

二期 F086 普通图片 Lens；复用现有总交互入口

- 修复 F086 仅有标题说明而缺少页面渲染的缺口，补充普通图片消息、长按菜单和图片详情更多菜单两个 Lens 入口。
- 补充识别中、相似结果、结果详情、无结果、服务失败、原图无法读取、重试与取消；两个入口使用同一原图并返回原位置。
- 增加四语言状态文案、两张示意图片切换和独立 Lens 快速预览；保持 Search、OCR 与组合模板范围独立。

30组回归检查通过，覆盖两个入口、四类识别结果、取消后的迟到回调、同图重试、返回位置及现有联系人/收藏回归。

识别、加载和结果均为本地示例，不上传图片。正式 Lens 服务、结果来源与可用地区仍需确认；不代表 App/API 已实现或验收。

### English

Add an interactive ordinary-image Lens example

Phase 2 F086 ordinary-image Lens within the existing prototype

- Fix the missing F086 view. Add an ordinary image, hold menu and image-details More menu with Lens entry points.
- Add loading, visual matches, match detail, empty, service-error and unreadable-image states with retry/cancel. Both entries preserve the same image and return location.
- Add four-language states, two illustrative images and a Lens quick preview; keep Search, OCR and template-image scope separate.

30 regression groups passed, covering both entries, recognition states, late callbacks after cancellation, same-image retry, return location and existing contact/favourites flows.

Recognition, loading and results are local samples with no uploads. Actual Lens provider, result source and supported regions remain pending; not App/API implementation or acceptance.

### Português (BR)

Adicionar exemplo interativo de Lens para imagens comuns

F086 Lens em imagens comuns na fase 2 do protótipo existente

- Corrigir a tela ausente F086. Adicionar imagem comum, menu de toque longo e Mais nos detalhes com acesso ao Lens.
- Adicionar carregamento, resultados, detalhes, vazio, falha de serviço e original ilegível, com tentar novamente/cancelar. Preservar imagem e origem.
- Adicionar quatro idiomas, duas imagens ilustrativas e prévia rápida; manter busca, OCR e modelos separados.

30 grupos aprovados: entradas, estados, callbacks após cancelar, repetição com mesma imagem, retorno e regressão de contatos/favoritos.

Reconhecimento, carregamento e resultados são locais, sem upload. Serviço Lens, fonte e regiões pendentes; não comprova implementação ou aceite App/API.

### Español (México)

Agregar ejemplo interactivo de Lens para imágenes normales

F086 Lens en imágenes normales de fase 2 del prototipo existente

- Corregir vista ausente F086. Agregar imagen normal, menú de pulsación y Más en detalles con acceso a Lens.
- Agregar carga, resultados, detalle, vacío, error de servicio y original ilegible, con reintento/cancelación. Conservar imagen y origen.
- Agregar cuatro idiomas, dos imágenes ilustrativas y vista rápida; mantener búsqueda, OCR y plantillas independientes.

30 grupos aprobados: entradas, estados, respuestas tardías tras cancelar, misma imagen, regreso y regresión de contactos/favoritos.

Reconocimiento, carga y resultados son locales, sin subir imágenes. Servicio Lens, fuente y regiones pendientes; no acredita implementación ni aceptación App/API.

[Commit c8bdec4](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/c8bdec4043bb91734bf01a7652ff2d1fa23ea5d2)

## v63 · 2026-12-09 · 联系人直接保存与二期搜索范围修正

### 中文

联系人直接保存与二期搜索范围修正

商业主页、会话卡片、九个测试场景的联系人入口；二期发现商业号

- 添加联系人直接以商户名称保存并显示结果，取消昵称编辑弹层；离线失败不改变原状态，恢复后可重试。
- 二期发现商业号仅新增完整手机号精准搜索；移除 Handle 搜索入口文案、匹配和二期范围说明。

24组回归检查通过，覆盖九场景保存、重复点击、离线重试、四语言搜索及授权独立性；一期测试源数据保持不变。

联系人保存仍为交互模拟；正式通讯录接口接入及跨端同步由App实现验证。

### English

Direct contact save and Phase 2 search scope

Contact entries in profiles, chat cards and nine scenarios; Phase 2 discovery

- Add contact saves directly under the business name with result feedback, removing the nickname form. Offline failure preserves state and supports retry.
- Phase 2 discovery adds exact full-phone search; remove Handle search copy, matching and Phase 2 scope references.

24 regression groups passed: nine-scenario saves, repeated taps, offline retry, four-language search and independent consent. Original scenario data is unchanged.

Contact saving remains a prototype simulation; App contact API integration and cross-device sync require implementation verification.

### Português (BR)

Salvar contato diretamente e ajustar busca da fase 2

Contatos em perfis, cartões e nove cenários; descoberta da fase 2

- Adicionar contato salva com nome da empresa e mostra resultado, sem editar apelido. Falha offline preserva estado e permite tentar novamente.
- Descoberta da fase 2 adiciona busca exata por telefone completo; remover texto e correspondência de identificador do escopo.

24 grupos aprovados: salvar em nove cenários, repetição, falha offline, busca em quatro idiomas e permissão independente. Dados originais preservados.

Salvar contatos é simulação; API de contatos e sincronização exigem validação no App.

### Español (México)

Guardar contacto directamente y ajustar búsqueda de fase 2

Contactos en perfiles, tarjetas y nueve escenarios; descubrimiento de fase 2

- Agregar contacto guarda con nombre de empresa y muestra resultado, sin editar apodo. Error sin conexión conserva estado y permite reintentar.
- Descubrimiento de fase 2 agrega búsqueda exacta por teléfono completo; quitar texto y coincidencia por usuario del alcance.

24 grupos aprobados: guardar en nueve escenarios, repetición, error sin conexión, búsqueda en cuatro idiomas y permiso independiente. Datos originales conservados.

Guardar contactos es simulación; API de contactos y sincronización requieren validación en la App.

[Commit cc7e831](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/cc7e8312357aebdc06683671564419320afec183)

## v62 · 2026-12-09 · 收藏模板保留单一消息时间

### 中文

收藏模板保留单一消息时间

All 中的收藏模板预览；沿用 v61 六类与模板仅 All 规则

- 视觉核验发现模板卡片自带时间，收藏容器又追加了一次时间；保留卡片内时间，去掉外层重复显示，普通消息时间保持原样。

21 组功能检查通过。v61 已在线确认 Images 与 Documents 排除模板，以及 All 可搜索完整文件模板；本补丁继续复核单一时间展示。

媒体示例仍为预览；播放、下载与复用需要原文件。本稿不代表 App/API 已实现或验收。

### English

Keep a single time on saved template cards

Saved template previews in All; retain v61 six-category and All-only rules

- Visual QA found the template's embedded time was repeated by the saved wrapper. Keep the card time and remove the duplicate; ordinary-message times stay unchanged.

Twenty-one functional groups passed. Browser checks confirmed Images/Documents exclude templates while All finds complete file templates; recheck the single-time fix.

Media samples remain previews; playback/download/reuse require originals. This prototype is not App/API acceptance.

### Português (BR)

Manter um único horário nos modelos favoritos

Prévias de modelos em Tudo; manter seis categorias e regra de modelos

- QA visual identificou horário duplicado pelo contêiner. Manter horário do cartão e remover repetição; horários comuns sem alteração.

21 grupos aprovados. Navegador confirmou exclusão de modelos em Imagens/Documentos e busca em Tudo; revisar correção de horário.

Mídias são prévias; reprodução/baixar/reutilizar exige original. Protótipo não comprova aceite App/API.

### Español (México)

Mantener una sola hora en plantillas favoritas

Vistas de plantillas en Todo; conservar seis categorías y regla de plantillas

- QA visual detectó hora duplicada por el contenedor. Conservar hora de tarjeta y quitar repetición; horas normales sin cambio.

21 grupos aprobados. Navegador confirmó exclusión de plantillas en Imágenes/Documentos y búsqueda en Todo; revisar corrección de hora.

Multimedia es vista previa; reproducir/descargar/reutilizar requiere original. Prototipo no acredita aceptación App/API.

[Commit 0da1d31](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/0da1d311ac64cc66232c9456d40a752decdc9568)

## v61 · 2026-12-09 · 收藏列表按消息类型分类，模板仅在 All 展示

### 中文

收藏列表按消息类型分类，模板仅在 All 展示

商业主页收藏消息、二期收藏示例、测试会话收藏、输入区收藏选择

- 按截图增加 All、Text、Images、Videos、Audio、Documents 六类，选中态为底部下划线；普通消息按自身类型归类。
- 模板消息作为整条卡片仅在 All 出现，不因包含图片或文件而出现在 Images、Documents 等分类，也不拆分为多条收藏。
- 收藏项展示发送者、可用的消息日期和类型对应预览：文本气泡、图片、视频封面/时长、音频及文件名。搜索与当前分类取交集，取消搜索保留当前分类，补齐无匹配与空分类反馈。
- 共享收藏入口使用同一分类规则；二期提供显式载入的分类示例，并保留取消收藏、查看原消息及收藏状态独立性。

20 组分类、模板归类、搜索、空状态、收藏移除和既有联系人/搜索/IM 流程检查通过；四语渲染通过。发布后回读线上文件并尝试浏览器视觉校验。

示例媒体用于预览；未附带原文件时不承诺播放、下载或复用。未知消息日期不使用收藏时间代替。本稿不代表 App/API 已实现或验收。

### English

Categorize saved messages; templates appear only in All

Profile saved messages, Phase 2 examples, test-chat favourites and composer favourites picker

- Add screenshot-based All, Text, Images, Videos, Audio and Documents tabs with underline selection. Categorize ordinary messages by their own type.
- Keep each template as one complete card only in All. Embedded images/documents do not place it in media tabs or split it into separate favourites.
- Show sender, available message date and type-specific previews: text, image, video poster/duration, audio and filename. Search intersects the current category; cancel clears search while retaining the category, with no-match/empty feedback.
- Apply the same categories to shared favourites entries. Provide explicitly loaded Phase 2 examples, retaining removal, original-message navigation and independent favourite state.

Twenty category/template/search/empty/removal and existing contact/discovery/IM groups passed, including four locales. Read deployed bytes and attempt browser visual QA after publishing.

Sample media are previews; playback/download/reuse require the original file. Do not replace unknown message dates with saved dates. This prototype is not App/API acceptance.

### Português (BR)

Categorizar favoritos; modelos apenas em Tudo

Favoritos do perfil, exemplos fase 2, conversas de teste e seletor do campo

- Adicionar abas Tudo, Texto, Imagens, Vídeos, Áudio e Documentos com seleção sublinhada; classificar mensagens comuns pelo próprio tipo.
- Manter cada modelo como cartão completo só em Tudo. Imagens/documentos internos não geram categorias extras nem favoritos separados.
- Mostrar remetente, data disponível e prévias por tipo: texto, imagem, capa/duração, áudio e arquivo. Busca cruza a categoria; cancelar limpa busca mantendo categoria, com estados vazios.
- Aplicar categorias aos acessos compartilhados. Fornecer exemplos explícitos na fase 2, mantendo remoção, origem e estado independente.

20 grupos aprovados de categorias/modelos/busca/vazio/remoção e fluxos anteriores, em quatro idiomas. Conferir arquivos e tentar QA visual após publicar.

Mídias são prévias; reprodução/baixar/reutilizar exige original. Não substituir datas desconhecidas pela data de salvar. Protótipo não comprova aceite App/API.

### Español (México)

Clasificar favoritos; plantillas solo en Todo

Favoritos del perfil, ejemplos fase 2, chats de prueba y selector del campo

- Agregar pestañas Todo, Texto, Imágenes, Videos, Audio y Documentos con selección subrayada; clasificar mensajes normales por su tipo.
- Mantener cada plantilla como tarjeta completa solo en Todo. Imágenes/documentos internos no generan categorías extra ni favoritos separados.
- Mostrar remitente, fecha disponible y vistas por tipo: texto, imagen, portada/duración, audio y archivo. Búsqueda intersecta categoría; cancelar limpia búsqueda conservando categoría, con estados vacíos.
- Aplicar categorías a accesos compartidos. Ofrecer ejemplos explícitos en fase 2, conservando eliminación, origen y estado independiente.

20 grupos aprobados de categorías/plantillas/búsqueda/vacío/eliminación y flujos previos, en cuatro idiomas. Verificar archivos e intentar QA visual al publicar.

Multimedia es vista previa; reproducir/descargar/reutilizar requiere original. No sustituir fecha desconocida por fecha guardada. Prototipo no acredita aceptación App/API.

[Commit 53937cf](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/53937cfd5b5d13c35f0798961b715d4fc4019d82)

## v60 · 2026-12-09 · 接回商业主页及发现入口，补齐 B2B-414 会话导航

### 中文

接回商业主页及发现入口，补齐 B2B-414 会话导航

商业主页添加联系人、发现商业号、二期清单、商业会话与测试会话导航

- 添加联系人复用商业主页原有入口、保存弹层及联系人状态，去掉二期独立添加页面；保存后联系人、通知许可和会话创建分别管理。
- 在原发现商业号搜索框加入完整国际手机号精准匹配，保留名称及准确 Handle 搜索；搜索结果进入原商业主页，返回可回到搜索结果，不自动创建会话。
- 新增 B2B-414 并关联原单：返回箭头旁消息数复用同版本 IM 口径；按截图展示浮动日期、双向跨日期滚动、加载更早历史及回到底部。12 项二期交互保留原有删除范围。

14 组原入口、搜索、联系人保存、收藏回归和 IM 导航检查通过，包含四语日期显示及源测试数据保留。发布后检查原主页与搜索页面，以及 B2B-414 滚动行为。

B2B-414 未另定义计数范围、零值格式及浮层时序，均以同版本普通 IM 为准；13 及演示时序不是固定产品参数。本稿不代表客户端/API 已实现。

### English

Reuse profile/discovery entries and add B2B-414 chat navigation

Business-profile contacts, discovery, Phase 2 list and business/test-chat navigation

- Reuse the existing business-profile Add contact entry, save sheet and contact state; remove the standalone Phase 2 form. Saving contacts remains independent of consent and chat creation.
- Add full international phone exact matching to the existing discovery input, retaining name/exact handle search. Results open the existing profile and return to search without creating a chat.
- Add B2B-414 with its original Jira link: reuse same-build IM back-count rules and screenshot-based floating dates, bidirectional date scrolling, older history and jump to bottom. Phase 2 has 12 items; prior removals remain.

Fourteen original-entry/search/contact-save/favourites/IM groups passed, including localized dates and original scenario data. Check published profile/discovery and B2B-414 scrolling.

B2B-414 defers count scope, zero format and indicator timing to same-build IM. 13 and demo timing are not fixed product parameters. This prototype does not prove client/API implementation.

### Português (BR)

Reutilizar perfil/descoberta e incluir navegação B2B-414

Contatos no perfil, descoberta, lista fase 2 e navegação das conversas

- Reutilizar entrada, painel e estado existentes no perfil; remover formulário paralelo. Salvar contato é independente de permissão/criação de conversa.
- Adicionar telefone internacional exato ao campo existente, mantendo nome/identificador. Resultados abrem perfil existente e retornam à busca sem criar conversa.
- Incluir B2B-414 e link original: contagem IM da mesma versão, data flutuante, rolagem bidirecional, histórico anterior e voltar ao fim. 12 itens; exclusões preservadas.

14 grupos aprovados para entradas, busca, contatos, favoritos e IM, com datas localizadas e dados originais. Verificar páginas e rolagem publicadas.

Escopo, zero e tempo seguem IM da mesma versão. 13 e tempo do exemplo não são parâmetros fixos. Protótipo não comprova implementação App/API.

### Español (México)

Reutilizar perfil/búsqueda e incluir navegación B2B-414

Contactos del perfil, búsqueda, lista fase 2 y navegación de chats

- Reutilizar acceso, panel y estado existentes del perfil; quitar formulario paralelo. Guardar contacto es independiente de permiso/creación de chat.
- Agregar teléfono internacional exacto al campo existente, conservando nombre/usuario. Resultados abren perfil existente y vuelven a búsqueda sin crear chat.
- Incluir B2B-414 y enlace original: conteo IM de misma versión, fecha flotante, desplazamiento bidireccional, historial anterior y volver al final. 12 elementos; exclusiones conservadas.

14 grupos aprobados de accesos, búsqueda, contactos, favoritos e IM, con fechas localizadas y datos originales. Verificar páginas y desplazamiento publicados.

Alcance, cero y tiempos siguen IM de misma versión. 13 y tiempo de ejemplo no son parámetros fijos. Prototipo no acredita implementación App/API.

[Commit d940fa5](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/d940fa59670b7cbeae59a0c764267d4dda8a6ea0)

## v59 · 2026-12-09 · 首页收藏会话显示筛选与选中状态

### 中文

首页收藏会话显示筛选与选中状态

首页会话列表、收藏会话入口、二期收藏分类

- 修复收藏筛选已生效但筛选栏隐藏的问题：收藏商业会话后首页显示收藏筛选，入口打开时明确选中；取消收藏后保留空状态和返回全部的入口。
- 二期分组改为收藏，延续 v58 的 11 项范围、手机号精准搜索和三种模板集中收藏。

11 组功能检查通过，增加首页收藏筛选选中态断言；v58 线上已检查模板展示、模板收藏和首页同步，补丁发布后复核筛选可见性。

本稿为交互原型，不代表 App/API 实现或验收。

### English

Show home favourites filter and selection

Home chat list, chat favourites entry and Phase 2 favourites group

- Fix hidden filter controls while favourites filtering is active. Show Favourites after saving a business chat and select it when opened. Removing the last favourite keeps an empty state and All navigation.
- Rename the Phase 2 group to Favourites and retain v58 scope: 11 items, exact phone search and three grouped template styles.

Eleven functional groups passed with an added selected-filter assertion. v58 browser checks covered template display/save and home sync; recheck filter visibility after publishing the patch.

Interaction prototype, not App/API implementation or acceptance.

### Português (BR)

Exibir filtro Favoritos e seleção no início

Lista inicial, entrada de favoritos e grupo da fase 2

- Corrigir controles ocultos com filtro ativo. Exibir Favoritos ao salvar conversa e selecionar ao abrir. Ao remover a última, manter vazio e acesso a Todas.
- Renomear grupo para Favoritos e manter escopo v58: 11 itens, busca exata e três estilos de modelo.

Onze grupos aprovados com verificação de filtro selecionado. v58 validado no navegador para modelos e sincronização; revisar visibilidade após publicar.

Protótipo de interação, sem comprovar implementação ou aceite App/API.

### Español (México)

Mostrar filtro Favoritos y selección en inicio

Lista inicial, acceso a favoritos y grupo fase 2

- Corregir controles ocultos con filtro activo. Mostrar Favoritos al guardar chat y seleccionarlo al abrir. Al quitar el último, conservar vacío y acceso a Todos.
- Renombrar grupo a Favoritos y conservar alcance v58: 11 elementos, búsqueda exacta y tres estilos de plantilla.

Once grupos aprobados con comprobación de filtro seleccionado. v58 revisado en navegador para plantillas y sincronización; revisar visibilidad tras publicar.

Prototipo de interacción, sin acreditar implementación ni aceptación App/API.

[Commit 7554f1a](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/7554f1a2e8149787b65628058743d389650451f9)

## v58 · 2026-12-09 · 精简二期范围、增加手机号精准搜索并汇总模板收藏

### 中文

精简二期范围、增加手机号精准搜索并汇总模板收藏

二期功能清单、手机号搜索、消息收藏与首页收藏会话

- 手机号与 handle 搜索改为增加手机号精准搜索；完整国际手机号精确匹配，处理空输入、无匹配与无效格式，不自动创建会话。
- 移除桌面端同步与兼容、短链落地与直达会话、帮助中心商业号说明、商业号 handle 展示、首条 Push 商业号头像、富文本展示范围及 F072；二期保留 11 项，原有一期交互保留。
- 收藏消息同页汇总文本、图片和文件三种本期模板，复用会话卡片样式；分别收藏、取消收藏、保存后查看卡片及返回原消息。
- 收藏会话入口直接打开首页 Favourites 筛选；添加与取消共用状态，首页实时显示或移除对应商业会话，与消息收藏独立。

11 组范围、搜索、收藏与首页联动检查通过，包含四语渲染与源场景保留检查；发布后回读线上文件。

交互演示不代表 App/API 已实现或验收；真实搜索仍需遵循服务端可见性与可用性规则。

### English

Refine Phase 2, add exact phone search and group template favourites

Phase 2 list, phone search, saved messages and home favourite chats

- Replace phone/handle scope with exact phone-number search; match full international numbers, handle empty/invalid/no-match states and do not create chats automatically.
- Remove desktop sync, short-link routing, business help, handle display, first-push avatar, rich-text scope and F072. Retain 11 Phase 2 items and preserve existing Phase 1 flows.
- Group current-phase text, image and document templates on the same favourites screen using chat card styles; save/remove separately, view saved cards and return to originals.
- Open the actual home Favourites filter from chat favourites; add/remove share state and immediately show/hide the business chat, independently of saved messages.

Eleven scope/search/favourites/home integration groups passed, including four-language rendering and source-scenario preservation. Read back deployed files after publication.

Interaction preview is not App/API implementation or acceptance. Live search must enforce server visibility and availability rules.

### Português (BR)

Ajustar fase 2, busca exata por telefone e favoritos de modelos

Lista da fase 2, busca por telefone, mensagens salvas e conversas favoritas

- Substituir escopo telefone/handle por busca exata do número internacional completo; tratar vazio, inválido e sem resultado, sem criar conversa.
- Remover sincronização desktop, links curtos, ajuda, handle, avatar do primeiro push, texto formatado e F072. Manter 11 itens e fluxos da fase 1.
- Reunir modelos de texto, imagem e documento na mesma tela, com estilo da conversa; salvar/remover separadamente, ver cartões e originais.
- Abrir filtro Favoritos real da página inicial; adicionar/remover compartilha estado e atualiza conversa imediatamente, independente de mensagens salvas.

Aprovados 11 grupos de escopo/busca/favoritos/início, quatro idiomas e preservação dos cenários. Conferir arquivos publicados.

Prévia não comprova implementação ou aceite App/API. Busca real deve respeitar visibilidade/disponibilidade do servidor.

### Español (México)

Ajustar fase 2, búsqueda exacta por teléfono y favoritos de plantillas

Lista fase 2, búsqueda por teléfono, mensajes guardados y chats favoritos

- Sustituir alcance teléfono/handle por búsqueda exacta del número internacional completo; tratar vacío, inválido y sin resultado, sin crear chat.
- Quitar sincronización desktop, enlaces cortos, ayuda, handle, avatar del primer push, texto enriquecido y F072. Conservar 11 elementos y flujos de fase 1.
- Reunir plantillas de texto, imagen y documento en una pantalla, con estilo del chat; guardar/quitar por separado, ver tarjetas y originales.
- Abrir filtro Favoritos real de inicio; agregar/quitar comparte estado y actualiza el chat inmediatamente, independiente de mensajes guardados.

Pasaron 11 grupos de alcance/búsqueda/favoritos/inicio, cuatro idiomas y preservación de escenarios. Verificar archivos publicados.

La vista no acredita implementación ni aceptación App/API. La búsqueda real debe respetar visibilidad/disponibilidad del servidor.

[Commit cb8049e](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/cb8049e367ff68438769e7285725f8d21ee2278b)

## v57 · 2026-12-08 · 二期收敛 App 范围并补齐消息／会话收藏

### 中文

二期收敛 App 范围并补齐消息／会话收藏

二期 App 栏目、商业主页、消息长按、图片菜单、收藏列表与会话筛选

- 移除模板生命周期、内部指标看板、API 服务开通、模板申请/审核、API 字段文档和受控发送测试等 7 项非 App 场景。保留用户侧通知选择，移除商户发送操作。
- 新增收藏消息场景：长按收藏/取消、收藏列表、查看原消息、去重和空状态；接入商业主页、文本/图片菜单与输入区收藏选择。
- 新增收藏会话场景：商业主页、列表长按/更多菜单统一 Add to Favourites / Remove from Favourites，与会话列表收藏筛选同步；和消息收藏、联系人、通知许可独立。

9 组 App 范围/收藏功能检查及四语渲染通过；视频 7 组与源场景回归通过。发布后核对真实页面的主页、收藏列表与筛选联动。

本轮为 App 交互演示，不代表客户端/API 实现验收。收藏、通知许可和服务窗口分别管理；视频仍采用真实大小读取及模拟处理/上传。

### English

Focus Phase 2 on App interactions and complete message/chat favourites

Phase 2 App section, business profile, message context menus, image menu, saved messages and chat filters

- Remove seven non-App scenarios: template lifecycle, internal metrics, API activation, template intake/review, API field docs and controlled send tests. Keep App-side notification choices and remove merchant sending controls.
- Add message favourites: save/remove via context menu, saved list, view original, identity deduplication and empty state; connect profile, text/image menus and composer picker.
- Add chat favourites with consistent Add to Favourites / Remove from Favourites in profile, list long-press/More menus and Favourites filter. Keep separate from message favourites, contacts and consent.

Nine App-scope/favourites groups and four-language rendering passed; seven video groups and source-scenario regression passed. Verify profile, saved list and filter integration in the published browser.

App interaction preview, not client/API acceptance. Favourites, notification consent and service windows are independent. Video keeps real size reading with simulated processing/upload.

### Português (BR)

Focar a fase 2 no App e completar favoritos de mensagens/conversas

Seção App, perfil, menus de mensagens/imagens, mensagens favoritas e filtros

- Remover sete cenários fora do App: ciclo de modelos, métricas, ativação API, solicitação/revisão, documentação e testes internos. Manter escolhas do usuário sem controles de envio da empresa.
- Adicionar favoritos de mensagens: salvar/remover, lista, original, deduplicação e vazio; integrar perfil, menus e seletor do campo.
- Adicionar favoritos de conversa consistentes no perfil, pressão longa/Mais e filtro. Independentes de mensagens, contatos e permissão.

Aprovados nove grupos de escopo/favoritos, quatro idiomas, sete de vídeo e regressão de origem. Verificar perfil, lista e filtro no navegador publicado.

Prévia de interação, sem aceite App/API. Favoritos, permissão e janela independentes. Vídeo com tamanho real e processamento/envio simulados.

### Español (México)

Centrar fase 2 en App y completar favoritos de mensajes/chats

Sección App, perfil, menús de mensajes/imágenes, mensajes favoritos y filtros

- Quitar siete escenarios ajenos al App: ciclo de plantillas, métricas, activación API, solicitud/revisión, documentación y pruebas internas. Conservar elecciones del usuario sin controles de envío de empresa.
- Añadir favoritos de mensajes: guardar/quitar, lista, original, deduplicación y vacío; integrar perfil, menús y selector del campo.
- Añadir favoritos de chat coherentes en perfil, pulsación/Más y filtro. Independientes de mensajes, contactos y permisos.

Pasaron nueve grupos de alcance/favoritos, cuatro idiomas, siete de video y regresión de origen. Verificar perfil, lista y filtro en navegador publicado.

Vista de interacción, sin aceptación App/API. Favoritos, permiso y ventana independientes. Video con tamaño real y proceso/subida simulados.

[Commit 3492ca9](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/3492ca9ebc654417dc688a80c32ed674507ac302)

## v56 · 2026-12-08 · 修正视频发送按钮及二期面板选中态

### 中文

修正视频发送按钮及二期面板选中态

二期视频、存储筛选、Emoji/GIF/贴纸及文本/图片菜单样式

- 解决总交互旧按钮样式覆盖新组件的问题，恢复绿色发送主按钮、分类/面板选中态与菜单布局；状态与权限规则不变。

v55 在线确认混选两个可用视频自动完成、超限不发送；本版样式修复后复查按钮颜色、筛选/面板选中态及原状态检查。

视频处理与发送仍为本地模拟；真实文件大小校验及100 MB边界沿用v54/v55说明，不代表客户端或API验收。

### English

Fix video-send styling and Phase 2 panel selected states

Phase 2 video, storage filters, Emoji/GIF/stickers and text/image menus

- Scope new component styles to override legacy button resets, restoring green primary send buttons, filter/panel selection and menu layout. State and permission rules unchanged.

v55 browser verified two eligible mixed-selection videos complete automatically and oversized items do not send. Recheck button colors, filter/panel selection and state regression after the style fix.

Video processing/sending remain local simulations. Real size validation and the 100 MB demo boundary follow v54/v55; not App/API acceptance.

### Português (BR)

Corrigir botão de vídeo e seleção dos painéis

Vídeo, filtros, emojis/GIFs/figurinhas e menus de texto/imagem

- Isolar estilos para superar redefinições antigas, restaurando botão verde, seleção e menus. Estados e permissões mantidos.

No navegador v55, dois vídeos válidos concluíram automaticamente e o excedente não foi enviado. Revisar cores, seleção e regressão após correção.

Processamento/envio continuam simulados. Validação real e limite de 100 MB seguem v54/v55; sem aceite App/API.

### Español (México)

Corregir botón de video y selección de paneles

Video, filtros, emojis/GIF/stickers y menús de texto/imagen

- Aislar estilos para superar reglas antiguas, restaurando botón verde, selección y menús. Estados y permisos conservados.

En navegador v55, dos videos válidos terminaron automáticamente y el excesivo no se envió. Revisar colores, selección y regresión tras corregir.

Procesamiento/envío siguen simulados. Validación real y límite 100 MB siguen v54/v55; sin aceptación App/API.

[Commit 6426d59](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/6426d5917a73f4cf70a0594b8e2bc890a95e1505)

## v55 · 2026-12-08 · 按截图补齐存储筛选、表情面板与消息菜单

### 中文

按截图补齐存储筛选、表情面板与消息菜单

二期 F077、F039、F085、F087、F088 及 F089 提示样式；一期保留

- 存储增加 All/Chat/Channels/Business 筛选、会话明细、分类汇总和空/零/未知区分，不新增清理动作。
- 按截图复用 Emoji/GIF/贴纸用户上行面板：Emoji 插入输入框，GIF 预览确认后发送，贴纸点选发送；不据此开放企业下行 API。
- 普通文本长按补 Search；图片详情 More 按截图增加 Extract text/Search 及现有图片操作，保留原图、返回位置及失败重试。
- 视频超限增加截图风格的会话内深色提示；大小规则沿用已确认 100 MB，未采用截图中的 800 MB。

6 组新增参考交互检查及四语检查通过；视频 7 组、二期场景 11 组和一期源场景回归通过。版本与离线包校验通过；发布后核对浏览器展示。

设计演示不代表 App/API 验收。GIF 与贴纸使用本地交互示例；企业下行支持、搜索/识别真实数据源与 MIME/字节最终口径待确认。视频转码与上传为本地模拟；100 MB 在演示中按 100,000,000 字节校验。

### English

Align storage filters, media panels and message menus with supplied references

Phase 2 F077/F039/F085/F087/F088 and F089 feedback styling; Phase 1 preserved

- Add All/Chat/Channels/Business storage filters, conversation details, totals and distinct empty/zero/unknown states, without new cleanup actions.
- Reuse user-uplink Emoji/GIF/sticker panels: insert Emoji into composer, preview GIF before sending, send stickers on tap; no implied business-downlink API support.
- Restore Search in ordinary-text context menus and reference-style Extract text/Search in image-detail More sheets, with existing image actions, preserved context and retry.
- Add a reference-style dark in-chat warning for oversized video. Retain the agreed 100 MB limit, not the screenshot’s 800 MB.

Six reference-flow groups and four-language checks passed; seven video groups, eleven Phase 2 groups and Phase 1 source regression passed. Version/offline package checks passed. Published browser visuals checked separately.

Design preview does not prove App/API acceptance. GIF/stickers use local interaction examples. Business downlink support, live search/recognition sources and final MIME/byte rules remain pending. Video conversion/upload are simulated; demo validates 100 MB as 100,000,000 bytes.

### Português (BR)

Alinhar filtros, painéis de mídia e menus às referências

F077/F039/F085/F087/F088 e estilo F089 da fase 2; fase 1 preservada

- Adicionar filtros All/Chat/Channels/Business, detalhes, totais e vazio/zero/desconhecido distintos, sem novas ações de limpeza.
- Reutilizar painéis de envio do usuário: emoji no campo, GIF com prévia e figurinha ao tocar; sem implicar API de envio da empresa.
- Restaurar Search no texto e Extract text/Search no menu More da imagem, com ações existentes, contexto preservado e repetição.
- Adicionar aviso escuro na conversa para vídeo acima do limite. Manter 100 MB acordados, não os 800 MB da imagem.

Aprovados seis grupos de referência e quatro idiomas, sete de vídeo, onze da fase 2 e regressão da fase 1. Versão/pacote consistentes; navegador publicado verificado separadamente.

Prévia não comprova aceite. GIFs/figurinhas são exemplos locais. API de envio da empresa, fontes reais e MIME/bytes finais pendentes. Conversão/envio de vídeo simulados; 100 MB = 100.000.000 bytes na demonstração.

### Español (México)

Alinear filtros, paneles multimedia y menús con las referencias

F077/F039/F085/F087/F088 y estilo F089 de fase 2; fase 1 conservada

- Añadir filtros All/Chat/Channels/Business, detalles, totales y vacío/cero/desconocido distintos, sin nuevas acciones de limpieza.
- Reutilizar paneles de envío del usuario: emoji al campo, GIF con vista y sticker al tocar; sin implicar API de envío de empresa.
- Restaurar Search en texto y Extract text/Search en More de imagen, con acciones existentes, contexto conservado y reintento.
- Añadir aviso oscuro en chat para video excesivo. Mantener 100 MB acordados, no los 800 MB de la imagen.

Pasaron seis grupos de referencia y cuatro idiomas, siete de video, once de fase 2 y regresión de fase 1. Versión/paquete consistentes; navegador publicado verificado aparte.

La vista no acredita aceptación. GIF/stickers son ejemplos locales. API de empresa, fuentes reales y MIME/bytes finales pendientes. Conversión/subida simuladas; 100 MB = 100,000,000 bytes en la demostración.

[Commit 88f2de8](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/88f2de8c936be5d9afd61eb2d184b987b79ff792)

## v54 · 2026-12-08 · 优化视频原文件校验与自动处理 Loading

### 中文

优化视频原文件校验与自动处理 Loading

二期 F089 视频发送场景及独立预览文件；保留其他功能与一期流程

- 新增本地多选视频入口，读取原文件字节并在转码前校验。超限逐项跳过，其他可用文件继续。演示采用 100,000,000 字节边界，最终口径待接口确认。
- 按 PhizChat 会话样式演示自动读取、转码 Loading、上传进度及发送成功；支持逐项取消、读取/处理/发送失败与只重试失败项。
- 提供正常、超限、混选、100 MB 边界及三类失败样例，增加独立视频预览入口，保留四语及二期其他 22 项。

视频状态机 7 组检查、二期 11 组回归与四语渲染检查通过；校验精确边界、超限不创建读取预览/转码/上传任务、混选、取消、失败重试、暂停恢复及隔离；发布后另做浏览器交互核对。

本地文件大小为真实校验；转码、上传及送达均为本地模拟，不代表 App/API 实现或验收，不实际向商户发送文件。最终字节口径、MIME 与真实进度事件待接口确认。企业下行视频仍不开放。

### English

Improve original-video validation and automatic processing feedback

Phase 2 F089 video-sending flow and standalone preview; other features and Phase 1 preserved

- Add local multi-video selection and original-byte validation before conversion. Skip oversized items individually while allowing eligible files. Demo uses 100,000,000 bytes; final byte rules need API agreement.
- Use PhizChat chat styling for automatic reading, conversion loading, upload progress and sent states. Support per-item cancellation, read/conversion/upload failures and failed-item-only retry.
- Provide normal, oversized, mixed, exact-boundary and three failure samples, a standalone video preview, four languages and the other 22 Phase 2 features.

Seven video test groups, eleven Phase 2 regression groups and four-language rendering checks passed: exact byte boundary, oversized originals skip preview/conversion/upload, mixed selection, cancellation, retry, pause/resume and isolation. Published browser interaction is checked separately.

Local size validation is real; conversion, upload and delivery are local simulations, not App/API implementation or acceptance. No files are actually sent to the business. Final byte/MIME/progress rules need API agreement. Business video downlink stays unavailable.

### Português (BR)

Melhorar validação do vídeo original e progresso automático

Fluxo F089 e prévia independente; demais recursos e fase 1 preservados

- Adicionar seleção local múltipla e validação de bytes antes da conversão. Ignorar excedentes e permitir demais. Demonstração usa 100.000.000 bytes; regra final depende da API.
- Usar estilo de conversa para leitura automática, processamento, progresso e envio. Cancelar por item, simular falhas e repetir só o item com falha.
- Oferecer amostras normais, excedentes, mistas, de limite e três falhas; prévia independente, quatro idiomas e demais 22 recursos.

Aprovados sete grupos de vídeo, onze de regressão e quatro idiomas: limite exato, excedentes sem prévia/conversão/envio, seleção mista, cancelamento, repetição, pausa e isolamento. Navegador verificado separadamente.

Tamanho local é validado de verdade; conversão, envio e entrega são simulações, sem comprovar implementação. Arquivos não são enviados à empresa. Bytes/MIME/eventos finais dependem da API. Vídeo da empresa indisponível.

### Español (México)

Mejorar validación del video original y progreso automático

Flujo F089 y vista independiente; demás funciones y fase 1 conservadas

- Añadir selección local múltiple y validación de bytes antes de convertir. Omitir excesivos y permitir los demás. Se usan 100,000,000 bytes; regla final depende de API.
- Usar estilo de chat para lectura automática, procesamiento, progreso y envío. Cancelar por elemento, simular errores y reintentar solo el fallido.
- Ofrecer ejemplos normales, excesivos, mixtos, de límite y tres errores; vista independiente, cuatro idiomas y las otras 22 funciones.

Pasaron siete grupos de video, once de regresión y cuatro idiomas: límite exacto, excesivos sin vista/conversión/envío, mezcla, cancelación, reintento, pausa y aislamiento. Navegador verificado aparte.

El tamaño local se valida realmente; conversión, subida y entrega son simulaciones, sin acreditar implementación. No se envían archivos a la empresa. Bytes/MIME/eventos finales dependen de API. Video de empresa no disponible.

## v53 · 2026-12-08 · 新增独立二期功能交互栏目（23 项）

### 中文

新增独立二期功能交互栏目（23 项）

总交互导航、二期 23 项功能场景、四语交互与版本记录；一期流程不变

- 按 12 月 8 日二期 PRD 的 23 项清单新增独立栏目，按 App 与访问入口、消息交互、商业消息与运营、开发者与模板配置分组；每项链接需求与验收依据。
- 演示联系人保存与失败重试、短链矩阵、Push 隐私、桌面幂等、用户上行视频原文件校验、文本 Search 与图片 Lens/OCR/Search。
- 演示 Marketing 独立许可、首条与后续发送，模板人工受理／审核／版本变更／受控测试，以及服务开通与指标复算；待确认和暂缓能力单独标明。

23 项×4 语渲染、11 组状态与回归检查通过；9 个一期源场景保持一致，二期状态与一期隔离；版本与离线包装一致性检查通过。本地浏览器预览连接超时，发布后另核对可用性。

交互演示不代表实现验收。短链与一期差异、白名单粒度、手机号/handle 映射、Emoji/贴纸方向、搜索与识别数据源、富文本范围、Marketing 准入/频控/容量仍待签核；模板自助 UI 暂缓。Authentication、外部 Opt-in 登记及完整商业号后台不在本轮。

### English

Add a dedicated Phase 2 interaction section (23 features)

Main navigation, 23 Phase 2 scenarios, four-language interaction and history; Phase 1 flows preserved

- Create a separate section for all 23 features in the December 8 Phase 2 PRD, grouped by App/entry paths, messaging, business operations and developer/template configuration, with source and acceptance links.
- Demonstrate contact saving/retry, short-link routing, push privacy, desktop idempotency, original user-video validation, text Search and image Lens/OCR/Search.
- Demonstrate independent Marketing consent, first/follow-up sending, manual template intake/review/versioning/controlled testing, service activation and metric recomputation. Mark pending/deferred capabilities separately.

23 × 4 language renders and 11 state/regression groups passed. Nine Phase 1 source scenarios remain unchanged; Phase 2 state is isolated. Version/offline package checks passed. Local browser preview timed out; publication availability is checked separately.

Prototype is not implementation acceptance. Routing conflict, whitelist granularity, phone/handle mapping, emoji/sticker directions, search/recognition sources, rich text and Marketing admission/rates/capacity require approval. Self-service template UI deferred. Authentication, external Opt-in registration and full business administration excluded.

### Português (BR)

Adicionar seção de interações da fase 2 (23 recursos)

Navegação, 23 cenários, quatro idiomas e histórico; fluxos da fase 1 preservados

- Criar seção para os 23 recursos do PRD de 8 de dezembro, agrupados por App/acessos, mensagens, operação e desenvolvedor/modelos, com fontes e critérios.
- Demonstrar contatos e repetição, links curtos, privacidade push, idempotência no desktop, vídeo original do usuário e Search/Lens/OCR.
- Demonstrar permissão independente de marketing, primeiro e próximos envios, recebimento/revisão/versões/teste de modelos, ativação e recálculo. Sinalizar pendências e adiamentos.

Aprovadas 23 × 4 renderizações e 11 grupos de estados/regressão. Nove cenários da fase 1 preservados e estado isolado. Versão/pacote consistentes. Prévia local expirou; disponibilidade publicada verificada separadamente.

Prévia não comprova implementação. Roteamento, lista, identidade, emojis/figurinhas, fontes de busca, texto formatado e critérios/frequência/capacidade de marketing dependem de aprovação. UI autônoma de modelos adiada. Sem Authentication, registro externo de Opt-in ou administração completa.

### Español (México)

Añadir sección de interacciones de fase 2 (23 funciones)

Navegación, 23 escenarios, cuatro idiomas e historial; flujos de fase 1 conservados

- Crear sección para las 23 funciones del PRD del 8 de diciembre, agrupadas por App/accesos, mensajes, operación y desarrollador/plantillas, con fuentes y criterios.
- Demostrar contactos y reintentos, enlaces cortos, privacidad push, idempotencia en escritorio, video original del usuario y Search/Lens/OCR.
- Demostrar permiso independiente Marketing, primer envío y siguientes, recepción/revisión/versiones/pruebas de plantillas, activación y recálculo. Señalar pendientes y aplazados.

Pasaron 23 × 4 renderizados y 11 grupos de estado/regresión. Nueve escenarios de fase 1 conservados y estado aislado. Versión/paquete consistentes. La vista local agotó tiempo; disponibilidad publicada se verifica aparte.

La vista no acredita implementación. Rutas, lista, identidad, emojis/stickers, fuentes de búsqueda, texto enriquecido y acceso/frecuencia/capacidad Marketing requieren aprobación. UI autoservicio de plantillas aplazada. Sin Authentication, registro Opt-in externo ni administración completa.

[Commit 4501a84](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/4501a84d50d5664d09a4cacc83a4723b8a8d8c1a)

## v52 · 2026-12-02 · 补充首条 Utility 下行自动创建会话说明

### 中文

补充首条 Utility 下行自动创建会话说明

通用交互说明、首次联系说明、未开启服务窗口预览、会话列表备注及账单/配送/就诊预约场景

- 首条 Utility 通过发送及投递资格校验后，无会话时自动创建商业会话并保留列表记录；已有会话直接复用。
- 创建会话不以用户打开通知、进入会话或接受授权为前提；不会自动接受 Utility 通知，也不会自动开启服务窗口。
- 在账单与费用、配送状态、就诊预约的第一步补充交互说明；保留原文件中的场景、消息、按钮和时间。

四语说明及36组场景备注检查通过；9个源场景数据保持一致；原型状态检查确认接受授权不自动开窗、有效用户上行才开窗。版本与包装一致性检查通过；本轮未新增浏览器视觉验收。

本次仅补充交互说明，不代表 App/API 自动创建会话逻辑已实现或验收；沿用现有待确认项。

### English

Clarify automatic conversation creation for the first Utility message

General and first-contact notes, no-service-window preview, chat-list notes and bill/delivery/appointment scenarios

- After the first Utility message passes sending and delivery eligibility checks, automatically create and retain a conversation if absent; otherwise reuse the existing conversation.
- Conversation creation does not wait for notification opening, chat entry or consent, and neither accepts Utility notifications nor opens a service window.
- Add interaction notes to the first step of bill, delivery and appointment scenarios while preserving source scenarios, messages, buttons and times.

Four-language copy and 36 scenario-note checks passed; all nine source scenarios remain unchanged. Prototype state checks confirm consent does not open a window, while a valid user message does. Version/package consistency checks passed; no new browser visual QA in this round.

Interaction documentation only; this does not establish implementation or acceptance of automatic conversation creation in App/API. Existing follow-ups remain.

### Português (BR)

Esclarecer a criação automática da conversa na primeira mensagem Utility

Notas gerais e de primeiro contato, prévia sem janela de atendimento, notas da lista e cenários de fatura/entrega/consulta

- Após a primeira mensagem Utility passar pelas verificações de envio e entrega, criar e manter automaticamente a conversa se não existir; caso contrário, reutilizar a existente.
- A criação não aguarda a abertura da notificação, a entrada na conversa ou a autorização, e não autoriza notificações Utility nem abre uma janela de atendimento.
- Adicionar notas à primeira etapa dos cenários de fatura, entrega e consulta, preservando cenários, mensagens, botões e horários da fonte.

Aprovadas as notas em quatro idiomas e 36 verificações de cenários; os nove cenários de origem permanecem iguais. A autorização não abre a janela, mas uma mensagem válida do usuário abre. Versão e pacote consistentes; sem nova validação visual no navegador nesta rodada.

Apenas documentação de interação; não comprova implementação ou aceite da criação automática no App/API. Pendências existentes permanecem.

### Español (México)

Aclarar la creación automática del chat con el primer mensaje Utility

Notas generales y de primer contacto, vista sin ventana de servicio, notas de la lista y escenarios de factura/entrega/cita

- Tras validar la elegibilidad de envío y entrega del primer mensaje Utility, crear y conservar automáticamente el chat si no existe; de lo contrario, reutilizar el existente.
- La creación no espera a que se abra la notificación, se entre al chat o se acepte el permiso, y no autoriza avisos Utility ni abre una ventana de servicio.
- Añadir notas al primer paso de los escenarios de factura, entrega y cita, conservando los escenarios, mensajes, botones y horarios de origen.

Pasaron los textos en cuatro idiomas y 36 revisiones de notas; los nueve escenarios de origen siguen iguales. Aceptar no abre la ventana, pero un mensaje válido del usuario sí. Versión y paquete consistentes; sin nueva revisión visual en navegador en esta ronda.

Solo documentación de interacción; no acredita la implementación ni la aceptación de la creación automática en App/API. Se mantienen los pendientes existentes.

[Commit 0907706](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/090770619aa1e4b3ebc25f1a4206d4bf39dea32c)

## v51 · 2026-11-23 · 按最新 Figma 更新首条消息授权与商业主页管理入口

### 中文

按最新 Figma 更新首条消息授权与商业主页管理入口

商业会话、企业首次联系、两类消息同时待确认、九个源文件测试场景及四语版本记录

- 移除商业会话右上角设置入口；通过商家名称或资料卡进入商业主页，日常消息管理、静音和屏蔽沿用主页入口。
- 首条消息后使用白色确认卡，左侧停止、右侧接受；接受后显示带停止入口的简短系统提示。
- 补齐停止确认、已停止提示、重新接收确认及继续接收的闭环；停止只作用于当前消息类别，屏蔽作用于整个商家。
- 服务与营销分别确认；未选择或取消保持待确认，用户回复、添加联系人均不自动授权。主示例与文件测试场景复用同一交互。

四语授权独立性、接受/停止/恢复、取消、离线失败、屏蔽与解除反馈通过；全部预览状态和九个场景逐步渲染通过；已有联系人、H5、输入与长按等10组回归检查通过。

本次为交互原型更新，不代表 App/API 已实现或发布；中、西语为设计稿对应译文，母语审校仍待完成。原 PRD/API 接口、分享及举报枚举等待办继续按原清单跟进。

### English

Align first-message consent and profile management with Figma

Business chats, first contact, dual-category requests, nine source scenarios and four-language version history

- Remove chat-header settings; use the business name or profile card to access daily message, mute and block controls in the profile.
- Use a white card after the first message, with Stop left and Accept right; acceptance becomes a compact system notice with Stop.
- Complete stop confirmation, inactive notice and reactivation confirmation. Stop affects the current category; Block affects the entire business.
- Keep service and marketing consent independent. Ignoring or cancelling stays pending; replies and contact saving never imply consent. Main and source scenarios share the flow.

Four-language independent consent, accept/stop/resume, cancel, offline failure and block feedback passed. All preview states and nine scenario steps render. Ten existing regression groups passed.

Prototype update only, not an App/API implementation or release. Chinese and Mexican Spanish equivalents await native review. Existing PRD/API, sharing and report-type follow-ups remain.

### Português (BR)

Alinhar consentimento inicial e gestão no perfil ao Figma

Conversas comerciais, primeiro contato, duas categorias pendentes, nove cenários e histórico em quatro idiomas

- Remover configurações do cabeçalho; acessar gestão de mensagens, silenciamento e bloqueio pelo nome ou cartão de perfil.
- Exibir cartão branco após a primeira mensagem, com Parar à esquerda e Aceitar à direita; a aceitação vira aviso compacto com Parar.
- Completar confirmação de parada, aviso desativado e reativação. Parar afeta a categoria atual; Bloquear afeta toda a empresa.
- Manter autorizações de serviço e marketing independentes. Ignorar ou cancelar mantém pendente; responder e salvar contato não autorizam. Exemplos e cenários compartilham o fluxo.

Aprovados consentimento independente, aceitar/parar/reativar, cancelar, falha offline e bloqueio em quatro idiomas. Estados e nove cenários renderizados; dez grupos de regressão aprovados.

Atualização apenas do protótipo, sem implementação ou lançamento do App/API. Traduções chinesa e mexicana aguardam revisão nativa. Pendências de PRD/API, compartilhamento e denúncias permanecem.

### Español (México)

Alinear el consentimiento inicial y la administración en el perfil con Figma

Chats de empresa, primer contacto, dos categorías pendientes, nueve escenarios e historial en cuatro idiomas

- Quitar los ajustes del encabezado; acceder a mensajes, silencio y bloqueo desde el nombre o la tarjeta de perfil.
- Mostrar una tarjeta blanca tras el primer mensaje, con Detener a la izquierda y Aceptar a la derecha; al aceptar aparece un aviso compacto con Detener.
- Completar la confirmación para detener, el aviso desactivado y la reactivación. Detener afecta la categoría actual; Bloquear afecta toda la empresa.
- Mantener independientes los permisos de servicio y marketing. Ignorar o cancelar conserva el estado pendiente; responder y guardar contactos no autoriza. Los ejemplos y escenarios comparten el flujo.

Pasaron las pruebas de permisos independientes, aceptar/detener/reactivar, cancelar, sin conexión y bloqueo en cuatro idiomas. Se renderizan los estados y nueve escenarios; pasaron diez grupos de regresión.

Actualización solo del prototipo, no de la implementación o publicación de App/API. Las traducciones al chino y español de México esperan revisión nativa. Siguen los pendientes de PRD/API, compartir y reportes.

[Commit 3daeabb](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/3daeabbfb5e524d2ab92e30e8eb7ac17e4c009c8)

## v50 · 2026-11-16 · 新增西班牙语（墨西哥）版本

### 中文

新增西班牙语（墨西哥）版本

语言切换、会话列表、商业会话、商业主页、H5访问路径、弹层、全部九个测试场景和版本记录

- 增加Español (México)选项，补齐896条西班牙语文案及动态参数，语言选择可恢复。
- 补齐状态分类、消息形态、通知授权、错误提示、场景步骤与团队版本记录的西语内容。
- 保留既有中英葡语言及交互规则；示例商户名称、CNPJ、Pix、CPF和R$金额保留原始业务数据。

西语页面、22类预览状态、消息形态、弹层、九个场景及其所有步骤渲染检查通过；接受状态独立、输入和媒体上限、草稿保留、语言恢复及既有流程回归通过。尚未完成墨西哥母语审校和浏览器视觉验收。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

### English

Add Spanish (Mexico)

Language switcher, chat list, business chat/profile, H5 access, sheets, all nine test scenarios and version history

- Add Español (México), 896 Spanish messages and dynamic placeholders, with saved language restoration.
- Localize states, message formats, notification consent, errors, scenario steps and team version history.
- Preserve existing Chinese, English, Portuguese and interaction rules; keep original merchant names, CNPJ, Pix, CPF and R$ amounts.

Spanish page, 22-preset, format, sheet and all nine scenario-step render checks passed. Independent consent, input/media limits, draft retention, saved language and existing flow regressions passed. Native Mexican review and browser visual acceptance remain pending.

Align PRD limits and no-video scope; resolve Marketing phase, first-contact controls, CNPJ, handoff notices and receipt semantics. MIME/byte/counting rules, Contacts API, sharing, report types and actual security protection remain pending.

### Português (BR)

Adicionar espanhol (México)

Seletor de idioma, lista, conversa e perfil comercial, acesso H5, painéis, nove cenários e histórico

- Adicionar Español (México), 896 textos e parâmetros dinâmicos, com restauração do idioma salvo.
- Traduzir estados, formatos, consentimento, erros, etapas de cenários e histórico da equipe.
- Preservar os idiomas e regras existentes; manter nomes dos comerciantes, CNPJ, Pix, CPF e valores em R$.

Aprovadas verificações de páginas, 22 estados, formatos, painéis, nove cenários e etapas, consentimento independente, limites, rascunhos, idioma salvo e regressão. Revisão por falante mexicano e aceite visual pendentes.

Alinhar limites e ausência de vídeo no PRD; resolver Marketing, controles iniciais, CNPJ, avisos de atendimento e recibos. MIME/bytes/contagem, API de contatos, compartilhamento, denúncias e proteção real pendentes.

### Español (México)

Agregar español (México)

Selector de idioma, lista de chats, conversación y perfil de empresa, acceso H5, paneles, nueve escenarios e historial

- Agregar Español (México), 896 textos y parámetros dinámicos, con restauración del idioma guardado.
- Traducir estados, formatos, consentimiento de avisos, errores, pasos de escenarios e historial del equipo.
- Conservar los idiomas y reglas existentes; mantener los nombres de empresas, CNPJ, Pix, CPF y montos en R$.

Pasaron las revisiones de páginas, 22 estados, formatos, paneles, nueve escenarios y sus pasos, consentimiento independiente, límites, borradores, idioma guardado y regresión. Quedan pendientes la revisión por un hablante mexicano y la validación visual en navegador.

Alinear los límites y la exclusión de video en el PRD; resolver Marketing, controles iniciales, CNPJ, avisos de atención y recibos. MIME, bytes, conteo, API de contactos, compartir, reportes y protección real siguen pendientes.

[Commit 0729725](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/07297253476986df9169ca583d1c1d7f11d505de)

## v49 · 2026-11-16 · 安全提示定稿、双向媒体上限与PRD差异复核

### 中文

安全提示定稿、双向媒体上限与PRD差异复核

商业会话、首次联系、测试场景、附件选择、文本发送、版本记录与审核报告

- 顶部黄色提示与安全弹层按11/16截图统一，底部按钮进入对应企业主页。
- 上下行统一图片5MB、音频16MB、普通文件100MB、文本4096字符；本期不提供视频。增加超限提示并保留待发送内容。
- 对照在线总PRD快照d1:3175完成25项差异复核，区分PRD待同步、范围裁决、文案、原型覆盖和联调验证。

三语安全文案、跳转、内容上限/超限、4096/4097码点、失败保留输入及既有交互回归通过；真实媒体链路和浏览器视觉验收尚未完成。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

### English

Security copy, bidirectional media limits and PRD audit

Business chat, first contact, test cases, attachments, text sending, history and audit

- Match the yellow notice and security sheet to the Nov 16 screenshot; the CTA opens the corresponding company profile.
- Unify both directions: image 5 MB, audio 16 MB, document 100 MB, text 4096 characters; no video. Reject over-limit input while preserving drafts.
- Audit 25 differences against live master PRD snapshot d1:3175, separating document updates, scope decisions, wording, prototype coverage and integration.

Trilingual copy, profile routing, limits/overflow, 4096/4097 code points, draft retention and existing regression checks passed; real media integration and browser visual review remain incomplete.

Align PRD limits and no-video scope; resolve Marketing phase, first-contact controls, CNPJ, handoff notices and receipt semantics. MIME/byte/counting rules, Contacts API, sharing, report types and actual security protection remain pending.

### Português (BR)

Texto de segurança, limites bidirecionais e revisão do PRD

Conversa comercial, primeiro contato, testes, anexos, envio de texto, histórico e revisão

- Alinhar aviso amarelo e painel à captura de 16/11; o botão abre o perfil da empresa correspondente.
- Unificar ambas as direções: imagem 5 MB, áudio 16 MB, arquivo 100 MB, texto 4096 caracteres; sem vídeo. Rejeitar excesso mantendo o rascunho.
- Revisar 25 diferenças frente ao PRD online d1:3175, separando atualização documental, escopo, redação, cobertura do protótipo e integração.

Texto em três idiomas, navegação, limites/excesso, 4096/4097 pontos de código, rascunhos e regressão aprovados; integração real de mídia e revisão visual ainda incompletas.

Alinhar limites e ausência de vídeo no PRD; resolver Marketing, controles iniciais, CNPJ, avisos de atendimento e recibos. MIME/bytes/contagem, API de contatos, compartilhamento, denúncias e proteção real pendentes.

### Español (México)

Texto de seguridad, límites bidireccionales y revisión del PRD

Chat de empresa, primer contacto, pruebas, adjuntos, texto, historial y revisión

- Alinear el aviso amarillo y el panel de seguridad con la captura del 16/11; el botón abre el perfil de la empresa correspondiente.
- Unificar ambas direcciones: imagen 5 MB, audio 16 MB, documento 100 MB, texto 4096 caracteres; sin video. Rechazar los excesos conservando el borrador.
- Revisar 25 diferencias con el PRD principal online d1:3175, separando cambios documentales, decisiones de alcance, redacción, cobertura e integración.

Pasaron las revisiones de tres idiomas, navegación, límites/excesos, 4096/4097 puntos de código, conservación de borradores y regresión. La integración multimedia real y la revisión visual en navegador siguen pendientes.

Alinear los límites y la exclusión de video en el PRD; resolver Marketing, controles iniciales, CNPJ, avisos de atención y recibos. MIME, bytes, conteo, API de contactos, compartir, reportes y protección real siguen pendientes.

[Commit 2008ad5](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/2008ad53a1e04ebd720d32e9816d197750934cdf)

## v48 · 2026-11-13 · 增加团队版本管理

### 中文

增加团队版本管理

设计稿顶部、版本记录、更新清单与发布流程

- 新增当前版本入口；可展开每版改动、影响范围、验证与待办。
- 以统一登记文件生成界面和更新清单，补录 v40–v47；更早提交作为原始记录归档。

版本数据／构建一致性及交互回归检查；浏览器视觉验收未完成。

待确认：认证字段／列表一致性、文件白名单与大小、通讯录接口复用、Will 分享卡片与短链、冠创团队举报枚举、安全服务说明。

### English

Team version management

Prototype header, history, changelog and release process

- Add a current-version entry with changes, impact, validation and pending work per release.
- Generate the interface and changelog from one registry; backfill v40–v47 and retain earlier commits as raw history.

Version data/build consistency and interaction regression checks; browser visual review incomplete.

Pending: badge field/list consistency, file types and sizes, Contacts API reuse, Will sharing card/shortlink, report taxonomy and security wording.

### Português (BR)

Gestão de versões para a equipe

Cabeçalho, histórico, registro de alterações e publicação

- Adicionar acesso à versão atual com alterações, impacto, validação e pendências.
- Gerar interface e registro a partir de um cadastro único; recuperar v40–v47 e preservar commits anteriores.

Verificações de dados/build e regressão; revisão visual no navegador incompleta.

Pendências: selo e consistência na lista, tipos/tamanhos de arquivos, API de contatos, cartão de compartilhamento/link curto de Will, denúncias e texto de segurança.

### Español (México)

Administración de versiones para el equipo

Encabezado del prototipo, historial, registro de cambios y proceso de publicación

- Agregar una entrada de versión actual con cambios, impacto, validación y pendientes por publicación.
- Generar interfaz y registro desde una sola fuente; recuperar v40–v47 y conservar los commits anteriores como historial original.

Revisiones de datos, consistencia de compilación y regresión; revisión visual en navegador pendiente.

Pendientes: insignia y consistencia, formatos/tamaños de archivos, API de contactos, tarjeta/enlace de Will, clasificación de reportes y texto de seguridad.

[Commit 3c38a56](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/3c38a56864ea69dbaee3779fc78d170ee00ccd7c)

## v47 · 2026-11-13 · 输入区对齐截图并复核会议清单

### 中文

输入区对齐截图并复核会议清单

普通会话、首次联系、测试场景、11/13 清单

- 统一加号、表情、拍照、语音／发送切换；五项附件改为底部网格。
- 修正测试场景选择附件即发送；改为选好后点击发送，并新增逐项复核清单。

本地交互检查通过；浏览器视觉验收未完成。

待确认：认证字段／列表一致性、文件白名单与大小、通讯录接口复用、Will 分享卡片与短链、冠创团队举报枚举、安全服务说明。

### English

Composer alignment and meeting recheck

Regular chat, first contact, test cases and Nov 13 checklist

- Unify plus, emoji, camera and mic/send toggle; use a five-item bottom attachment grid.
- Fix immediate sending on attachment selection in test cases; require Send and add an itemized recheck.

Local interaction checks passed; browser visual review incomplete.

Pending: badge field/list consistency, file types and sizes, Contacts API reuse, Will sharing card/shortlink, report taxonomy and security wording.

### Português (BR)

Ajuste do campo de mensagem e revisão da reunião

Conversa, primeiro contato, cenários de teste e lista de 13/11

- Unificar adicionar, emoji, câmera e alternância microfone/enviar; grade inferior com cinco anexos.
- Corrigir envio imediato ao selecionar anexo nos testes; exigir Enviar e adicionar revisão item a item.

Verificações locais aprovadas; revisão visual no navegador incompleta.

Pendências: selo e consistência na lista, tipos/tamanhos de arquivos, API de contatos, cartão de compartilhamento/link curto de Will, denúncias e texto de segurança.

### Español (México)

Alineación de entrada y revisión de la reunión

Chat normal, primer contacto, pruebas y lista del 13/11

- Unificar agregar, emoji, cámara y alternancia voz/enviar; usar una cuadrícula inferior de cinco adjuntos.
- Corregir el envío inmediato al elegir adjuntos en pruebas; exigir Enviar y agregar revisión por punto.

Revisiones locales de interacción aprobadas; revisión visual en navegador pendiente.

Pendientes: insignia y consistencia, formatos/tamaños de archivos, API de contactos, tarjeta/enlace de Will, clasificación de reportes y texto de seguridad.

[Commit 2095bd8](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/2095bd860752d9810050c1e3d96db794115a8f76)

## v46 · 2026-11-13 · 去掉卡片的已添加联系人

### 中文

去掉卡片的已添加联系人

商业会话、首次联系及测试商户身份卡片

- 已添加后不显示“已添加联系人”行；未添加时保留入口。

本地交互检查通过；浏览器视觉验收未完成。

待确认：认证字段／列表一致性、文件白名单与大小、通讯录接口复用、Will 分享卡片与短链、冠创团队举报枚举、安全服务说明。

### English

Remove saved-contact label from cards

Business chat, first contact and test merchant identity cards

- Hide the added-contact row after saving; retain the action before saving.

Local interaction checks passed; browser visual review incomplete.

Pending: badge field/list consistency, file types and sizes, Contacts API reuse, Will sharing card/shortlink, report taxonomy and security wording.

### Português (BR)

Remover indicação de contato adicionado dos cartões

Cartões de identidade em conversas, primeiro contato e testes

- Ocultar a linha de contato adicionado após salvar; manter a ação antes de salvar.

Verificações locais aprovadas; revisão visual no navegador incompleta.

Pendências: selo e consistência na lista, tipos/tamanhos de arquivos, API de contatos, cartão de compartilhamento/link curto de Will, denúncias e texto de segurança.

### Español (México)

Quitar la indicación de contacto agregado de las tarjetas

Tarjetas de identidad en chats, primer contacto y pruebas

- Ocultar la fila de contacto agregado después de guardar; mantener la acción antes de guardarlo.

Revisiones locales de interacción aprobadas; revisión visual en navegador pendiente.

Pendientes: insignia y consistencia, formatos/tamaños de archivos, API de contactos, tarjeta/enlace de Will, clasificación de reportes y texto de seguridad.

[Commit 6960d91](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/6960d914e2b2770821811afd57a18b625e44af23)

## v45 · 2026-11-13 · 落实 11/13 会议交互要求

### 中文

落实 11/13 会议交互要求

访问路径、会话列表、输入、主页及消息操作

- 新增入口汇总、H5 冷／热启动到商户主页、联系人表单及语音演示。
- 补齐消息回执、文本／图片／文件模板、Push 兜底、默认头像、安全说明和举报候选项。
- 商业帐户说明改为不可点击，移除主页 Favourites 和限时消息。

本地交互检查通过；浏览器视觉验收未完成。

待确认：认证字段／列表一致性、文件白名单与大小、通讯录接口复用、Will 分享卡片与短链、冠创团队举报枚举、安全服务说明。

### English

Nov 13 meeting interaction updates

Access paths, chat list, composer, profile and message actions

- Add an access hub, H5 cold/warm launch to business profile, contact form and voice demo.
- Add receipts, text/image/document templates, Push fallback, default avatar, security details and candidate report types.
- Make account details static; remove profile Favourites and temporary messages.

Local interaction checks passed; browser visual review incomplete.

Pending: badge field/list consistency, file types and sizes, Contacts API reuse, Will sharing card/shortlink, report taxonomy and security wording.

### Português (BR)

Atualizações de interação da reunião de 13/11

Acesso, lista de conversas, entrada, perfil e ações de mensagem

- Adicionar central de acesso, abertura fria/quente do H5 para o perfil, formulário de contato e demonstração de voz.
- Adicionar recibos, modelos de texto/imagem/arquivo, fallback de Push, avatar padrão, segurança e tipos propostos de denúncia.
- Tornar detalhes comerciais estáticos; remover Favoritos do perfil e mensagens temporárias.

Verificações locais aprovadas; revisão visual no navegador incompleta.

Pendências: selo e consistência na lista, tipos/tamanhos de arquivos, API de contatos, cartão de compartilhamento/link curto de Will, denúncias e texto de segurança.

### Español (México)

Actualizaciones de interacción de la reunión del 13/11

Rutas de acceso, lista, entrada, perfil y acciones de mensajes

- Agregar una central de acceso, apertura H5 en frío/caliente al perfil, formulario de contacto y demostración de voz.
- Agregar recibos, plantillas de texto/imagen/documento, alternativa Push, avatar predeterminado, seguridad y tipos de reporte propuestos.
- Hacer estáticos los datos comerciales; quitar Favoritos del perfil y mensajes temporales.

Revisiones locales de interacción aprobadas; revisión visual en navegador pendiente.

Pendientes: insignia y consistencia, formatos/tamaños de archivos, API de contactos, tarjeta/enlace de Will, clasificación de reportes y texto de seguridad.

[Commit 2b008d6](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/2b008d676a393df894683e8825a3b02f0998b5c3)

## v44 · 2026-11-12 · 采用 H5 定稿

### 中文

采用 H5 定稿

H5 正常落地页、失效页

- 使用浮动 PhizChat 横幅、居中商户卡片和法律页脚；失效链接显示不可用页。

已核实提交记录；历史验证结果未补录。

以该版本提交为准；后续规则可覆盖旧规则。

### English

Final H5 layout

Available and unavailable H5 landing pages

- Use the floating PhizChat banner, centered merchant card and legal footer; show an unavailable page for invalid links.

Commit verified; historical validation results were not backfilled.

Refer to this commit; later rules may supersede it.

### Português (BR)

Layout final do H5

Páginas H5 disponíveis e indisponíveis

- Usar faixa flutuante do PhizChat, cartão comercial central e rodapé legal; mostrar indisponibilidade para links inválidos.

Commit verificado; resultados históricos de validação não foram recuperados.

Consulte o commit; regras posteriores podem substituí-lo.

### Español (México)

Diseño final del H5

Páginas H5 disponibles y no disponibles

- Usar la franja flotante de PhizChat, tarjeta central y pie legal; mostrar la página no disponible para enlaces inválidos.

Commit verificado; no se recuperaron resultados históricos de validación.

Consulta este commit; las reglas posteriores pueden reemplazarlo.

[Commit cd598d0](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/cd598d02439808c36d7ca790235a4754d4899f00)

## v43 · 2026-11-12 · 统一商户身份卡片

### 中文

统一商户身份卡片

会话内商户卡片

- 居中头像、名称、认证时间及固定介绍；屏蔽／主页并列，添加联系人单独保留。

已核实提交记录；历史验证结果未补录。

以该版本提交为准；后续规则可覆盖旧规则。

### English

Unified merchant identity cards

In-chat merchant cards

- Center avatar, name, verification date and fixed introduction; place Block/Profile together and keep Add contact separately.

Commit verified; historical validation results were not backfilled.

Refer to this commit; later rules may supersede it.

### Português (BR)

Cartões de identidade comercial unificados

Cartões comerciais na conversa

- Centralizar avatar, nome, data de verificação e apresentação fixa; agrupar Bloquear/Perfil e manter Adicionar contato separado.

Commit verificado; resultados históricos de validação não foram recuperados.

Consulte o commit; regras posteriores podem substituí-lo.

### Español (México)

Tarjetas de identidad de empresa unificadas

Tarjetas de empresa en el chat

- Centrar avatar, nombre, fecha de verificación e introducción fija; Bloquear y Perfil juntos, con Agregar contacto por separado.

Commit verificado; no se recuperaron resultados históricos de validación.

Consulta este commit; las reglas posteriores pueden reemplazarlo.

[Commit 86ccf6e](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/86ccf6ecc46d0f1c110e5f96e7d45003279be2f9)

## v42 · 2026-11-12 · 帐户资料卡片跳转会话

### 中文

帐户资料卡片跳转会话

商户主页帐户资料块

- 当时将帐户资料块设为会话入口；此交互已被 v45 的不可点击规则替代。

已核实提交记录；历史验证结果未补录。

以该版本提交为准；后续规则可覆盖旧规则。

### English

Account details card opens chat

Business profile account-details block

- At that time, account details opened chat; v45 superseded this with static account details.

Commit verified; historical validation results were not backfilled.

Refer to this commit; later rules may supersede it.

### Português (BR)

Cartão de dados comerciais abre conversa

Bloco de dados no perfil comercial

- Na época, os dados comerciais abriam a conversa; v45 substituiu isso por dados estáticos.

Commit verificado; resultados históricos de validação não foram recuperados.

Consulte o commit; regras posteriores podem substituí-lo.

### Español (México)

La tarjeta de datos comerciales abre el chat

Bloque de datos de la cuenta en el perfil

- En ese momento los datos abrían el chat; v45 lo sustituyó por datos estáticos.

Commit verificado; no se recuperaron resultados históricos de validación.

Consulta este commit; las reglas posteriores pueden reemplazarlo.

[Commit 3ba4ac8](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/3ba4ac8656ff6b6be9be845ab64941111cb52595)

## v41 · 2026-11-12 · 商户主页按 A／B 场景展示

### 中文

商户主页按 A／B 场景展示

未创建／已创建会话的主页

- 采用封面式主页；未创建会话显示 A 区，创建后显示全部；关联入口按关联状态展示。

已核实提交记录；历史验证结果未补录。

以该版本提交为准；后续规则可覆盖旧规则。

### English

Business profile A/B states

Profiles before/after conversation creation

- Use a cover-style profile; show A sections before creation and all sections afterwards; linked entries follow availability.

Commit verified; historical validation results were not backfilled.

Refer to this commit; later rules may supersede it.

### Português (BR)

Estados A/B do perfil comercial

Perfis antes/depois da criação da conversa

- Usar perfil com capa; mostrar seções A antes da criação e todas depois; acessos vinculados seguem disponibilidade.

Commit verificado; resultados históricos de validação não foram recuperados.

Consulte o commit; regras posteriores podem substituí-lo.

### Español (México)

Estados A/B del perfil de empresa

Perfiles antes y después de crear la conversación

- Usar un perfil con portada; mostrar secciones A antes de crear el chat y todas después; los accesos vinculados dependen de su disponibilidad.

Commit verificado; no se recuperaron resultados históricos de validación.

Consulta este commit; las reglas posteriores pueden reemplazarlo.

[Commit 728c73a](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/728c73a66711cd54ce5ed4234cef59d05bc7c945)

## v40 · 2026-11-12 · 补齐预览状态与备注

### 中文

补齐预览状态与备注

预览状态分类、会话列表场景说明

- 七类预览场景补充备注，增加无小程序及频道／小程序均未关联场景。

已核实提交记录；历史验证结果未补录。

以该版本提交为准；后续规则可覆盖旧规则。

### English

Preview states and remarks

Preview-state groups and chat-list scenario notes

- Add remarks across seven preview groups, including no Mini App and neither Channel nor Mini App linked.

Commit verified; historical validation results were not backfilled.

Refer to this commit; later rules may supersede it.

### Português (BR)

Estados de prévia e observações

Grupos de estados e notas da lista de conversas

- Adicionar observações em sete grupos, incluindo ausência de Mini App e ausência de ambos os vínculos.

Commit verificado; resultados históricos de validação não foram recuperados.

Consulte o commit; regras posteriores podem substituí-lo.

### Español (México)

Estados de vista previa y notas

Grupos de estados y notas de la lista de chats

- Agregar notas a siete grupos, incluida la falta de Mini App y la ausencia de Canal y Mini App.

Commit verificado; no se recuperaron resultados históricos de validación.

Consulta este commit; las reglas posteriores pueden reemplazarlo.

[Commit d4a8ff1](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/d4a8ff1104d766c05d251847500f3bfb614452e0)

## 更早提交 / Earlier commits / Commits anteriores

原始提交标题保留；未追补设计版本号或历史验收结果。

- 2026-11-12T02:54:53Z · [Document conversation-list states and add unlinked Mini App preview](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/e54acdacb8ddbb22495f6c487e7cb0a800dc4099)
- 2026-11-11T08:13:32Z · [Keep platform delivery restrictions ahead of category consent](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/940513fa90e7d4227a094e2d6969b908d2fbf98c)
- 2026-11-11T08:10:12Z · [Classify preview states and preserve independent conversation consent](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/727f321a49dbb7fc48902314469bc622c8bb8839)
- 2026-11-05T11:02:27Z · [Simulate second marketing delivery after independent consent](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/643d662b352e1ba9e2baad6e46a9af8e9042d863)
- 2026-11-05T10:56:55Z · [Use a single add-contact entry on business profiles](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/fc84e4f4e886daca772c2271146bd204af71b21a)
- 2026-11-05T10:47:54Z · [Fit the PicPay banner to its message card](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/75dadf3e33919671a47954cb32429fc104e0df18)
- 2026-11-05T10:45:58Z · [Show PicPay marketing as an image, copy and offer action](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/d4d95e812a3d360091238af45e1d75add71bae18)
- 2026-11-05T10:26:44Z · [Simplify in-chat consent to one message-specific action](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/5214255d31afc260e95d9aacb58504cf2e20674a)
- 2026-11-05T09:37:07Z · [Attach Business Account consent to Utility and Marketing messages](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/6c43ec9925bd63b8205110488c7a9f9226531e1f)
- 2026-11-05T03:59:42Z · [Share business management and notification settings across all conversation previews](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/1edf54c5de6e91f6f15e46b247c140acd67c56ac)
- 2026-11-05T03:45:38Z · [Unify PhizChat Push, inline acceptance and check confirmation; centralize notification management](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/dbee6be27ecc4bf039fd4f050c4c7c0eaeab890a)
- 2026-11-05T03:32:02Z · [Restore source-file inline Phiz consent card and direct Accept notices button](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/dd410cc3ae021086bc992d8dd1c3a8be095c02a0)
- 2026-11-05T03:20:40Z · [Add business management menu and scoped subscription notification controls](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/e3bf70cc1fa3070be8f62a6dafc25aa01d456765)
- 2026-11-05T02:36:09Z · [Unify business profiles and scoped consent; refine in-app billing page](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/c518bd11008b4b1d5ef06cdb7a2c113bc69ad6c8)
- 2026-11-04T21:01:39Z · [Restore scenario content verbatim from supplied Phase 1 HTML](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/16ddea24ab9106b3d59a3e3f74cfdc1cfce0f56e)
- 2026-11-04T20:43:29Z · [Align merchant cases with shared chat UI and close consent/control flows](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/0313a063fef4ea57047c7f7611f9274f6f3e7c6f)
- 2026-11-04T20:27:03Z · [Add nine Phase 1 merchant test scenarios and align message scope](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/5bfe627feeb72889b3ab4aedd4f8ddb053a2623c)
- 2026-11-04T06:52:27Z · [Keep Add to contacts on its own row and remove duplicate chat entry](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/514b8bfa7c0aab606dae87b916d4006751494ff2)
- 2026-11-04T06:29:15Z · [Show first-contact add reminder only after accepting and reloading](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/e9d753f4fb003096131a413bc7123e1d4d4dac18)
- 2026-11-04T06:16:28Z · [Clarify created conversation preview without service window](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/3b7fc76c1147cf54ec49ee0b5ff0bf612e20bbc5)
- 2026-11-04T06:12:40Z · [Update v19: profile stages, contact reminder and acceptance system message](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/caefd1a395eb1e5d1ade51a336e4e2d60588005b)
- 2026-11-02T08:48:47Z · [Update Business Account interactive design to v18](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/897a1da4de3f51293b268e176ffa4c700ec86b4a)
- 2026-10-29T06:54:26Z · [Add interactive Business Account review](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/ea83322a605bfb9699b64d5126022c9ed84cd12c)
- 2026-10-29T06:45:56Z · [Initial commit](https://github.com/johnsun180406-netizen/business-account-interactive-review/commit/0ed4559e19c1fec728504bfb1249dfdde06e3d4d)
