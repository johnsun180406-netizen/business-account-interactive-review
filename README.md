# Business Account Interactive Review

Current design: **v57** · 2026-12-08

PicPay is an example merchant. This prototype does not establish App/API implementation or acceptance.

- [Open interactive prototype](https://johnsun180406-netizen.github.io/business-account-interactive-review/prototype.html)
- [Version history / 版本记录 / Histórico / Historial](https://johnsun180406-netizen.github.io/business-account-interactive-review/versions.html)
- [Changelog](CHANGELOG.md) · [Versioning process](VERSIONING.md) · [Registry](versions.json)
- [Original project and IM review](https://johnsun180406-netizen.github.io/business-account-interactive-review/)
- Download [prototype.html](prototype.html) to open an offline interactive copy.

二期收敛 App 范围并补齐消息／会话收藏 / Focus Phase 2 on App interactions and complete message/chat favourites / Focar a fase 2 no App e completar favoritos de mensagens/conversas / Centrar fase 2 en App y completar favoritos de mensajes/chats

- 移除模板生命周期、内部指标看板、API 服务开通、模板申请/审核、API 字段文档和受控发送测试等 7 项非 App 场景。保留用户侧通知选择，移除商户发送操作。 / Remove seven non-App scenarios: template lifecycle, internal metrics, API activation, template intake/review, API field docs and controlled send tests. Keep App-side notification choices and remove merchant sending controls. / Remover sete cenários fora do App: ciclo de modelos, métricas, ativação API, solicitação/revisão, documentação e testes internos. Manter escolhas do usuário sem controles de envio da empresa. / Quitar siete escenarios ajenos al App: ciclo de plantillas, métricas, activación API, solicitud/revisión, documentación y pruebas internas. Conservar elecciones del usuario sin controles de envío de empresa.
- 新增收藏消息场景：长按收藏/取消、收藏列表、查看原消息、去重和空状态；接入商业主页、文本/图片菜单与输入区收藏选择。 / Add message favourites: save/remove via context menu, saved list, view original, identity deduplication and empty state; connect profile, text/image menus and composer picker. / Adicionar favoritos de mensagens: salvar/remover, lista, original, deduplicação e vazio; integrar perfil, menus e seletor do campo. / Añadir favoritos de mensajes: guardar/quitar, lista, original, deduplicación y vacío; integrar perfil, menús y selector del campo.
- 新增收藏会话场景：商业主页、列表长按/更多菜单统一 Add to Favourites / Remove from Favourites，与会话列表收藏筛选同步；和消息收藏、联系人、通知许可独立。 / Add chat favourites with consistent Add to Favourites / Remove from Favourites in profile, list long-press/More menus and Favourites filter. Keep separate from message favourites, contacts and consent. / Adicionar favoritos de conversa consistentes no perfil, pressão longa/Mais e filtro. Independentes de mensagens, contatos e permissão. / Añadir favoritos de chat coherentes en perfil, pulsación/Más y filtro. Independientes de mensajes, contactos y permisos.

9 组 App 范围/收藏功能检查及四语渲染通过；视频 7 组与源场景回归通过。发布后核对真实页面的主页、收藏列表与筛选联动。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

[Nov 13 meeting recheck](Meeting-20261113-Recheck-v47.md)

[Video processing preview / 视频处理预览](https://johnsun180406-netizen.github.io/business-account-interactive-review/video-preview.html) · Open Phase 2 interactions for the App-only scope, saved messages and Add to Favourites. Local byte-size validation; conversion and upload are simulations.
