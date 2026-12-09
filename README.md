# Business Account Interactive Review

Current design: **v58** · 2026-12-09

PicPay is an example merchant. This prototype does not establish App/API implementation or acceptance.

- [Open interactive prototype](https://johnsun180406-netizen.github.io/business-account-interactive-review/prototype.html)
- [Version history / 版本记录 / Histórico / Historial](https://johnsun180406-netizen.github.io/business-account-interactive-review/versions.html)
- [Changelog](CHANGELOG.md) · [Versioning process](VERSIONING.md) · [Registry](versions.json)
- [Original project and IM review](https://johnsun180406-netizen.github.io/business-account-interactive-review/)
- Download [prototype.html](prototype.html) to open an offline interactive copy.

精简二期范围、增加手机号精准搜索并汇总模板收藏 / Refine Phase 2, add exact phone search and group template favourites / Ajustar fase 2, busca exata por telefone e favoritos de modelos / Ajustar fase 2, búsqueda exacta por teléfono y favoritos de plantillas

- 手机号与 handle 搜索改为增加手机号精准搜索；完整国际手机号精确匹配，处理空输入、无匹配与无效格式，不自动创建会话。 / Replace phone/handle scope with exact phone-number search; match full international numbers, handle empty/invalid/no-match states and do not create chats automatically. / Substituir escopo telefone/handle por busca exata do número internacional completo; tratar vazio, inválido e sem resultado, sem criar conversa. / Sustituir alcance teléfono/handle por búsqueda exacta del número internacional completo; tratar vacío, inválido y sin resultado, sin crear chat.
- 移除桌面端同步与兼容、短链落地与直达会话、帮助中心商业号说明、商业号 handle 展示、首条 Push 商业号头像、富文本展示范围及 F072；二期保留 11 项，原有一期交互保留。 / Remove desktop sync, short-link routing, business help, handle display, first-push avatar, rich-text scope and F072. Retain 11 Phase 2 items and preserve existing Phase 1 flows. / Remover sincronização desktop, links curtos, ajuda, handle, avatar do primeiro push, texto formatado e F072. Manter 11 itens e fluxos da fase 1. / Quitar sincronización desktop, enlaces cortos, ayuda, handle, avatar del primer push, texto enriquecido y F072. Conservar 11 elementos y flujos de fase 1.
- 收藏消息同页汇总文本、图片和文件三种本期模板，复用会话卡片样式；分别收藏、取消收藏、保存后查看卡片及返回原消息。 / Group current-phase text, image and document templates on the same favourites screen using chat card styles; save/remove separately, view saved cards and return to originals. / Reunir modelos de texto, imagem e documento na mesma tela, com estilo da conversa; salvar/remover separadamente, ver cartões e originais. / Reunir plantillas de texto, imagen y documento en una pantalla, con estilo del chat; guardar/quitar por separado, ver tarjetas y originales.
- 收藏会话入口直接打开首页 Favourites 筛选；添加与取消共用状态，首页实时显示或移除对应商业会话，与消息收藏独立。 / Open the actual home Favourites filter from chat favourites; add/remove share state and immediately show/hide the business chat, independently of saved messages. / Abrir filtro Favoritos real da página inicial; adicionar/remover compartilha estado e atualiza conversa imediatamente, independente de mensagens salvas. / Abrir filtro Favoritos real de inicio; agregar/quitar comparte estado y actualiza el chat inmediatamente, independiente de mensajes guardados.

11 组范围、搜索、收藏与首页联动检查通过，包含四语渲染与源场景保留检查；发布后回读线上文件。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

[Nov 13 meeting recheck](Meeting-20261113-Recheck-v47.md)

[Video processing preview / 视频处理预览](https://johnsun180406-netizen.github.io/business-account-interactive-review/video-preview.html) · Open Phase 2 interactions for the App-only scope, saved messages and Add to Favourites. Local byte-size validation; conversion and upload are simulations.
