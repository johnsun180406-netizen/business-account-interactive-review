# Business Account Interactive Review

Current design: **v63** · 2026-12-09

PicPay is an example merchant. This prototype does not establish App/API implementation or acceptance.

- [Open interactive prototype](https://johnsun180406-netizen.github.io/business-account-interactive-review/prototype.html)
- [Version history / 版本记录 / Histórico / Historial](https://johnsun180406-netizen.github.io/business-account-interactive-review/versions.html)
- [Changelog](CHANGELOG.md) · [Versioning process](VERSIONING.md) · [Registry](versions.json)
- [Original project and IM review](https://johnsun180406-netizen.github.io/business-account-interactive-review/)
- Download [prototype.html](prototype.html) to open an offline interactive copy.

联系人直接保存与二期搜索范围修正 / Direct contact save and Phase 2 search scope / Salvar contato diretamente e ajustar busca da fase 2 / Guardar contacto directamente y ajustar búsqueda de fase 2

- 添加联系人直接以商户名称保存并显示结果，取消昵称编辑弹层；离线失败不改变原状态，恢复后可重试。 / Add contact saves directly under the business name with result feedback, removing the nickname form. Offline failure preserves state and supports retry. / Adicionar contato salva com nome da empresa e mostra resultado, sem editar apelido. Falha offline preserva estado e permite tentar novamente. / Agregar contacto guarda con nombre de empresa y muestra resultado, sin editar apodo. Error sin conexión conserva estado y permite reintentar.
- 二期发现商业号仅新增完整手机号精准搜索；移除 Handle 搜索入口文案、匹配和二期范围说明。 / Phase 2 discovery adds exact full-phone search; remove Handle search copy, matching and Phase 2 scope references. / Descoberta da fase 2 adiciona busca exata por telefone completo; remover texto e correspondência de identificador do escopo. / Descubrimiento de fase 2 agrega búsqueda exacta por teléfono completo; quitar texto y coincidencia por usuario del alcance.

24组回归检查通过，覆盖九场景保存、重复点击、离线重试、四语言搜索及授权独立性；一期测试源数据保持不变。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

[Nov 13 meeting recheck](Meeting-20261113-Recheck-v47.md)

[Video processing preview / 视频处理预览](https://johnsun180406-netizen.github.io/business-account-interactive-review/video-preview.html) · Open Phase 2 interactions for the App-only scope, saved messages and Add to Favourites. Local byte-size validation; conversion and upload are simulations.
