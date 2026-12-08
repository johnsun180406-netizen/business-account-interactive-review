# Business Account Interactive Review

Current design: **v53** · 2026-12-08

PicPay is an example merchant. This prototype does not establish App/API implementation or acceptance.

- [Open interactive prototype](https://johnsun180406-netizen.github.io/business-account-interactive-review/prototype.html)
- [Version history / 版本记录 / Histórico / Historial](https://johnsun180406-netizen.github.io/business-account-interactive-review/versions.html)
- [Changelog](CHANGELOG.md) · [Versioning process](VERSIONING.md) · [Registry](versions.json)
- [Original project and IM review](https://johnsun180406-netizen.github.io/business-account-interactive-review/)
- Download [prototype.html](prototype.html) to open an offline interactive copy.

新增独立二期功能交互栏目（23 项） / Add a dedicated Phase 2 interaction section (23 features) / Adicionar seção de interações da fase 2 (23 recursos) / Añadir sección de interacciones de fase 2 (23 funciones)

- 按 12 月 8 日二期 PRD 的 23 项清单新增独立栏目，按 App 与访问入口、消息交互、商业消息与运营、开发者与模板配置分组；每项链接需求与验收依据。 / Create a separate section for all 23 features in the December 8 Phase 2 PRD, grouped by App/entry paths, messaging, business operations and developer/template configuration, with source and acceptance links. / Criar seção para os 23 recursos do PRD de 8 de dezembro, agrupados por App/acessos, mensagens, operação e desenvolvedor/modelos, com fontes e critérios. / Crear sección para las 23 funciones del PRD del 8 de diciembre, agrupadas por App/accesos, mensajes, operación y desarrollador/plantillas, con fuentes y criterios.
- 演示联系人保存与失败重试、短链矩阵、Push 隐私、桌面幂等、用户上行视频原文件校验、文本 Search 与图片 Lens/OCR/Search。 / Demonstrate contact saving/retry, short-link routing, push privacy, desktop idempotency, original user-video validation, text Search and image Lens/OCR/Search. / Demonstrar contatos e repetição, links curtos, privacidade push, idempotência no desktop, vídeo original do usuário e Search/Lens/OCR. / Demostrar contactos y reintentos, enlaces cortos, privacidad push, idempotencia en escritorio, video original del usuario y Search/Lens/OCR.
- 演示 Marketing 独立许可、首条与后续发送，模板人工受理／审核／版本变更／受控测试，以及服务开通与指标复算；待确认和暂缓能力单独标明。 / Demonstrate independent Marketing consent, first/follow-up sending, manual template intake/review/versioning/controlled testing, service activation and metric recomputation. Mark pending/deferred capabilities separately. / Demonstrar permissão independente de marketing, primeiro e próximos envios, recebimento/revisão/versões/teste de modelos, ativação e recálculo. Sinalizar pendências e adiamentos. / Demostrar permiso independiente Marketing, primer envío y siguientes, recepción/revisión/versiones/pruebas de plantillas, activación y recálculo. Señalar pendientes y aplazados.

23 项×4 语渲染、11 组状态与回归检查通过；9 个一期源场景保持一致，二期状态与一期隔离；版本与离线包装一致性检查通过。本地浏览器预览连接超时，发布后另核对可用性。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

[Nov 13 meeting recheck](Meeting-20261113-Recheck-v47.md)

Open the **Phase 2 interactions / 二期功能交互** tab in the prototype. The 23 scenarios use the 2026-12-08 Phase 2 PRD (snapshot d1:348). P1/P2 are priorities within Phase 2. [Feature coverage](phase2-feature-coverage.json).
