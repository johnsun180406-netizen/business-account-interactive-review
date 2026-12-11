# 商业号消息模板申请与审核演示

[打开交互原型](https://johnsun180406-netizen.github.io/business-account-interactive-review/business-account-template-journey/)

使用 PicPay 演示商业号体验模板申请。应用完成开发配置并关联商业号后，可直接进入模板库。首次正式提交模板申请时同步开通模板配置。

1. 在「消息模板 → 模板库」打开「支付成功通知」（payment_confirmed），查看示例正文和交易参考号。
2. 点击「申请此模板」，在「配置内容 → 正文」按需添加补充字段。核对手机预览和参数示例后送审。
3. 从「我的模板 → 查看详情」打开该申请，切换到平台审核演示。审核员可以通过、通知补件或驳回。补件与驳回须填写原因。
4. 返回商户申请结果，按意见修改并重新提交。审核员可以查看上次意见和本次改动。
5. 服务通知通过后可在申请详情启用。后续修订通过并启用后，旧版本停止生效。

本原型使用模拟数据。操作记录保存在当前浏览器，适合在同一浏览器内切换商户和审核员视角。

模板库中的服务通知、营销消息和验证消息均开放申请。审核通过后，服务通知和营销消息可启用与试发。验证码模板待启用。四个商业号的预置示例已启用，各账号仅展示对应模板。通过外链首次创建会话会自动收到欢迎语，再次进入保留原对话。收件人回复后，商业号另发服务入口。电费账单、提货预约和包裹配送支持先发送再回复，纯通知只展示消息内容。在「我的模板」中选择应用或商业号会自动带入另一项，点击「查询」更新列表。

## English

Choose English in the language menu. With a configured app linked to a business account, open the template library and select a Utility, Marketing or Authentication template. Configure its content, check the recipient preview and submit it for review. In My templates, open the details to see the decision, edit a returned application or activate an approved version. Approved Utility and Marketing templates can be activated and tested. Authentication templates are pending activation. The four accounts’ preset examples are active. Each library lists only the templates for that business account. Open the account link to start a conversation and receive the welcome automatically. Returning to the same conversation preserves the original exchange. Electricity bills, pickup bookings and parcel updates support quick replies after delivery; informational notices display only their content.

The app and business account filters are linked one to one. Select either to fill in the other, then click Search. This demo uses simulated data stored in your browser.

## Português (Brasil)

Selecione Português (Brasil) no menu de idiomas. Com o aplicativo configurado e vinculado a uma conta comercial, abra a biblioteca e escolha um modelo de utilidade, marketing ou autenticação. Configure o conteúdo, confira a prévia e envie o modelo para análise. Em Meus modelos, abra os detalhes para consultar a decisão, corrigir uma solicitação devolvida ou ativar uma versão aprovada. Modelos aprovados de utilidade e marketing podem ser ativados e testados. Modelos de autenticação aguardam ativação. Os exemplos predefinidos das quatro contas estão ativos. Cada biblioteca exibe apenas os modelos da respectiva conta comercial. Ao iniciar uma conversa pelo link da conta, as boas-vindas chegam automaticamente. Ao retornar, o histórico é preservado. Faturas de energia, agendamentos de retirada e avisos de envio aceitam respostas rápidas após a entrega. Avisos informativos exibem apenas o conteúdo.

Cada aplicativo corresponde a uma conta comercial. Nos filtros, selecionar um preenche o outro. Clique em Consultar para atualizar a lista. Esta demonstração usa dados simulados armazenados no navegador.

## 模板全流程校对

| 环节 | 原型中的结果 |
|---|---|
| 申请与审核 | 从当前商业号的模板库发起申请。必填信息缺失时阻止提交。补件和驳回必须填写原因，商户修改后可重新提交，新旧申请可以追溯。 |
| 启用与修订 | 审核通过后单独启用。新版启用时替换旧版，停用后拒绝新发送。 |
| 发送与送达 | 沙箱检查收件人授权和变量值。已受理的消息可以继续查看进度。收到送达回执后，消息以当次发送的模板和实参进入收件人会话。投递失败只显示在发送结果中。 |
| 用户与商业号对话 | 首次从外链创建会话时，已启用的欢迎语自动送达一次。同一商业号后续的通知、用户回复和业务答复按时间排列。相同模板的多次发送可以分别回复。纯通知只显示内容。 |
| 再次进入 | 同一浏览器、同一收件人重新打开外链可读回历史。其他商业号使用独立会话。旧版保存过的欢迎语及快捷回复可迁移，未保存的自由文本无法追溯。 |

**仍待明确的边界**

- 已交给通道的消息在模板停用后仍可接收最终回执。尚在排队的消息暂停。旧版被新版永久替换时，积压消息的取消或过期规则还需确定。
- 收件人可以把问题发进会话。人工客服的分派、接手和回信仍需接入客服系统。
- 演示使用当前浏览器存储。跨设备历史、消息保留期限，以及真实通道的重复和乱序回执，需要在服务端确定并联调。

### English · End-to-end review

Applications can be returned with a reason, revised and resubmitted. Approval and activation are separate. Activating a revision replaces the prior version. Only delivered messages enter the conversation, using the original send values. Each recipient has a separate history with each business account. Reopening the link in the same browser restores the welcome, notifications, user replies and business responses.

Messages already handed off can receive a final receipt after deactivation. Queued messages remain on hold. Expiry or cancellation after permanent replacement, human support routing, cross-device history, retention and live out-of-order or duplicate receipts still need product decisions or integration testing.

### Português (Brasil) · Revisão do fluxo

O comerciante pode consultar o motivo da devolução, corrigir e reenviar o modelo. A aprovação e a ativação são etapas distintas. Ativar uma revisão substitui a versão anterior. Só as mensagens entregues entram na conversa, com os dados do envio original. Cada destinatário tem um histórico por conta comercial. Ao reabrir o link no mesmo navegador, ele vê as boas-vindas, os avisos e as respostas de ambas as partes.

Após a desativação, os envios já encaminhados ainda podem receber a confirmação final. Os envios na fila ficam suspensos. Ainda é preciso definir ou validar o tratamento da fila após a substituição definitiva de uma versão, o atendimento humano, o histórico entre dispositivos, o prazo de retenção e os retornos reais duplicados ou fora de ordem.
