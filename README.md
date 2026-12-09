# Business Account Interactive Review

Current design: **v59** · 2026-12-09

PicPay is an example merchant. This prototype does not establish App/API implementation or acceptance.

- [Open interactive prototype](https://johnsun180406-netizen.github.io/business-account-interactive-review/prototype.html)
- [Version history / 版本记录 / Histórico / Historial](https://johnsun180406-netizen.github.io/business-account-interactive-review/versions.html)
- [Changelog](CHANGELOG.md) · [Versioning process](VERSIONING.md) · [Registry](versions.json)
- [Original project and IM review](https://johnsun180406-netizen.github.io/business-account-interactive-review/)
- Download [prototype.html](prototype.html) to open an offline interactive copy.

首页收藏会话显示筛选与选中状态 / Show home favourites filter and selection / Exibir filtro Favoritos e seleção no início / Mostrar filtro Favoritos y selección en inicio

- 修复收藏筛选已生效但筛选栏隐藏的问题：收藏商业会话后首页显示收藏筛选，入口打开时明确选中；取消收藏后保留空状态和返回全部的入口。 / Fix hidden filter controls while favourites filtering is active. Show Favourites after saving a business chat and select it when opened. Removing the last favourite keeps an empty state and All navigation. / Corrigir controles ocultos com filtro ativo. Exibir Favoritos ao salvar conversa e selecionar ao abrir. Ao remover a última, manter vazio e acesso a Todas. / Corregir controles ocultos con filtro activo. Mostrar Favoritos al guardar chat y seleccionarlo al abrir. Al quitar el último, conservar vacío y acceso a Todos.
- 二期分组改为收藏，延续 v58 的 11 项范围、手机号精准搜索和三种模板集中收藏。 / Rename the Phase 2 group to Favourites and retain v58 scope: 11 items, exact phone search and three grouped template styles. / Renomear grupo para Favoritos e manter escopo v58: 11 itens, busca exata e três estilos de modelo. / Renombrar grupo a Favoritos y conservar alcance v58: 11 elementos, búsqueda exacta y tres estilos de plantilla.

11 组功能检查通过，增加首页收藏筛选选中态断言；v58 线上已检查模板展示、模板收藏和首页同步，补丁发布后复核筛选可见性。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

[Nov 13 meeting recheck](Meeting-20261113-Recheck-v47.md)

[Video processing preview / 视频处理预览](https://johnsun180406-netizen.github.io/business-account-interactive-review/video-preview.html) · Open Phase 2 interactions for the App-only scope, saved messages and Add to Favourites. Local byte-size validation; conversion and upload are simulations.
