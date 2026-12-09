# Business Account Interactive Review

Current design: **v65** · 2026-12-09

PicPay is an example merchant. This prototype does not establish App/API implementation or acceptance.

- [Open interactive prototype](https://johnsun180406-netizen.github.io/business-account-interactive-review/prototype.html)
- [Version history / 版本记录 / Histórico / Historial](https://johnsun180406-netizen.github.io/business-account-interactive-review/versions.html)
- [Changelog](CHANGELOG.md) · [Versioning process](VERSIONING.md) · [Registry](versions.json)
- [Original project and IM review](https://johnsun180406-netizen.github.io/business-account-interactive-review/)
- Download [prototype.html](prototype.html) to open an offline interactive copy.

合并 Lens 与图片搜索 / Merge Lens and Image Search / Unificar Lens e Busca por imagem / Unificar Lens y Búsqueda por imagen

- 依据确认的现有实现，Lens 与 Search 使用同一 API 和流程，合并为“图片搜索”；F086/F088 合并计一项，二期栏目由12项调整为11项。 / Per the confirmed implementation, Lens and Search share one API and flow. Keep Image Search once; consolidate F086/F088 into one item, reducing the Phase 2 list from 12 to 11. / Conforme implementação confirmada, Lens e Search usam a mesma API e fluxo. Manter Busca por imagem uma vez; F086/F088 contam como um item, reduzindo a lista de 12 para 11. / Según implementación confirmada, Lens y Search usan la misma API y flujo. Conservar Búsqueda por imagen una vez; F086/F088 cuentan como un elemento, reduciendo la lista de 12 a 11.
- 普通图片长按、图片详情搜索和原示例链接复用同一交互，保留加载、结果、失败重试与返回原图；提取文字入口仍独立。 / Image hold, detail Search and legacy preview links use one flow with loading, results, retry and return to the source. Text extraction stays separate. / Toque longo, busca nos detalhes e links anteriores usam um fluxo com carregamento, resultados, repetição e retorno. Extração de texto permanece separada. / Pulsación, búsqueda en detalles y enlaces anteriores usan un flujo con carga, resultados, reintento y regreso. Extracción de texto permanece independiente.

33组回归检查通过，包括唯一栏目、旧入口兼容、提取文字页面转入共享搜索并返回同一原图、取消与迟到结果保护。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

[Nov 13 meeting recheck](Meeting-20261113-Recheck-v47.md)

[Video processing preview / 视频处理预览](https://johnsun180406-netizen.github.io/business-account-interactive-review/video-preview.html) · Open Phase 2 interactions for the App-only scope, saved messages and Add to Favourites. Local byte-size validation; conversion and upload are simulations.
