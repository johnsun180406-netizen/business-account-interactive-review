# Business Account Interactive Review

Current design: **v55** · 2026-12-08

PicPay is an example merchant. This prototype does not establish App/API implementation or acceptance.

- [Open interactive prototype](https://johnsun180406-netizen.github.io/business-account-interactive-review/prototype.html)
- [Version history / 版本记录 / Histórico / Historial](https://johnsun180406-netizen.github.io/business-account-interactive-review/versions.html)
- [Changelog](CHANGELOG.md) · [Versioning process](VERSIONING.md) · [Registry](versions.json)
- [Original project and IM review](https://johnsun180406-netizen.github.io/business-account-interactive-review/)
- Download [prototype.html](prototype.html) to open an offline interactive copy.

按截图补齐存储筛选、表情面板与消息菜单 / Align storage filters, media panels and message menus with supplied references / Alinhar filtros, painéis de mídia e menus às referências / Alinear filtros, paneles multimedia y menús con las referencias

- 存储增加 All/Chat/Channels/Business 筛选、会话明细、分类汇总和空/零/未知区分，不新增清理动作。 / Add All/Chat/Channels/Business storage filters, conversation details, totals and distinct empty/zero/unknown states, without new cleanup actions. / Adicionar filtros All/Chat/Channels/Business, detalhes, totais e vazio/zero/desconhecido distintos, sem novas ações de limpeza. / Añadir filtros All/Chat/Channels/Business, detalles, totales y vacío/cero/desconocido distintos, sin nuevas acciones de limpieza.
- 按截图复用 Emoji/GIF/贴纸用户上行面板：Emoji 插入输入框，GIF 预览确认后发送，贴纸点选发送；不据此开放企业下行 API。 / Reuse user-uplink Emoji/GIF/sticker panels: insert Emoji into composer, preview GIF before sending, send stickers on tap; no implied business-downlink API support. / Reutilizar painéis de envio do usuário: emoji no campo, GIF com prévia e figurinha ao tocar; sem implicar API de envio da empresa. / Reutilizar paneles de envío del usuario: emoji al campo, GIF con vista y sticker al tocar; sin implicar API de envío de empresa.
- 普通文本长按补 Search；图片详情 More 按截图增加 Extract text/Search 及现有图片操作，保留原图、返回位置及失败重试。 / Restore Search in ordinary-text context menus and reference-style Extract text/Search in image-detail More sheets, with existing image actions, preserved context and retry. / Restaurar Search no texto e Extract text/Search no menu More da imagem, com ações existentes, contexto preservado e repetição. / Restaurar Search en texto y Extract text/Search en More de imagen, con acciones existentes, contexto conservado y reintento.
- 视频超限增加截图风格的会话内深色提示；大小规则沿用已确认 100 MB，未采用截图中的 800 MB。 / Add a reference-style dark in-chat warning for oversized video. Retain the agreed 100 MB limit, not the screenshot’s 800 MB. / Adicionar aviso escuro na conversa para vídeo acima do limite. Manter 100 MB acordados, não os 800 MB da imagem. / Añadir aviso oscuro en chat para video excesivo. Mantener 100 MB acordados, no los 800 MB de la imagen.

6 组新增参考交互检查及四语检查通过；视频 7 组、二期场景 11 组和一期源场景回归通过。版本与离线包校验通过；发布后核对浏览器展示。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

[Nov 13 meeting recheck](Meeting-20261113-Recheck-v47.md)

[Video processing preview / 视频处理预览](https://johnsun180406-netizen.github.io/business-account-interactive-review/video-preview.html) · Open Phase 2 interactions for storage filters, Emoji/GIF/stickers and text/image menus. Local byte-size validation; conversion and upload are simulations.
