# Business Account Interactive Review

Current design: **v62** · 2026-12-09

PicPay is an example merchant. This prototype does not establish App/API implementation or acceptance.

- [Open interactive prototype](https://johnsun180406-netizen.github.io/business-account-interactive-review/prototype.html)
- [Version history / 版本记录 / Histórico / Historial](https://johnsun180406-netizen.github.io/business-account-interactive-review/versions.html)
- [Changelog](CHANGELOG.md) · [Versioning process](VERSIONING.md) · [Registry](versions.json)
- [Original project and IM review](https://johnsun180406-netizen.github.io/business-account-interactive-review/)
- Download [prototype.html](prototype.html) to open an offline interactive copy.

收藏模板保留单一消息时间 / Keep a single time on saved template cards / Manter um único horário nos modelos favoritos / Mantener una sola hora en plantillas favoritas

- 视觉核验发现模板卡片自带时间，收藏容器又追加了一次时间；保留卡片内时间，去掉外层重复显示，普通消息时间保持原样。 / Visual QA found the template's embedded time was repeated by the saved wrapper. Keep the card time and remove the duplicate; ordinary-message times stay unchanged. / QA visual identificou horário duplicado pelo contêiner. Manter horário do cartão e remover repetição; horários comuns sem alteração. / QA visual detectó hora duplicada por el contenedor. Conservar hora de tarjeta y quitar repetición; horas normales sin cambio.

21 组功能检查通过。v61 已在线确认 Images 与 Documents 排除模板，以及 All 可搜索完整文件模板；本补丁继续复核单一时间展示。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

[Nov 13 meeting recheck](Meeting-20261113-Recheck-v47.md)

[Video processing preview / 视频处理预览](https://johnsun180406-netizen.github.io/business-account-interactive-review/video-preview.html) · Open Phase 2 interactions for the App-only scope, saved messages and Add to Favourites. Local byte-size validation; conversion and upload are simulations.
