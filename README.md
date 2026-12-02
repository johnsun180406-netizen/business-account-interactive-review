# Business Account Interactive Review

Current design: **v52** · 2026-12-02

PicPay is an example merchant. This prototype does not establish App/API implementation or acceptance.

- [Open interactive prototype](https://johnsun180406-netizen.github.io/business-account-interactive-review/prototype.html)
- [Version history / 版本记录 / Histórico / Historial](https://johnsun180406-netizen.github.io/business-account-interactive-review/versions.html)
- [Changelog](CHANGELOG.md) · [Versioning process](VERSIONING.md) · [Registry](versions.json)
- [Original project and IM review](https://johnsun180406-netizen.github.io/business-account-interactive-review/)
- Download [prototype.html](prototype.html) to open an offline interactive copy.

补充首条 Utility 下行自动创建会话说明 / Clarify automatic conversation creation for the first Utility message / Esclarecer a criação automática da conversa na primeira mensagem Utility / Aclarar la creación automática del chat con el primer mensaje Utility

- 首条 Utility 通过发送及投递资格校验后，无会话时自动创建商业会话并保留列表记录；已有会话直接复用。 / After the first Utility message passes sending and delivery eligibility checks, automatically create and retain a conversation if absent; otherwise reuse the existing conversation. / Após a primeira mensagem Utility passar pelas verificações de envio e entrega, criar e manter automaticamente a conversa se não existir; caso contrário, reutilizar a existente. / Tras validar la elegibilidad de envío y entrega del primer mensaje Utility, crear y conservar automáticamente el chat si no existe; de lo contrario, reutilizar el existente.
- 创建会话不以用户打开通知、进入会话或接受授权为前提；不会自动接受 Utility 通知，也不会自动开启服务窗口。 / Conversation creation does not wait for notification opening, chat entry or consent, and neither accepts Utility notifications nor opens a service window. / A criação não aguarda a abertura da notificação, a entrada na conversa ou a autorização, e não autoriza notificações Utility nem abre uma janela de atendimento. / La creación no espera a que se abra la notificación, se entre al chat o se acepte el permiso, y no autoriza avisos Utility ni abre una ventana de servicio.
- 在账单与费用、配送状态、就诊预约的第一步补充交互说明；保留原文件中的场景、消息、按钮和时间。 / Add interaction notes to the first step of bill, delivery and appointment scenarios while preserving source scenarios, messages, buttons and times. / Adicionar notas à primeira etapa dos cenários de fatura, entrega e consulta, preservando cenários, mensagens, botões e horários da fonte. / Añadir notas al primer paso de los escenarios de factura, entrega y cita, conservando los escenarios, mensajes, botones y horarios de origen.

四语说明及36组场景备注检查通过；9个源场景数据保持一致；原型状态检查确认接受授权不自动开窗、有效用户上行才开窗。版本与包装一致性检查通过；本轮未新增浏览器视觉验收。

PRD同步双向上限和禁用视频；Marketing一期范围、四项首条入口、CNPJ、接待提示及回执语义需收口；MIME、字节与计数细则、通讯录接口、分享、举报枚举及实际安全保护待确认。

[Nov 13 meeting recheck](Meeting-20261113-Recheck-v47.md)
