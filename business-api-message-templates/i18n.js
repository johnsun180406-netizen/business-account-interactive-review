/* Static UI translations; user-entered names and descriptions remain in their original language. */
const localeOptions=[['zh','中文'],['en','English'],['pt','Português']];
let platformLocale='zh';
try{platformLocale=localStorage.getItem('phiz-devcenter-locale')||'zh';}catch{}
if(!localeOptions.some(([id])=>id===platformLocale))platformLocale='zh';
const translationRows=`
统一 PhizChat 身份|One PhizChat identity|Uma identidade PhizChat
登录与联系方式|Sign-in & contact methods|Login e formas de contato
邮箱绑定|Email connection|Vincular e-mail
可选绑定|Optional|Opcional
从这里开始构建|Start building here|Comece a criar aqui
了解平台能力与接入流程|Explore capabilities and integration|Conheça os recursos e a integração
查看开发文档|Explore the docs|Ver documentação
视觉与布局优化|Design & layout refresh|Novo design e layout

开发者中心|Developer Center|Central do desenvolvedor
商业平台 ↗|Business platform ↗|Plataforma comercial ↗
界面语言|Interface language|Idioma da interface
文档中心 ↗|Documentation ↗|Documentação ↗
文档中心|Documentation|Documentação
帐号与绑定|Account & connections|Conta e vínculos
帐号设置|Account settings|Configurações da conta
接入指南|Integration guide|Guia de integração
开发者通知|Developer notifications|Notificações
我的应用|My apps|Meus aplicativos
创建应用|Create app|Criar aplicativo
＋ 创建应用|＋ Create app|＋ Criar aplicativo
创建你的第一个应用|Create your first app|Crie seu primeiro aplicativo
创建与管理应用，连接 PhizChat 的开放能力。|Create and manage apps that connect to PhizChat services.|Crie e gerencie aplicativos conectados aos serviços do PhizChat.
从使用场景开始，逐步完成应用接入。|Start with a use case and follow the integration steps.|Comece por um caso de uso e siga as etapas de integração.
填写应用资料、选择场景，再关联开发组织。邮箱可在帐号设置中按需绑定。|Add app details, choose use cases, then connect an organization. Email can be linked optionally in account settings.|Preencha os dados, escolha os casos de uso e vincule uma organização. O e-mail é opcional nas configurações da conta.
全部应用|All apps|Todos os aplicativos
待处理|Pending actions|Pendências
已归档|Archived|Arquivados
搜索应用|Search apps|Buscar aplicativos
按应用名称搜索|Search by app name|Buscar pelo nome do aplicativo
选择使用场景，按引导完成接入准备。|Choose a use case and follow the setup guide.|Escolha um caso de uso e siga o guia de configuração.
尚未创建 · 已保留填写内容|Not created · Your details are retained|Não criado · Dados mantidos
继续创建 →|Continue setup →|Continuar criação →
从你的使用场景开始|Start with your use case|Comece pelo seu caso de uso
按照分步引导创建应用，让接入路径更清晰。|Follow the guided steps to create your app.|Siga as etapas para criar seu aplicativo.
先填写应用资料，选择需要的使用场景|First, add app details and choose your use cases|Primeiro, preencha os dados e escolha os casos de uso
再关联组织，没有组织也可在流程中创建或加入|Then connect an organization, or create or join one along the way|Depois, vincule uma organização ou crie ou entre em uma durante o processo
检查创建要求后，确认信息并创建应用|Check the requirements, review your details and create the app|Confira os requisitos, revise os dados e crie o aplicativo
暂不创建|Not now|Agora não
开始创建|Get started|Começar
关闭创建提示|Close creation introduction|Fechar introdução
应用资料|App details|Dados do aplicativo
使用场景|Use cases|Casos de uso
关联组织|Organization|Organização
创建要求|Requirements|Requisitos
确认信息|Review|Revisão
创建应用进度|App creation progress|Progresso da criação
先介绍一下你的应用|Tell us about your app|Conte sobre seu aplicativo
填写基本资料，帮助你和团队识别这个应用。|Add basic details so your team can identify this app.|Preencha os dados básicos para sua equipe identificar o aplicativo.
应用名称|App name|Nome do aplicativo
例如：客户服务助手|For example: Customer service assistant|Por exemplo: Assistente de atendimento
2–60 个字符，可在创建后修改。|2–60 characters. You can change this after creation.|De 2 a 60 caracteres. Você pode alterar depois.
应用简介|App description|Descrição do aplicativo
选填|Optional|Opcional
简要说明应用提供什么服务|Briefly describe the service your app provides|Descreva brevemente o serviço do aplicativo
主要服务对象|Primary audience|Público principal
我所在的组织|My organization|Minha organização
其他组织或客户|Other organizations or clients|Outras organizações ou clientes
使用当前 PhizChat 帐号接收服务通知。邮箱可选绑定，不作为创建应用的必填项。|Service notifications go to your PhizChat account. Linking an email is optional and is not required to create an app.|As notificações vão para sua conta PhizChat. Vincular um e-mail é opcional e não é obrigatório para criar um aplicativo.
保存草稿并退出|Save draft & exit|Salvar rascunho e sair
上一步|Back|Voltar
下一步|Next|Avançar
应用创建与能力开通分别处理。创建成功后，还需完成应用审核、启用及所需权限配置。|App creation and service access are separate. After creation, complete app review, activation and the required permission setup.|A criação do aplicativo e a liberação de recursos são separadas. Depois, conclua a revisão, a ativação e as permissões necessárias.
你希望应用实现什么？|What would you like your app to do?|O que seu aplicativo deve fazer?
选择一个或多个使用场景，后续将按所选场景提供接入清单。|Choose one or more use cases. Your setup checklist will reflect your selections.|Escolha um ou mais casos de uso. A lista de integração será adaptada às suas escolhas.
使用场景分类|Use case categories|Categorias de casos de uso
全部场景|All use cases|Todos os casos de uso
业务连接|Business integration|Integração de negócios
小程序|Mini apps|Mini aplicativos
其他|Other|Outros
通过 Business API 连接业务服务|Connect business services with Business API|Conectar serviços com a Business API
让业务系统与 PhizChat 用户连接，构建客户服务与消息交互。|Connect business systems to PhizChat users for customer service and messaging.|Conecte sistemas aos usuários do PhizChat para atendimento e troca de mensagens.
创建后继续配置所需接口、回调及权限。可用能力与开放范围以最终平台规则为准。|After creation, configure the required APIs, callbacks and permissions. Available services follow the final platform rules.|Após a criação, configure APIs, callbacks e permissões. Os recursos disponíveis seguem as regras finais da plataforma.
开发 PhizChat 小程序|Build a PhizChat mini app|Desenvolver um mini aplicativo PhizChat
在 PhizChat 中提供轻量服务，连接已有业务或构建新的体验。|Offer lightweight services in PhizChat, connect your business or build a new experience.|Ofereça serviços leves no PhizChat, conecte seu negócio ou crie uma nova experiência.
创建后按小程序接入流程补充配置与发布资料。此处为建议的场景入口，具体开放规则待确认。|After creation, complete mini app configuration and release details. This use case is proposed; availability rules are still to be confirmed.|Após a criação, complete a configuração e os dados de publicação. Este caso de uso é uma proposta; as regras de disponibilidade ainda serão confirmadas.
其他接入场景|Other integration use cases|Outros casos de integração
尚未确定具体能力，先建立应用并进一步了解接入方式。|Create an app first and explore the integration options.|Crie um aplicativo e explore as opções de integração.
此选项不会自动开通任何 API 权限，创建后可继续配置应用的接入能力。|This option does not grant API permissions automatically. Configure service access after creation.|Esta opção não libera permissões de API automaticamente. Configure o acesso após a criação.
了解这个场景|Learn about this use case|Saiba mais sobre este caso
收起场景说明|Hide use case details|Ocultar detalhes do caso
将应用关联至开发组织|Connect your app to an organization|Vincule seu aplicativo a uma organização
应用归属于组织，组织成员按角色协作。仅展示你有应用创建权限的组织。|Apps belong to an organization, where members collaborate by role. Only organizations where you can create apps are shown.|Os aplicativos pertencem a uma organização, com colaboração por funções. São exibidas apenas organizações em que você pode criar aplicativos.
你还没有可关联的组织|No eligible organizations yet|Nenhuma organização disponível
创建自己的开发组织，或通过管理员邀请加入已有组织。|Create an organization, or join an existing one through an administrator's invitation.|Crie uma organização ou entre em uma existente por convite de um administrador.
创建新组织|Create organization|Criar organização
通过邀请加入|Join by invitation|Entrar por convite
＋ 创建其他组织|＋ Create another organization|＋ Criar outra organização
通过邀请加入组织|Join an organization by invitation|Entrar em uma organização por convite
创建或加入组织后，将返回当前步骤；应用资料和场景选择会保留。|After creating or joining an organization, return to this step with your app details and use cases retained.|Depois de criar ou entrar em uma organização, você retorna a esta etapa com os dados e casos de uso mantidos.
你的角色：|Your role:|Sua função:
组织所有者|Organization owner|Proprietário da organização
开发者|Developer|Desenvolvedor
可创建应用|Can create apps|Pode criar aplicativos
已认证|Verified|Verificada
认证审核中|Verification in review|Verificação em análise
待主体认证|Verification required|Verificação necessária
创建开发组织|Create a developer organization|Criar organização de desenvolvimento
为你的团队创建开发空间，之后继续关联应用。|Create a workspace for your team, then continue connecting your app.|Crie um espaço para sua equipe e continue vinculando o aplicativo.
完成后返回“关联组织”，已填写的应用资料会保留。|Return to Organization after completion. Your app details will be retained.|Depois, retorne à etapa Organização. Os dados do aplicativo serão mantidos.
组织名称|Organization name|Nome da organização
请输入公司或团队名称|Enter your company or team name|Digite o nome da empresa ou equipe
你将成为组织所有者。组织创建后仍需完成主体认证。|You will be the owner. The organization will still need identity verification.|Você será o proprietário. A organização ainda precisará concluir a verificação de identidade.
当前 PhizChat 帐号|Current PhizChat account|Conta PhizChat atual
取消|Cancel|Cancelar
创建并返回|Create & return|Criar e voltar
关闭组织创建|Close organization creation|Fechar criação de organização
关闭组织加入|Close invitation dialog|Fechar convite
使用当前 PhizChat 帐号接受管理员邀请，获得相应组织角色。|Accept the administrator's invitation with your current PhizChat account to receive the assigned role.|Aceite o convite com sua conta PhizChat atual para receber a função atribuída.
已有 PhizChat 登录身份，无需重新注册其他帐号。|Use your existing PhizChat identity. No additional account is needed.|Use sua identidade PhizChat existente. Não é necessário criar outra conta.
邀请编号|Invitation code|Código do convite
请输入管理员提供的邀请编号|Enter the code from your administrator|Digite o código enviado pelo administrador
也可从管理员分享的邀请链接进入此流程。|You can also start from an invitation link shared by an administrator.|Você também pode usar um link de convite compartilhado pelo administrador.
核对邀请并加入|Verify invitation & join|Verificar convite e entrar
邀请无效或已过期，请核对编号或联系管理员。|This invitation is invalid or expired. Check the code or contact the administrator.|O convite é inválido ou expirou. Confira o código ou fale com o administrador.
检查应用创建要求|Check app creation requirements|Confira os requisitos de criação
当前组织：|Current organization:|Organização atual:
请先关联开发组织|Connect an organization first|Vincule uma organização primeiro
。完成必要要求后，即可确认并创建应用。|. Complete the requirements, then review and create your app.|. Conclua os requisitos, revise os dados e crie seu aplicativo.
组织主体认证|Organization identity verification|Verificação da organização
创建前必需|Required before creation|Obrigatório antes de criar
组织认证已通过，可以继续创建应用。|The organization is verified. You can continue creating your app.|A organização foi verificada. Você pode continuar a criação.
认证材料已提交，等待平台审核。|Verification details submitted. Awaiting platform review.|Dados de verificação enviados. Aguardando análise da plataforma.
当前组织尚未认证。根据现有接入规则，认证通过后才能创建应用。|The organization is not verified yet. Current integration rules require verification before creating an app.|A organização ainda não foi verificada. As regras atuais exigem verificação antes de criar um aplicativo.
查看认证进度|View verification status|Ver andamento da verificação
去完成认证|Complete verification|Concluir verificação
应用创建权限|App creation permission|Permissão para criar aplicativos
你已具备所选组织的应用创建权限。|You can create apps for this organization.|Você pode criar aplicativos nesta organização.
关联组织后核对应用创建权限。|Check app creation permissions after connecting an organization.|Confira as permissões após vincular uma organização.
应用审核、安全与接口授权|App review, security & API permissions|Revisão, segurança e permissões de API
创建后配置|Set up after creation|Configurar após a criação
应用创建后，再完成审核、启用、IP 白名单与所需 scope 申请，不在此处提前授予权限。|After creation, complete review, activation, IP allowlisting and scope requests. No permissions are granted at this step.|Após a criação, conclua a revisão, a ativação, a lista de IPs permitidos e os scopes. Nenhuma permissão é concedida nesta etapa.
本稿展示认证状态及返回路径。正式的证件材料、审核规则与认证表单需要另行确认。|This prototype demonstrates verification status and navigation. Required documents, review rules and the verification form are still to be confirmed.|Este protótipo demonstra os estados e a navegação da verificação. Documentos, regras e formulário ainda serão confirmados.
认证期间可退出向导，应用资料与场景选择将保留。认证通过后，返回当前步骤继续创建。|You may exit the wizard while verification is pending. Your details are retained; return to this step once verification is approved.|Você pode sair do assistente durante a verificação. Os dados serão mantidos; retorne a esta etapa após a aprovação.
返回创建流程|Return to setup|Voltar à criação
模拟提交认证|Simulate verification submission|Simular envio da verificação
关闭认证提示|Close verification dialog|Fechar verificação
模拟组织认证通过|Simulate organization approval|Simular aprovação da organização
确认应用信息|Review app information|Revise os dados do aplicativo
检查以下资料。创建后，应用将进入后续审核与接入配置流程。|Review the details below. After creation, your app proceeds to review and integration setup.|Confira os dados abaixo. Após a criação, o aplicativo segue para revisão e configuração.
尚未填写|Not provided|Não preenchido
未填写|Not provided|Não preenchido
服务对象|Audience|Público
尚未选择|Not selected|Não selecionado
所属组织|Organization|Organização
尚未关联|Not connected|Não vinculada
待认证|Verification pending|Verificação pendente
通知帐号|Notification account|Conta de notificações
修改|Edit|Editar
我确认以上信息，并有权代表所选组织创建应用。|I confirm these details and am authorized to create an app for this organization.|Confirmo os dados e tenho autorização para criar um aplicativo nesta organização.
请检查资料、组织认证及确认项。|Check the details, organization verification and confirmation.|Confira os dados, a verificação da organização e a confirmação.
应用已创建|App created|Aplicativo criado
应用已进入后续审核与接入配置流程。|Your app is ready for review and integration setup.|Seu aplicativo está pronto para revisão e configuração.
接下来按清单完成接入准备。|Follow the checklist to complete integration setup.|Siga a lista para concluir a configuração.
示例应用|Example app|Aplicativo de exemplo
示例组织|Example organization|Organização de exemplo
应用状态|App status|Status do aplicativo
待应用审核|App review pending|Revisão pendente
查看接入清单|View setup checklist|Ver lista de integração
返回我的应用|Back to my apps|Voltar aos meus aplicativos
原型演示结果，不生成真实应用或密钥|Prototype result. No real app or secret is created.|Resultado de demonstração. Nenhum aplicativo ou segredo real é criado.
应用详情|App details|Detalhes do aplicativo
演示应用|Demo app|Aplicativo de demonstração
应用已创建。审核通过、运行时启用、安全配置与接口授权分别完成后，方可按获准范围调用接口。|Your app is created. API access requires separate approval, runtime activation, security configuration and permissions.|Seu aplicativo foi criado. O acesso às APIs exige aprovação, ativação, configuração de segurança e permissões separadas.
应用接入清单|Setup checklist|Lista de integração
应用创建|App creation|Criação do aplicativo
已完成|Completed|Concluído
应用审核|App review|Revisão do aplicativo
待审核|Pending review|Em análise
运行时启用|Runtime activation|Ativação em execução
待启用|Not enabled|Não ativado
IP 白名单|IP allowlist|Lista de IPs permitidos
待配置|Not configured|Não configurado
接口 scope 授权|API scope permissions|Permissões de scope da API
待申请|Not requested|Não solicitado
已选择的使用场景|Selected use cases|Casos de uso selecionados
应用创建后，在此查看所选场景的接入引导。|View integration guidance for your selected use cases here after creation.|Após a criação, consulte aqui os guias dos casos de uso selecionados.
一个 PhizChat 帐号，|One PhizChat account.|Uma conta PhizChat.
开始你的开放之旅。|Start building.|Comece a criar.
从 PhizChat，|With PhizChat,|Com o PhizChat,
连接更多可能。|connect more possibilities.|conecte novas possibilidades.
安全确认，|Confirm securely.|Confirme com segurança.
继续你的接入。|Continue your integration.|Continue sua integração.
开放能力|Open services.|Recursos abertos.
简化接入|Simpler integration.|Integração simples.
连接你的团队，|Connect your team.|Conecte sua equipe.
一起构建。|Build together.|Criem juntos.
准备就绪，|You are ready.|Tudo pronto.
开始构建。|Start building.|Comece a criar.
统一帐号，|One account.|Uma só conta.
安心连接。|Connect with confidence.|Conecte com confiança.
使用 PhizChat 帐号登录，连接开放能力，|Sign in with PhizChat and connect to open services.|Entre com o PhizChat e conecte-se aos serviços.
让每一个想法更快落地。|Bring your ideas to life faster.|Transforme suas ideias em realidade.
一个 PhizChat 帐号，统一开发者身份|One PhizChat account for your developer identity|Uma conta PhizChat para sua identidade de desenvolvedor
应用、团队与权限，清晰管理|Manage apps, teams and permissions clearly|Gerencie aplicativos, equipes e permissões
邮箱按需绑定，接入更从容|Link an email only when you need it|Vincule um e-mail quando precisar
帐号登录|Sign in|Entrar
开发者开通|Developer activation|Ativação de desenvolvedor
进入控制台|Open console|Abrir painel
登录开发者中心|Sign in to Developer Center|Entre na Central do desenvolvedor
使用你的 PhizChat 帐号，继续开发者之旅。|Use your PhizChat account to continue building.|Use sua conta PhizChat para continuar.
PhizChat 扫码登录|Sign in with PhizChat QR|Entrar com QR do PhizChat
模拟扫码登录，进入开发者开通|Simulate QR sign-in and activate developer access|Simular login por QR e ativar acesso
点击二维码，模拟扫码登录|Click the QR code to simulate sign-in|Clique no QR para simular o login
登录成功后，继续开通开发者身份|After sign-in, activate your developer access|Após o login, ative seu acesso de desenvolvedor
模拟扫码登录，继续|Simulate QR sign-in & continue|Simular login por QR e continuar
开发者中心将申请以下公开信息|Developer Center requests this public information|A Central solicita estas informações públicas
头像、昵称|Profile photo and nickname|Foto do perfil e apelido
使用 PhizChat 安全登录|Sign in securely with PhizChat|Entre com segurança pelo PhizChat
登录成功后，继续开通开发者身份。|After sign-in, activate your developer access.|Após o login, ative seu acesso de desenvolvedor.
模拟 PhizChat 登录，继续|Simulate PhizChat sign-in & continue|Simular login PhizChat e continuar
原型演示：点击后直接进入下一步|Prototype: click to continue to the next step|Protótipo: clique para ir à próxima etapa
还没有 PhizChat 帐号？|No PhizChat account yet?|Ainda não tem conta PhizChat?
下载并注册 ↗|Download & sign up ↗|Baixar e cadastrar ↗
已有帐号无需重新注册|Already have an account? No need to sign up again|Já tem uma conta? Não precisa se cadastrar novamente
不可扫描的演示二维码|Demo QR code, not scannable|QR de demonstração, não escaneável
二维码已过期|QR code expired|QR expirado
刷新二维码|Refresh QR code|Atualizar QR
请刷新后使用 PhizChat 重新扫码|Refresh the code and scan again with PhizChat|Atualize o código e escaneie novamente pelo PhizChat
登录已取消|Sign-in cancelled|Login cancelado
你尚未登录开发者中心，可以重新发起登录。|You have not signed in yet. You can try again.|Você ainda não entrou. Tente novamente.
已在 PhizChat 中取消本次登录请求。|This sign-in request was cancelled in PhizChat.|Esta solicitação de login foi cancelada no PhizChat.
重新扫码登录|Scan again to sign in|Escanear novamente para entrar
先浏览文档|Browse documentation|Ver documentação
先拥有一个 PhizChat 帐号|Get a PhizChat account first|Crie sua conta PhizChat primeiro
下载 PhizChat，在 App 内完成注册，|Download PhizChat and sign up in the app.|Baixe o PhizChat e cadastre-se no aplicativo.
再回到这里登录开发者中心。|Then return here to sign in to Developer Center.|Depois, volte aqui para entrar na Central.
下载 PhizChat|Download PhizChat|Baixar PhizChat
下载二维码|Download QR code|QR para download
扫码前往|Scan to open|Escaneie para abrir
我已完成注册，返回登录|I have signed up — back to sign-in|Já me cadastrei — voltar ao login
请完成 App 内注册后，返回开发者中心|After signing up in the app, return to Developer Center|Após o cadastro no aplicativo, volte à Central
下载 App|Download app|Baixar aplicativo
注册帐号|Sign up|Cadastrar conta
返回登录|Back to sign-in|Voltar ao login
请在 PhizChat 中确认|Confirm in PhizChat|Confirme no PhizChat
扫码成功。请使用手机上的当前帐号确认登录。|QR scanned. Confirm sign-in using the account on your phone.|QR escaneado. Confirme o login com a conta no seu celular.
允许开发者中心获取你的头像和昵称|Allow Developer Center to access your profile photo and nickname|Permita que a Central acesse sua foto e seu apelido
并使用当前 PhizChat 帐号登录|and sign in with your current PhizChat account|e entre com sua conta PhizChat atual
确认登录|Confirm sign-in|Confirmar login
取消登录|Cancel sign-in|Cancelar login
PhizChat App 确认页示意|PhizChat app confirmation preview|Prévia da confirmação no PhizChat
手机确认后，网页自动继续原操作|After phone confirmation, continue on the web|Após confirmar no celular, continue na web
开通开发者身份|Activate developer access|Ative seu acesso de desenvolvedor
继续使用当前 PhizChat 帐号，开始接入开放能力。|Keep using your PhizChat account to start integrating.|Continue com sua conta PhizChat para começar a integração.
PhizChat 帐号 · 演示用户|PhizChat account · Demo user|Conta PhizChat · Usuário de demonstração
演示用户|Demo user|Usuário de demonstração
已登录|Signed in|Conectado
开发者显示名称|Developer display name|Nome de exibição
请输入显示名称|Enter a display name|Digite um nome de exibição
默认使用 PhizChat 昵称，可在帐号设置中修改。|Defaults to your PhizChat nickname. Change it in account settings.|O padrão é seu apelido no PhizChat. Altere nas configurações da conta.
一个帐号，统一身份|One account, one identity|Uma conta, uma identidade
开发者身份将关联至当前 PhizChat 帐号。组织认证和应用权限在开通后单独管理。|Developer access is linked to your PhizChat account. Organization verification and app permissions are managed separately.|O acesso de desenvolvedor será vinculado à sua conta PhizChat. A verificação e as permissões são gerenciadas separadamente.
我已阅读并同意|I have read and agree to|Li e concordo com
《开发者服务协议》|Developer Terms of Service|Termos de Serviço do Desenvolvedor
同意并继续|Agree & continue|Concordar e continuar
不是你的帐号？|Not your account?|Não é sua conta?
切换帐号|Switch account|Trocar conta
统一管理当前 PhizChat 帐号的绑定信息。|Manage connections for your PhizChat account.|Gerencie os vínculos da sua conta PhizChat.
PhizChat 帐号|PhizChat account|Conta PhizChat
用于登录开发者中心|Used to sign in to Developer Center|Usada para entrar na Central
已连接|Connected|Conectada
邮箱|Email|E-mail
可选绑定，用于接收通知|Optional connection for notifications|Vínculo opcional para notificações
已绑定|Linked|Vinculado
去绑定|Link email|Vincular e-mail
邮箱关联至当前 PhizChat 帐号，不会创建新的开发者帐号，也不会自动合并其他帐号。|Email is linked to your existing PhizChat account. It does not create a new account or merge other accounts.|O e-mail é vinculado à sua conta PhizChat existente. Não cria uma nova conta nem une outras contas.
返回控制台|Back to console|Voltar ao painel
绑定邮箱|Link email|Vincular e-mail
添加一个联系邮箱，接收开发者服务通知。|Add an email to receive developer service notifications.|Adicione um e-mail para receber notificações de serviços.
不绑定也可以继续使用开发者中心。|You can use Developer Center without linking an email.|Você pode usar a Central sem vincular um e-mail.
邮箱地址|Email address|Endereço de e-mail
请输入邮箱地址|Enter an email address|Digite um endereço de e-mail
请绑定你可以正常接收邮件的邮箱。|Use an email address you can access.|Use um e-mail ao qual você tenha acesso.
邮箱验证码|Email verification code|Código de verificação do e-mail
请输入 6 位验证码|Enter the 6-digit code|Digite o código de 6 dígitos
获取验证码|Send code|Enviar código
重新发送|Resend|Reenviar
验证并绑定|Verify & link|Verificar e vincular
暂不绑定，继续使用|Skip for now & continue|Pular por enquanto e continuar
绑定仅增加当前帐号的联系方式，不改变 PhizChat 登录方式。|Linking adds a contact method to your account without changing PhizChat sign-in.|O vínculo adiciona um contato à conta sem alterar o login pelo PhizChat.
邮箱绑定成功|Email linked|E-mail vinculado
已关联至当前 PhizChat 帐号。|Linked to your current PhizChat account.|Vinculado à sua conta PhizChat atual.
你仍使用 PhizChat 帐号登录开发者中心，邮箱用于接收开发者服务通知。|Continue signing in with PhizChat. Email is used for developer notifications.|Continue entrando com o PhizChat. O e-mail é usado para notificações.
查看帐号设置|View account settings|Ver configurações da conta
返回帐号设置|Back to account settings|Voltar às configurações da conta
返回上一步|Back|Voltar
模拟扫码登录 →|Simulate QR sign-in →|Simular login por QR →
← 上一页|← Previous page|← Página anterior
下一页 →|Next page →|Próxima página →
设计说明|Design notes|Notas de design
查看演示验证码|Show demo code|Ver código de demonstração
查看演示邀请|Show demo invitation|Ver convite de demonstração
官网品牌色与三语|Brand theme & three languages|Tema da marca e três idiomas
PhizChat 官网品牌色|PhizChat brand theme|Tema da marca PhizChat
PhizChat 帐号登录|PhizChat sign-in|Login PhizChat
下载与注册引导|Download & sign-up|Download e cadastro
App 确认登录|App sign-in confirmation|Confirmação de login no aplicativo
创建应用提示|App creation introduction|Introdução à criação
填写应用资料|App information|Dados do aplicativo
选择使用场景|Choose use cases|Escolher casos de uso
关联开发组织|Connect organization|Vincular organização
通过邀请加入|Join by invitation|Entrar por convite
应用创建完成|App created|Aplicativo criado
PhizChat 注册交互原型|PhizChat onboarding prototype|Protótipo de cadastro PhizChat
原型演示：点击后直接进入下一步|Prototype: click to continue|Protótipo: clique para continuar
请输入有效的邮箱地址|Enter a valid email address|Digite um e-mail válido
该邮箱已绑定其他帐号，请更换邮箱或联系支持|This email is linked to another account. Use another email or contact support.|Este e-mail já está vinculado a outra conta. Use outro ou fale com o suporte.
请先获取当前邮箱的验证码|Request a code for this email first|Solicite primeiro um código para este e-mail
验证码不正确，请重新输入|Incorrect code. Try again.|Código incorreto. Tente novamente.
演示：验证码为 123456，未发送真实邮件|Demo code: 123456. No email was sent.|Código de demonstração: 123456. Nenhum e-mail foi enviado.
演示邀请编号：PHIZ-DEMO|Demo invitation code: PHIZ-DEMO|Convite de demonstração: PHIZ-DEMO
演示验证码：123456；须先点击获取验证码|Demo code: 123456. Click Send code first.|Código: 123456. Clique primeiro em Enviar código.
组织已创建，应用资料与场景选择已保留|Organization created. App details and use cases retained.|Organização criada. Dados e casos de uso mantidos.
已按邀请获得开发者角色，返回应用创建流程|Developer role assigned through the invitation. Returning to app setup.|Função de desenvolvedor atribuída pelo convite. Retornando à criação.
认证状态已更新为审核中；可用底部工具模拟审核通过|Verification is in review. Use the demo toolbar to simulate approval.|Verificação em análise. Use a barra de demonstração para simular a aprovação.
请先关联组织|Connect an organization first|Vincule uma organização primeiro
演示：组织认证通过，可以继续创建应用|Demo: organization verified. You can continue.|Demonstração: organização verificada. Você pode continuar.
请填写开发者显示名称|Enter a developer display name|Digite um nome de exibição
公开文档入口|Documentation entry|Acesso à documentação
接入指南入口|Integration guide entry|Acesso ao guia de integração
开发者通知入口|Developer notifications entry|Acesso às notificações
本评审稿提供简体中文页面|Choose Chinese, English or Portuguese|Escolha chinês, inglês ou português
协议阅读浮层示意：正式开发者服务协议正文待提供|Agreement preview. The final developer terms are pending.|Prévia do acordo. O texto final dos termos ainda será fornecido.
公开文档入口，无需登录即可浏览|Public documentation is available without signing in|A documentação pública pode ser acessada sem login
文档入口：公开文档无需登录|Public documentation does not require sign-in|A documentação pública não exige login
原型演示工具|Prototype controls|Controles do protótipo
切换原型页面|Switch prototype screen|Trocar tela do protótipo
返回|Back to|Voltar para
继续|Continue|Continuar
已选择|Selected|Selecionados
个场景|use cases|casos de uso
个使用场景|use cases|casos de uso
共|Total:|Total:
个应用|apps|aplicativos
演示|Demo|Demonstração
路径|Path|Caminho
说明|Notes|Notas
检查创建要求|Check requirements|Conferir requisitos
PHIZ开发者中心|PHIZ Developer Center|Central do desenvolvedor PhizChat
扫码前往 Google Play 下载 PhizChat|Scan to download PhizChat on Google Play|Escaneie para baixar o PhizChat no Google Play
扫码前往 App Store 下载 PhizChat|Scan to download PhizChat on the App Store|Escaneie para baixar o PhizChat na App Store
注册交互 · 设计说明|Onboarding design notes|Notas do cadastro
基于现有注册与应用创建流程，统一使用 PhizChat 官网标识和品牌色。界面可切换中文、英文和葡萄牙语。|This prototype follows the existing onboarding and app creation flow with PhizChat branding. The interface supports Chinese, English and Portuguese.|Este protótipo segue o fluxo de cadastro e criação com a identidade visual PhizChat. A interface oferece chinês, inglês e português.
移除独立邮箱注册、密码与邮箱登录入口；统一 PhizChat 登录。|Use PhizChat sign-in as the primary identity, without a separate email registration or password login.|Use o login PhizChat como identidade principal, sem cadastro ou senha de e-mail separados.
无帐号先下载 App 注册，再返回网页登录；原型不编造 App 注册字段。|New users sign up in the PhizChat app and return to the web. App registration fields are outside this prototype.|Novos usuários se cadastram no aplicativo PhizChat e voltam à web. Os campos desse cadastro não fazem parte do protótipo.
开发者开通、组织建立、主体认证分别呈现，不因扫码自动授予组织权限。|Developer activation, organization creation and verification are separate. Scanning does not automatically grant organization permissions.|A ativação, a criação da organização e a verificação são separadas. Escanear não concede permissões automaticamente.
保留现有文档的“主体认证后方可创建应用”要求。|Keep the current requirement to verify an organization before app creation.|Mantenha a exigência atual de verificar a organização antes de criar aplicativos.
邮箱是可选绑定，不阻断注册与登录；登录码、验证码与帐号为演示。下载二维码指向真实应用商店。|Linking an email is optional. Sign-in codes, verification codes and accounts are simulated. Download QRs open the real app stores.|Vincular e-mail é opcional. Códigos e contas são simulados. Os QRs de download abrem as lojas reais.
已核实 open.phiz.chat 的动态扫码页及头像、昵称授权提示。原型中的二维码和登录按钮直接进入开发者开通页，不依赖外部登录或回调。两个商店下载链接可用。后续可另行确认邀请保留、邮箱唯一性及存量帐号迁移；协议正文待提供。|The QR design references open.phiz.chat. Demo sign-in continues directly to developer activation. Store links are available. Invitation handling, email uniqueness, account migration and final terms still need confirmation.|O QR segue a referência open.phiz.chat. O login de demonstração vai direto à ativação. Os links das lojas estão disponíveis. Convites, unicidade do e-mail, migração e termos finais ainda precisam ser confirmados.
可用底部切换器查看 20 个页面与异常状态。手机确认页为 App 内交互示意。|Use the bottom selector to preview 20 screens and error states. The phone screen illustrates in-app confirmation.|Use o seletor inferior para ver 20 telas e estados de erro. A tela do celular ilustra a confirmação no aplicativo.
V0.7：参考用户提供的 Meta 流程顺序；场景选项及组织分支为 PhizChat 交互建议，所有创建、邀请及认证状态均为本地演示。|V0.7: The sequence follows the supplied Meta reference. Use cases and organization branches are proposed PhizChat interactions; creation, invitations and verification are local demos.|V0.7: A sequência segue a referência Meta fornecida. Os casos e fluxos são propostas para o PhizChat; criação, convites e verificação são demonstrações locais.
`;
const uiTranslations=new Map();
for(const line of translationRows.trim().split('\n')){const [zh,en,pt]=line.split('|');if(zh&&en&&pt)uiTranslations.set(zh,[en,pt]);}
const translationKeys=[...uiTranslations.keys()].sort((a,b)=>b.length-a.length);
function uiText(input){
  if(platformLocale==='zh'||!input)return input;
  const index=platformLocale==='en'?0:1;
  const direct=uiTranslations.get(input);if(direct)return direct[index];
  let output=input;
  for(const key of translationKeys){if(output.includes(key))output=output.split(key).join(uiTranslations.get(key)[index]);}
  return output.replace(/，/g,', ').replace(/。/g,'. ').replace(/：/g,': ').replace(/；/g,'; ').trimEnd();
}
function localeControl(){const holder=document.createElement('span');holder.className='locale-control';holder.dataset.i18nControl='true';const select=document.createElement('select');select.className='locale-select';select.dataset.localeSelect='true';select.setAttribute('aria-label',uiText('界面语言'));for(const [code,label]of localeOptions){const option=document.createElement('option');option.value=code;option.textContent=label;option.selected=code===platformLocale;select.appendChild(option);}select.addEventListener('change',()=>setPlatformLocale(select.value));holder.appendChild(select);return holder;}
function businessEntry(){const link=document.createElement('a');link.className='business-platform-entry';link.href='https://open.phiz.chat/';link.target='_blank';link.rel='noopener noreferrer';link.textContent='商业平台 ↗';return link;}
function injectPlatformControls(){const authHeader=document.querySelector('.top-links');if(authHeader){const oldLanguage=authHeader.querySelector('.lang');if(oldLanguage)oldLanguage.remove();authHeader.prepend(businessEntry());authHeader.appendChild(localeControl());}
  const consoleHeader=document.querySelector('.console-user');if(consoleHeader){for(const button of consoleHeader.querySelectorAll(':scope > button'))button.dataset.uiAction=button.textContent.includes('文档')?'docs':'account';consoleHeader.prepend(localeControl());consoleHeader.prepend(businessEntry());}}
