# Business Account Interactive Review

Current design: **v60** · 2026-12-09

PicPay is an example merchant. This prototype does not establish App/API implementation or acceptance.

- [Open interactive prototype](https://johnsun180406-netizen.github.io/business-account-interactive-review/prototype.html)
- [Version history / 版本记录 / Histórico / Historial](https://johnsun180406-netizen.github.io/business-account-interactive-review/versions.html)
- [Changelog](CHANGELOG.md) · [Versioning process](VERSIONING.md) · [Registry](versions.json)
- [Original project and IM review](https://johnsun180406-netizen.github.io/business-account-interactive-review/)
- Download [prototype.html](prototype.html) to open an offline interactive copy.

接回商业主页及发现入口，补齐 B2B-414 会话导航 / Reuse profile/discovery entries and add B2B-414 chat navigation / Reutilizar perfil/descoberta e incluir navegação B2B-414 / Reutilizar perfil/búsqueda e incluir navegación B2B-414

- 添加联系人复用商业主页原有入口、保存弹层及联系人状态，去掉二期独立添加页面；保存后联系人、通知许可和会话创建分别管理。 / Reuse the existing business-profile Add contact entry, save sheet and contact state; remove the standalone Phase 2 form. Saving contacts remains independent of consent and chat creation. / Reutilizar entrada, painel e estado existentes no perfil; remover formulário paralelo. Salvar contato é independente de permissão/criação de conversa. / Reutilizar acceso, panel y estado existentes del perfil; quitar formulario paralelo. Guardar contacto es independiente de permiso/creación de chat.
- 在原发现商业号搜索框加入完整国际手机号精准匹配，保留名称及准确 Handle 搜索；搜索结果进入原商业主页，返回可回到搜索结果，不自动创建会话。 / Add full international phone exact matching to the existing discovery input, retaining name/exact handle search. Results open the existing profile and return to search without creating a chat. / Adicionar telefone internacional exato ao campo existente, mantendo nome/identificador. Resultados abrem perfil existente e retornam à busca sem criar conversa. / Agregar teléfono internacional exacto al campo existente, conservando nombre/usuario. Resultados abren perfil existente y vuelven a búsqueda sin crear chat.
- 新增 B2B-414 并关联原单：返回箭头旁消息数复用同版本 IM 口径；按截图展示浮动日期、双向跨日期滚动、加载更早历史及回到底部。12 项二期交互保留原有删除范围。 / Add B2B-414 with its original Jira link: reuse same-build IM back-count rules and screenshot-based floating dates, bidirectional date scrolling, older history and jump to bottom. Phase 2 has 12 items; prior removals remain. / Incluir B2B-414 e link original: contagem IM da mesma versão, data flutuante, rolagem bidirecional, histórico anterior e voltar ao fim. 12 itens; exclusões preservadas. / Incluir B2B-414 y enlace original: conteo IM de misma versión, fecha flotante, desplazamiento bidireccional, historial anterior y volver al final. 12 elementos; exclusiones conservadas.

14 组原入口、搜索、联系人保存、收藏回归和 IM 导航检查通过，包含四语日期显示及源测试数据保留。发布后检查原主页与搜索页面，以及 B2B-414 滚动行为。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

[Nov 13 meeting recheck](Meeting-20261113-Recheck-v47.md)

[Video processing preview / 视频处理预览](https://johnsun180406-netizen.github.io/business-account-interactive-review/video-preview.html) · Open Phase 2 interactions for the App-only scope, saved messages and Add to Favourites. Local byte-size validation; conversion and upload are simulations.
