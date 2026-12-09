# Business Account Interactive Review

Current design: **v61** · 2026-12-09

PicPay is an example merchant. This prototype does not establish App/API implementation or acceptance.

- [Open interactive prototype](https://johnsun180406-netizen.github.io/business-account-interactive-review/prototype.html)
- [Version history / 版本记录 / Histórico / Historial](https://johnsun180406-netizen.github.io/business-account-interactive-review/versions.html)
- [Changelog](CHANGELOG.md) · [Versioning process](VERSIONING.md) · [Registry](versions.json)
- [Original project and IM review](https://johnsun180406-netizen.github.io/business-account-interactive-review/)
- Download [prototype.html](prototype.html) to open an offline interactive copy.

收藏列表按消息类型分类，模板仅在 All 展示 / Categorize saved messages; templates appear only in All / Categorizar favoritos; modelos apenas em Tudo / Clasificar favoritos; plantillas solo en Todo

- 按截图增加 All、Text、Images、Videos、Audio、Documents 六类，选中态为底部下划线；普通消息按自身类型归类。 / Add screenshot-based All, Text, Images, Videos, Audio and Documents tabs with underline selection. Categorize ordinary messages by their own type. / Adicionar abas Tudo, Texto, Imagens, Vídeos, Áudio e Documentos com seleção sublinhada; classificar mensagens comuns pelo próprio tipo. / Agregar pestañas Todo, Texto, Imágenes, Videos, Audio y Documentos con selección subrayada; clasificar mensajes normales por su tipo.
- 模板消息作为整条卡片仅在 All 出现，不因包含图片或文件而出现在 Images、Documents 等分类，也不拆分为多条收藏。 / Keep each template as one complete card only in All. Embedded images/documents do not place it in media tabs or split it into separate favourites. / Manter cada modelo como cartão completo só em Tudo. Imagens/documentos internos não geram categorias extras nem favoritos separados. / Mantener cada plantilla como tarjeta completa solo en Todo. Imágenes/documentos internos no generan categorías extra ni favoritos separados.
- 收藏项展示发送者、可用的消息日期和类型对应预览：文本气泡、图片、视频封面/时长、音频及文件名。搜索与当前分类取交集，取消搜索保留当前分类，补齐无匹配与空分类反馈。 / Show sender, available message date and type-specific previews: text, image, video poster/duration, audio and filename. Search intersects the current category; cancel clears search while retaining the category, with no-match/empty feedback. / Mostrar remetente, data disponível e prévias por tipo: texto, imagem, capa/duração, áudio e arquivo. Busca cruza a categoria; cancelar limpa busca mantendo categoria, com estados vazios. / Mostrar remitente, fecha disponible y vistas por tipo: texto, imagen, portada/duración, audio y archivo. Búsqueda intersecta categoría; cancelar limpia búsqueda conservando categoría, con estados vacíos.
- 共享收藏入口使用同一分类规则；二期提供显式载入的分类示例，并保留取消收藏、查看原消息及收藏状态独立性。 / Apply the same categories to shared favourites entries. Provide explicitly loaded Phase 2 examples, retaining removal, original-message navigation and independent favourite state. / Aplicar categorias aos acessos compartilhados. Fornecer exemplos explícitos na fase 2, mantendo remoção, origem e estado independente. / Aplicar categorías a accesos compartidos. Ofrecer ejemplos explícitos en fase 2, conservando eliminación, origen y estado independiente.

20 组分类、模板归类、搜索、空状态、收藏移除和既有联系人/搜索/IM 流程检查通过；四语渲染通过。发布后回读线上文件并尝试浏览器视觉校验。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

[Nov 13 meeting recheck](Meeting-20261113-Recheck-v47.md)

[Video processing preview / 视频处理预览](https://johnsun180406-netizen.github.io/business-account-interactive-review/video-preview.html) · Open Phase 2 interactions for the App-only scope, saved messages and Add to Favourites. Local byte-size validation; conversion and upload are simulations.
