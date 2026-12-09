# Business Account Interactive Review

Current design: **v64** · 2026-12-09

PicPay is an example merchant. This prototype does not establish App/API implementation or acceptance.

- [Open interactive prototype](https://johnsun180406-netizen.github.io/business-account-interactive-review/prototype.html)
- [Version history / 版本记录 / Histórico / Historial](https://johnsun180406-netizen.github.io/business-account-interactive-review/versions.html)
- [Changelog](CHANGELOG.md) · [Versioning process](VERSIONING.md) · [Registry](versions.json)
- [Original project and IM review](https://johnsun180406-netizen.github.io/business-account-interactive-review/)
- Download [prototype.html](prototype.html) to open an offline interactive copy.

补齐普通图片 Lens 可操作示例 / Add an interactive ordinary-image Lens example / Adicionar exemplo interativo de Lens para imagens comuns / Agregar ejemplo interactivo de Lens para imágenes normales

- 修复 F086 仅有标题说明而缺少页面渲染的缺口，补充普通图片消息、长按菜单和图片详情更多菜单两个 Lens 入口。 / Fix the missing F086 view. Add an ordinary image, hold menu and image-details More menu with Lens entry points. / Corrigir a tela ausente F086. Adicionar imagem comum, menu de toque longo e Mais nos detalhes com acesso ao Lens. / Corregir vista ausente F086. Agregar imagen normal, menú de pulsación y Más en detalles con acceso a Lens.
- 补充识别中、相似结果、结果详情、无结果、服务失败、原图无法读取、重试与取消；两个入口使用同一原图并返回原位置。 / Add loading, visual matches, match detail, empty, service-error and unreadable-image states with retry/cancel. Both entries preserve the same image and return location. / Adicionar carregamento, resultados, detalhes, vazio, falha de serviço e original ilegível, com tentar novamente/cancelar. Preservar imagem e origem. / Agregar carga, resultados, detalle, vacío, error de servicio y original ilegible, con reintento/cancelación. Conservar imagen y origen.
- 增加四语言状态文案、两张示意图片切换和独立 Lens 快速预览；保持 Search、OCR 与组合模板范围独立。 / Add four-language states, two illustrative images and a Lens quick preview; keep Search, OCR and template-image scope separate. / Adicionar quatro idiomas, duas imagens ilustrativas e prévia rápida; manter busca, OCR e modelos separados. / Agregar cuatro idiomas, dos imágenes ilustrativas y vista rápida; mantener búsqueda, OCR y plantillas independientes.

30组回归检查通过，覆盖两个入口、四类识别结果、取消后的迟到回调、同图重试、返回位置及现有联系人/收藏回归。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

[Nov 13 meeting recheck](Meeting-20261113-Recheck-v47.md)

[Video processing preview / 视频处理预览](https://johnsun180406-netizen.github.io/business-account-interactive-review/video-preview.html) · Open Phase 2 interactions for the App-only scope, saved messages and Add to Favourites. Local byte-size validation; conversion and upload are simulations.