function applyPlatformLocale(){
  document.documentElement.lang=platformLocale==='zh'?'zh-CN':platformLocale==='pt'?'pt-BR':'en';
  document.title=uiText('PhizChat 注册交互原型');
  const root=document.getElementById('app');if(!root)return;
  injectPlatformControls();
  const protectedNodes=new WeakSet();
  const protectDirectText=element=>{if(element)for(const node of element.childNodes)if(node.nodeType===3&&!['示例应用','示例组织','尚未关联','尚未填写','未填写'].includes(node.nodeValue.trim()))protectedNodes.add(node);};
  for(const element of root.querySelectorAll('.account .name,.org-choice h3,.app-tile h3,.mini-card h3,.draft-strip>div,.console-user>span:not(.locale-control)'))protectDirectText(element);
  if(view==='appDetail')protectDirectText(root.querySelector('.console-title-row h1'));
  for(const row of root.querySelectorAll('.review-line'))if(['应用名称','应用简介','所属组织'].includes(row.querySelector('dt')?.textContent.trim()))protectDirectText(row.querySelector('dd'));
  if(platformLocale!=='zh'){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
    while((node=walker.nextNode())){if(protectedNodes.has(node)||node.parentElement?.closest('script,style,[data-i18n-control]'))continue;const raw=node.nodeValue;const text=raw.trim();if(text)node.nodeValue=raw.replace(text,uiText(text));}
    for(const element of root.querySelectorAll('[placeholder],[aria-label],[title]')){if(element.closest('[data-i18n-control]'))continue;for(const attr of ['placeholder','aria-label','title'])if(element.hasAttribute(attr))element.setAttribute(attr,uiText(element.getAttribute(attr)));}
  }
}
const renderBeforeLocalization=render;
render=function(){renderBeforeLocalization();applyPlatformLocale();};
function setPlatformLocale(code){if(!localeOptions.some(([id])=>id===code))return;const controls=[...document.querySelectorAll('#app input,#app textarea,#app select')].filter(e=>!e.dataset.localeSelect&&!e.closest('.prototype-bar'));const saved=controls.map(e=>({id:e.id,value:e.value,checked:e.checked}));platformLocale=code;try{localStorage.setItem('phiz-devcenter-locale',code);}catch{}render();const restored=[...document.querySelectorAll('#app input,#app textarea,#app select')].filter(e=>!e.dataset.localeSelect&&!e.closest('.prototype-bar'));for(let i=0;i<saved.length;i++){const e=saved[i].id?document.getElementById(saved[i].id):restored[i];if(e){e.value=saved[i].value;if('checked'in e)e.checked=saved[i].checked;}}const consent=document.getElementById('consent'),activateButton=document.getElementById('activateBtn');if(consent&&activateButton)activateButton.disabled=!consent.checked;}
const toastBeforeLocalization=toast;
toast=function(message){toastBeforeLocalization(uiText(message));};
render();
