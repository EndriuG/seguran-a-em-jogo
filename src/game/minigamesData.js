// =========================================================================
// BANCO DE DADOS DOS MINIGAMES (Com Temas e Dificuldades)
// =========================================================================

export const bancoQuiz = [
  // ACADEMICO
  { 
    dificuldade: 'facil', 
    categoria: 'academico',
    pergunta: 'Qual é o grande risco de usar a mesma senha em vários serviços?', 
    opcoes: [
      'A senha fica registrada na memória do computador.', 
      'Seu navegador de internet fica lento.', 
      'Se a senha vazar em um lugar, atacantes podem acessar todas as outras contas onde ela é usada.', 
      'O banco bloqueia a sua conta corrente automaticamente.'
    ], 
    respostaCorreta: 2, 
    explicacao: 'Quando você repete senhas, se um site menos seguro for invadido e sua senha vazar, os golpistas vão testar essa mesma senha no seu e-mail, redes sociais e bancos para tentar invadir tudo de uma vez.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'academico',
    pergunta: 'Como proteger seus arquivos mais importantes sem depender da sua própria memória?', 
    opcoes: [
      'Imprimir todas as fotos tiradas.', 
      'Programar backups automáticos utilizando opções nativas do sistema ou serviços de nuvem.', 
      'Mandar as fotos para si mesmo pelo WhatsApp.', 
      'Não apagar os arquivos da Lixeira.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'O backup automático salva cópias dos seus arquivos na internet (nuvem) sem que você precise lembrar de fazer isso manualmente, garantindo que suas fotos e contatos estejam salvos se o aparelho quebrar.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'academico',
    pergunta: 'O que costuma indicar que uma notícia possivelmente é um boato?', 
    opcoes: [
      'Ser comentada por um âncora de telejornal.', 
      'Títulos chamativos e alarmistas que omitem o autor ou citam fontes desconhecidas.', 
      'A notícia não ter botão de curtir.', 
      'O fato de ter data e local bem definidos.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Os boatos (fake news) tentam chamar a atenção apelando para o lado emocional (medo, raiva ou curiosidade) e quase nunca mostram fontes reais, datas claras ou autoridades que comprovem a história.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'academico',
    pergunta: 'O que é fundamental exigir ao usar a comunicação por proximidade, como o NFC, em seu celular?', 
    opcoes: [
      'Estar em um local fechado.', 
      'Exigir autenticação (como biometria) para autorizar pagamentos por aproximação.', 
      'Apenas limpar a tela antes de encostar.', 
      'Estar com o carregador conectado.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Configurar o celular para exigir biometria (digital ou rosto) antes de pagar por aproximação impede que golpistas encostem uma maquininha de cartão no seu bolso e roubem seu dinheiro sem você perceber.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'academico',
    pergunta: 'Por que você deve ter muito cuidado ao preencher cadastros e formulários na internet?', 
    opcoes: [
      'Porque os formulários eletrônicos gastam o limite de dados do 4G.', 
      'Porque muitas vezes as páginas coletam dados excessivos para traçar seu perfil de consumo ou vendê-los para terceiros.', 
      'Porque preencher dados altera o horário automático do celular.', 
      'Porque o navegador apaga as senhas se você preencher muitos textos.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Muitos sites usam cadastros bobos ou promoções como desculpa para coletar seus hábitos. Se essas páginas forem invadidas ou se agirem de má-fé, suas informações privadas podem parar nas mãos de golpistas.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'academico',
    pergunta: 'Por que devemos ser seletivos e avaliar a identidade da pessoa antes de aceitá-la em redes sociais e conversar?', 
    opcoes: [
      'Para não ultrapassar o limite de amigos na plataforma com pessoas que não conhece', 
      'Porque quanto maior a rede, maior a exposição dos seus dados e postagens para pessoas mal-intencionadas.', 
      'Para gastar menos internet visualizando fotos de pessoas que não conhece no feed.', 
      'Porque contas com muitos amigos perdem a credibilidade.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Aceitar qualquer perfil desconhecido dá a estranhos o acesso direto às suas fotos, locais que você frequenta, nomes de familiares e sua rotina. Golpistas usam exatamente esses detalhes para criar golpes convincentes contra você.' 
  },

  // INTERNET
  { 
    dificuldade: 'facil', 
    categoria: 'internet',
    pergunta: 'Qual é a postura das instituições financeiras legítimas na internet?', 
    opcoes: [
      'Elas mandam links por SMS solicitando atualização urgente do Token.', 
      'Elas não contatam pessoas pedindo senhas, códigos de verificação ou dados do cartão.', 
      'Elas pedem a senha do cliente para realizar estornos via telefone, whatsapp ou email.', 
      'Elas bloqueiam sua conta se você não clicar nos links que enviam.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Bancos e cartões possuem sistemas seguros e dão instruções claras de que nunca vão ligar ou mandar mensagens pedindo suas senhas ou códigos. Se alguém pedir isso, é golpe com certeza.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'internet',
    pergunta: 'Por que você deve pesquisar a reputação do site ou plataforma antes de realizar uma compra?', 
    opcoes: [
      'Para descobrir quem é o dono do site.', 
      'Porque golpistas criam páginas fraudulentas que vendem e não entregam, além de usarem seus dados em outras fraudes.', 
      'Para verificar as cores do logotipo está igual as das fotos oficiais.', 
      'Porque plataformas novas não podem vender.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Na internet, criar um site bonito que finge ser uma loja de verdade é muito fácil. Pesquisar a reputação em canais oficiais evita que você pague por um produto que nunca vai chegar.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    pergunta: 'Por que é perigoso compartilhar a senha da sua rede Wi-Fi doméstica com terceiros não confiáveis?', 
    opcoes: [
      'A conta de energia da sua casa aumenta.', 
      'O roteador pode ficar lento por causa do excesso de conexões móveis.', 
      'Dispositivos infectados de terceiros podem capturar dados e propagar malware direto na sua rede.', 
      'A operadora de internet bloqueia seu sinal por excesso de conexões.'
    ], 
    respostaCorreta: 2, 
    explicacao: 'Quando alguém entra na sua rede Wi-Fi, o dispositivo dessa pessoa se conecta diretamente aos seus aparelhos de casa. Se o celular dela tiver um vírus, esse vírus pode tentar invadir a sua TV ou o seu computador.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    pergunta: 'Qual é a função de ativar um bloqueio com senha forte (PIN) diretamente no chip SIM do celular?', 
    opcoes: [
      'Melhorar o plano e conexão de dados com a operadora.', 
      'Impedir que o criminosos ative o chip em outro aparelho e receba seus códigos SMS de recuperação de senha.', 
      'Limitar as ligações internacionais e o envio de SMS para números cadastrados.', 
      'Deixar as conversas mais rápidas e com melhor qualidade.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Se o criminoso colocar o seu chip em outro celular, ele pode descobrir seu número e pedir a recuperação de senhas das suas redes sociais ou bancos por SMS. A senha no chip bloqueia essa tentativa na hora.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    pergunta: 'O que os golpistas pretendem ao utilizar a técnica da Engenharia Social?', 
    opcoes: [
      'Aumentar o conhecimento das pessoas sobre segurança de sistemas.', 
      'Criar redes wi-fi gratuitas para roubar senhas.', 
      'Enganar pessoas explorando sentimentos e emoções para levá-las a agir por impulso e fornecer dados.', 
      'Melhorar o relacionamento entre bancos e clientes, oferecendo promoções imperdíveis.'
    ], 
    respostaCorreta: 2, 
    explicacao: 'A Engenharia Social é um truque psicológico. O golpista finge ser uma autoridade ou alguém conhecido e te assusta ou te deixa ansioso para que você entregue senhas ou dinheiro sem parar para raciocinar.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    pergunta: 'O que a maioria dos celulares modernos faz ao escanear um código QR que ajuda a evitar fraudes de Phishing?', 
    opcoes: [
      'Bloqueia o acesso à internet por motivos de segurança do usuário.', 
      'Mostra o endereço da página (URL) na tela antes de você confirmar o acesso ao site.', 
      'Salva os dados bancários do local automaticamente.', 
      'Realizar o pagamento do boleto sem pedir a senha da conta.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Como golpistas podem colar adesivos com códigos falsos por cima de placas legítimas, olhar o link que aparece na tela do celular antes de clicar te ajuda a ver se o destino é o site oficial ou uma página falsa.' 
  },

  // TRABALHO
  { 
    dificuldade: 'facil', 
    categoria: 'trabalho',
    pergunta: 'Por que é fundamental respeitar as regras da empresa sobre o uso do computador corporativo e tomar cuidado redobrado com links e senhas?', 
    opcoes: [
      'Para evitar que as teclas do notebook se desgastam rápido.', 
      'Um PC infectado pode servir de porta de entrada para ataques contra toda a rede da empresa', 
      'Para economizar a energia elétrica do escritório.', 
      'Para que a internet da empresa não fique lenta.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Os computadores de trabalho estão conectados a sistemas internos valiosos com dados de clientes e finanças. Um único clique errado seu em um e-mail ou site falso pode dar aos hackers o controle da rede da empresa inteira.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'trabalho',
    pergunta: 'Por que é imprescindível manter a sua ferramenta de antivírus (antimalware) constantemente atualizada?', 
    opcoes: [
      'Para não perder a garantia da placa-mãe e outros dispositivos.', 
      'Para corrijir problemas fisicos no hardware, como mouse e teclado.', 
      'Para não perder as atualizações que combatem novos malwares que surgem todos os dias.', 
      'Para mudar o visual do programa e ter novas opções de customização.'
    ], 
    respostaCorreta: 2, 
    explicacao: 'Novos vírus e ameaças digitais surgem na internet diariamente. Se o antivírus não for atualizado o tempo todo, ele não vai reconhecer nem conseguir parar os vírus mais novos que tentarem infectar sua máquina.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    pergunta: 'Como um código malicioso do tipo Ransomware atua após infectar o dispositivo?', 
    opcoes: [
      'Ele exibe pop-ups coloridos na tela com anúncios.', 
      'Torna inacessíveis os dados do dispositivo, geralmente usando criptografia, e exige pagamento de resgate.', 
      'Desliga e liga o computador várias vezes ou tira o acesso à internet.', 
      'Apaga todos os arquivos pessoais do computador.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'O ransomware funciona como um "sequestrador" digital. Ele embaralha e tranca todos os seus arquivos pessoais com uma chave secreta e os criminosos exigem dinheiro para liberar o acesso.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    pergunta: 'Como você deve agir ao receber mensagens eletrônicas (SMS ou EMAIL) com links de promoções muito imperdíveis?', 
    opcoes: [
      'Clicar no link imediatamente para não perder a oferta.', 
      'Encaminhar para os colegas de trabalho aproveitarem a oportunidade também.', 
      'Não clicar, analisar o contexto e questionar a oferta, pois pode ser uma "isca" de Phishing para pegar seus dados.', 
      'Responder a mensagem perguntando se o desconto é de verdade.'
    ], 
    respostaCorreta: 2, 
    explicacao: 'Golpistas usam promoções falsas e fingem ser de marcas famosas para que você clique no link por impulso. Ao clicar, você pode ir para um site idêntico ao original feito só para roubar suas senhas e dados.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'trabalho',
    pergunta: 'O que você deve fazer imediatamente após a confirmação de que um site onde você tem cadastro sofreu um vazamento de dados?', 
    opcoes: [
      'Mandar e-mails revoltados para o serviço de atendimento ao consumidor do site.', 
      'Trocar a senha vazada no site e em todos os outros serviços em que ela for usada, ativando mecanismos em duas etapas.', 
      'Excluir a conta do site que teve seus dados vazados', 
      'Apagar todos os históricos do seu navegador do computador e celular.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Mudar a senha impede que os criminosos que tiveram acesso ao vazamento entrem no seu perfil. Ativar a verificação em duas etapas garante que, mesmo que eles tenham sua senha, não consigam logar sem o código extra.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'trabalho',
    pergunta: 'Qual a atitude mais indicada ao perceber uma compra indevida na fatura do seu cartão de crédito?', 
    opcoes: [
      'Cancelar a conta de e-mail cadastrada na compra.', 
      'Ignorar a cobrança e pagar a fatura normalmente.', 
      'Solicitar o bloqueio do cartão e contestar a compra nos canais oficiais do banco.', 
      'Cobrar o banco nas redes sociais e esperar a resolução do problema.'
    ], 
    respostaCorreta: 2, 
    explicacao: 'Contestar a compra avisa o banco de que o cartão foi clonado. O bloqueio ou cancelamento imediato impede que os criminosos continue usando o seu limite para fazer novas fraudes e compras em seu nome.' 
  },

  // =========================================================================
  // VARIAÇÃO: Radar de Links e E-mails
  // =========================================================================
  { 
    dificuldade: 'medio', 
    categoria: 'academico',
    pergunta: 'Você precisa acessar o portal do aluno da sua universidade (UFGD) para ver suas notas. Qual é o link oficial e seguro?', 
    opcoes: [
      'portal.ufgd.edu.br', 
      'portal-ufgd.com.br', 
      'ufgd-notas.net', 
      'portal.ufgb.edu.br'
    ], 
    respostaCorreta: 0, 
    explicacao: 'Instituições educacionais brasileiras utilizam o domínio ".edu.br". Golpistas criam domínios parecidos, com hífens ou erros de digitação sutis (como ufgb em vez de ufgd), para roubar credenciais.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    pergunta: 'Você vai comprar um celular novo no site AMAZONAS. Qual dessas opções de link é a única legítima e segura para prosseguir com a compra?', 
    opcoes: [
      'www.amazomas.com.br',
      'www.amazonas-promocoes.com.br', 
      'www.amazonas.com.ru', 
      'www.amazonas.com.br'
    ], 
    respostaCorreta: 3, 
    explicacao: 'Golpistas utilizam a técnica de Typosquatting (erros de digitação, como "amazomas") ou domínios estrangeiros (.ru) e não oficiais para criar páginas falsas idênticas às lojas originais.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    pergunta: 'O setor de TI da sua empresa (Corporação X) enviou um e-mail urgente pedindo para redefinir sua senha. Qual remetente indica uma TENTATIVA DE PHISHING (É UM EMAIL FALSO)?', 
    opcoes: [
      'suporte@corporacaox.com.br', 
      'admin@corporacaox.com.br', 
      'suporte-seguranca@corporacaox-it.com', 
      'ti@corporacaox.com.br'
    ], 
    respostaCorreta: 2, 
    explicacao: 'Cibercriminosos registram domínios com nomes muito parecidos com os da sua empresa (adicionando "-it" ou "seguranca") para enviar e-mails falsos que parecem legítimos aos funcionários.' 
  },

  // =========================================================================
  // VARIAÇÃO: O Mestre das Senhas
  // =========================================================================
  { 
    dificuldade: 'facil', 
    categoria: 'academico',
    pergunta: 'Você precisa criar uma senha para o sistema da biblioteca. Avaliando as opções abaixo, qual é a mais forte e segura?', 
    opcoes: [
      'biblioteca123', 
      'senha987', 
      'Estudar2026!', 
      'joaopedro1999'
    ], 
    respostaCorreta: 2, 
    explicacao: 'Uma senha forte combina letras maiúsculas e minúsculas, números e caracteres especiais (!, @, #). Senhas óbvias com sequências ou informações pessoais são extremamente fáceis de adivinhar.' 
  },
   { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    pergunta: 'Identifique qual das senhas abaixo segue todos os criterios de senha forte (MAISCULA, 8 Caracteres, Número, Caracter Especial)', 
    opcoes: [
      'G4m3s!', 
      'Email5127', 
      'joao&9523', 
      'M4rt4@7839'
    ], 
    respostaCorreta: 3, 
    explicacao: 'Misturar palavras com símbolos, números e letras maiúsculas/minúsculas cria uma senha complexa que protege suas redes sociais de ataques de força bruta, onde hackers testam milhares de senhas por segundo.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    pergunta: 'Sua conta de rede social foi invadida e você precisa criar uma nova senha. Qual opção abaixo segue os princípios de uma senha complexa?', 
    opcoes: [
      'Gato@Preto2024#', 
      'instagram2024', 
      '12345678', 
      'amomeucachorro'
    ], 
    respostaCorreta: 0, 
    explicacao: 'Misturar palavras não óbvias com símbolos, números e letras maiúsculas/minúsculas cria uma senha complexa que protege suas redes sociais de ataques de força bruta, onde hackers testam milhares de senhas por segundo.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    pergunta: 'O precisa alterar a senha de email da empresa, é preciso que você identifique a senha MAIS FRACA da lista abaixo para alterar. Qual é ela?', 
    opcoes: [
      'Tr@balh0_S3guro', 
      'Empresa321', 
      'Fin4nceiro_26', 
      'S3nh4#F0rt3!'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Senhas que contêm o nome da empresa ou sistema seguido de sequências numéricas são altamente previsíveis e são as primeiras opções que cibercriminosos tentam usar para invadir sistemas corporativos.' 
  }
];

export const bancoMemoria = [
  // ACADEMICO
  { dificuldade: 'facil', categoria: 'academico', ameaca: 'Reutilizar senhas', solucao: 'Gerenciador de senhas' },
  { dificuldade: 'facil', categoria: 'academico', ameaca: 'Esquecer de salvar arquivos', solucao: 'Ativar backup automático' },
  { dificuldade: 'medio', categoria: 'academico', ameaca: 'Notícia urgente e sem fonte', solucao: 'Consultar agências de checagem' },
  { dificuldade: 'medio', categoria: 'academico', ameaca: 'Risco de pareamento falso', solucao: 'Desativar Bluetooth' },
  { dificuldade: 'dificil', categoria: 'academico', ameaca: 'Perfil falso fingindo ser loja', solucao: 'Denunciar e bloquear conta' },

  // INTERNET
  { dificuldade: 'facil', categoria: 'internet', ameaca: 'E-mail suspeito do banco', solucao: 'Abrir app oficial do banco' },
  { dificuldade: 'facil', categoria: 'internet', ameaca: 'Comprar em loja desconhecida', solucao: 'Pesquisar a reputação do site' },
  { dificuldade: 'medio', categoria: 'internet', ameaca: 'Pessoas desconhecidas no Wi-Fi', solucao: 'Trocar a senha da rede' },
  { dificuldade: 'medio', categoria: 'internet', ameaca: 'Aparelho celular furtado', solucao: 'Bloquear chip e avisar o banco' },
  { dificuldade: 'dificil', categoria: 'internet', ameaca: 'Pedido de PIX urgente', solucao: 'Ligar para a pessoa primeiro' },
  { dificuldade: 'dificil', categoria: 'internet', ameaca: 'Escanear um código QR', solucao: 'Conferir o link antes de abrir' },

  // TRABALHO
  { dificuldade: 'facil', categoria: 'trabalho', ameaca: 'PC do trabalho', solucao: 'Apenas uso profissional' },
  { dificuldade: 'facil', categoria: 'trabalho', ameaca: 'Atualização Oficial do Sistema', solucao: 'Instalar assim que possível' },
  { dificuldade: 'medio', categoria: 'trabalho', ameaca: 'Link promocional incrível', solucao: 'Conferir site e não clicar na dúvida' },
  { dificuldade: 'medio', categoria: 'trabalho', ameaca: 'E-mail com anexo duvidoso', solucao: 'Checar detalhes e usar antivírus' },
  { dificuldade: 'dificil', categoria: 'trabalho', ameaca: 'Senha vazada na internet', solucao: 'Trocar imediatamente a senha' },
  { dificuldade: 'dificil', categoria: 'trabalho', ameaca: 'Fez PIX e era fraude', solucao: 'Contestar no banco (MED)' }
];

export const bancoVerdadeiroFalso = [
  // ACADEMICO
  { 
    dificuldade: 'facil', 
    categoria: 'academico',
    afirmacao: 'A verificação em duas etapas adiciona uma segunda camada de proteção no acesso às suas contas.', 
    respostaCorreta: true, 
    explicacao: 'Ela exige uma segunda informação (como um código enviado por SMS ou app) além da senha comum.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'academico',
    afirmacao: 'Se o serviço não oferecer verificação em duas etapas, você deve usar senhas simples para facilitar o suporte.', 
    respostaCorreta: false, 
    explicacao: 'Senhas devem ser sempre complexas e exclusivas para cada serviço, independentemente de haver verificação em duas etapas.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'academico',
    afirmacao: 'Backups automáticos estão menos propensos a erros humanos e esquecimentos.', 
    respostaCorreta: true, 
    explicacao: 'Uma vez configurados, eles salvam cópias dos seus arquivos regularmente sem depender de uma ação manual.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'academico',
    afirmacao: 'O backup automático não é necessário se você tiver um celular moderno com muito espaço.', 
    respostaCorreta: false, 
    explicacao: 'O espaço local não protege seus arquivos de falhas físicas, quebras, roubos ou sequestros de dados por malware.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'academico',
    afirmacao: 'Compartilhar imagens com a data alterada e usadas fora de contexto é uma tática para gerar desinformação.', 
    respostaCorreta: true, 
    explicacao: 'Alterar a data ou o contexto de fotos reais é uma das formas mais comuns de manipular a opinião pública.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'academico',
    afirmacao: 'Áudios com a voz de pessoas não podem ser gerados por ferramentas de edição, sendo sempre autênticos.', 
    respostaCorreta: false, 
    explicacao: 'Ferramentas de Inteligência Artificial modernas conseguem clonar vozes de pessoas com extrema fidelidade.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'academico',
    afirmacao: 'Redes Wi-Fi públicas representam riscos, pois podem redirecionar suas conexões para sites maliciosos.', 
    respostaCorreta: true, 
    explicacao: 'Redes públicas desprotegidas podem ser monitoradas por criminosos para desviar o tráfego ou capturar dados.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'academico',
    afirmacao: 'A comunicação por proximidade do aparelho móvel deve ficar ligada permanentemente sem causar riscos.', 
    respostaCorreta: false, 
    explicacao: 'Deixar conexões como Bluetooth ou NFC ligadas sem uso expõe o aparelho a tentativas de pareamento fraudulentas.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'academico',
    afirmacao: 'Lojas e aplicativos famosos coletam seus dados pessoais mas não usam com intuito de traçar seu perfil de consumo.', 
    respostaCorreta: false, 
    explicacao: 'A coleta de dados por grandes plataformas visa justamente traçar perfis detalhados de consumo para publicidade direcionada.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'academico',
    afirmacao: 'As informações compartilhadas em contas não-privadas se propagam rapidamente e podem ser copiadas por estranhos de forma permanente.', 
    respostaCorreta: true, 
    explicacao: 'Qualquer publicação pública pode ser salva, replicada e indexada por mecanismos de busca ou pessoas mal-intencionadas.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'academico',
    afirmacao: 'Configurar verificações e alertas de tentativas de login nas redes sociais é perda de tempo, pois nunca há invasões ali.', 
    respostaCorreta: false, 
    explicacao: 'As redes sociais são alvos constantes de ataques. Os alertas de login avisam imediatamente se sua senha for descoberta.' 
  },

  // INTERNET
  { 
    dificuldade: 'facil', 
    categoria: 'internet',
    afirmacao: 'Usar um gerenciador de senhas é uma forma segura de guardar senhas bancárias, em vez de anotá-las no bloco de notas do celular.', 
    respostaCorreta: true, 
    explicacao: 'Gerenciadores utilizam criptografia forte, enquanto blocos de notas ficam descriptografados e vulneráveis.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'internet',
    afirmacao: 'Reduzir os limites de transferências e do PIX não ajuda em nada a diminuir os prejuízos em casos de fraude.', 
    respostaCorreta: false, 
    explicacao: 'Limitar os valores diários do Pix impede que criminosos limpem todo o seu saldo caso acessem sua conta bancária.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'internet',
    afirmacao: 'É seguro salvar a página oficial de uma loja nos "Favoritos" para garantir acessos futuros livres de sites falsos.', 
    respostaCorreta: true, 
    explicacao: 'Usar marcadores ou favoritos evita que você pesquise a loja nos buscadores e caia em links patrocinados fraudulentos.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'internet',
    afirmacao: 'O uso de aplicativos não oficiais de grandes lojas garante preços menores sem risco aos dados do cartão.', 
    respostaCorreta: false, 
    explicacao: 'Aplicativos não oficiais são criados por criminosos especificamente para roubar credenciais e dados de cartões de crédito.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    afirmacao: 'Alterar a senha de administração dos equipamentos (como modems e roteadores) dificulta a invasão e alteração de configurações por atacantes.', 
    respostaCorreta: true, 
    explicacao: 'A senha de fábrica dos roteadores é pública; alterá-la impede que invasores controlem a sua conexão.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    afirmacao: 'Manter a rede Wi-Fi aberta e sem senha facilita muito a conexão e não traz nenhum risco de vazamento aos seus dispositivos conectados.', 
    respostaCorreta: false, 
    explicacao: 'Wi-Fi aberto permite que qualquer pessoa intercepte dados enviados de seu celular e invada computadores na rede.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    afirmacao: 'O código IMEI do aparelho é necessário para que a operadora bloqueie o dispositivo na rede de telefonia móvel após um furto.', 
    respostaCorreta: true, 
    explicacao: 'O IMEI serve para que a operadora bloqueie o uso do aparelho celular no país inteiro, impedindo novas ativações.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    afirmacao: 'Fixar (travar) um aplicativo específico na tela ao usá-lo em vias públicas não oferece nenhuma proteção se o celular for puxado da sua mão.', 
    respostaCorreta: false, 
    explicacao: 'Travar o aplicativo impede que a pessoa que roubou o celular acesse a tela inicial ou abra outros apps sem a senha.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    afirmacao: 'Golpistas podem usar inteligência artificial para criar áudios realistas que imitam a voz de pessoas conhecidas e pedir dinheiro.', 
    respostaCorreta: true, 
    explicacao: 'Com as tecnologias de deepfake de voz por IA, criminosos conseguem clonar falas com alta similaridade sonora.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    afirmacao: 'Se a foto de perfil de um contato é de um familiar, é uma prova concreta que não é golpe.', 
    respostaCorreta: false, 
    explicacao: 'Imagens do WhatsApp podem ser facilmente baixadas de redes sociais e usadas em perfis falsos que simulam novos números.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    afirmacao: 'Golpes de Phishing ocorrem quando criminosos enviam mensagens "isca" para enganar usuários e obter dados pessoais e financeiros.', 
    respostaCorreta: true, 
    explicacao: 'Phishing é a tentativa de roubar senhas e dados confidenciais por meio de mensagens e links enganosos.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    afirmacao: 'Pagar cobranças enviadas por links de desconhecidos no WhatsApp é seguro.', 
    respostaCorreta: false, 
    explicacao: 'Links recebidos por desconhecidos podem levar a boletos falsos ou páginas para roubar os dados bancários.' 
  },

  // TRABALHO
  { 
    dificuldade: 'facil', 
    categoria: 'trabalho',
    afirmacao: 'Acessar os sistemas da corporação através de uma VPN garante que as informações trafeguem pela rede com criptografia, dificultando interceptações.', 
    respostaCorreta: true, 
    explicacao: 'A VPN (Virtual Private Network) cria um túnel seguro e criptografado para a comunicação entre sua máquina e o servidor remoto.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'trabalho',
    afirmacao: 'É seguro usar senhas fracas no e-mail do trabalho, pois a infraestrutura da empresa já bloqueia todas as invasões automaticamente.', 
    respostaCorreta: false, 
    explicacao: 'Nenhuma infraestrutura de rede é 100% segura contra ataques de força bruta ou vazamentos causados por senhas fracas.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'trabalho',
    afirmacao: 'O firewall pessoal atua bloqueando conexões não autorizadas de entrada, protegendo o computador contra ataques vindos pela rede.', 
    respostaCorreta: true, 
    explicacao: 'Ele fiscaliza o tráfego da rede para bloquear solicitações de conexões externas suspeitas que tentam invadir seu computador.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'trabalho',
    afirmacao: 'Usar sistemas operacionais e aplicativos não originais (piratas) é isento de risco se o computador não estiver conectado no Wi-Fi.', 
    respostaCorreta: false, 
    explicacao: 'Softwares piratas costumam conter vírus pré-instalados em seus instaladores, agindo de forma oculta localmente.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    afirmacao: 'Códigos maliciosos exploram vulnerabilidades em sistemas desatualizados para infectar dispositivos e se propagar.', 
    respostaCorreta: true, 
    explicacao: 'Fabricantes de software lançam atualizações justamente para corrigir brechas que vírus e hackers usam para invadir.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    afirmacao: 'Mensagens com arquivos anexos vindas de pessoas conhecidas nunca carregam malware.', 
    respostaCorreta: false, 
    explicacao: 'Se o dispositivo de seu conhecido foi infectado por vírus, ele pode compartilhar arquivos infectados sem saber.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    afirmacao: 'Limitar as permissões de acesso de aplicativos no celular ajuda a evitar coletas abusivas de dados como câmera e localização.', 
    respostaCorreta: true, 
    explicacao: 'Limitar acessos previne que aplicativos de terceiros usem seus sensores e dados de forma abusiva em segundo plano.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    afirmacao: 'Golpistas são incapazes de criar sites falsos muito parecidos com originais de grandes empresas para roubar dados nas redes sociais.', 
    respostaCorreta: false, 
    explicacao: 'Criar cópias idênticas e enganosas de grandes sites de comércio ou bancos é uma das estratégias de Phishing mais comuns.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'trabalho',
    afirmacao: 'Mudar a senha não impede que os criminosos que tiveram acesso ao vazamento entrem no seu perfil.', 
    respostaCorreta: false, 
    explicacao: 'Alterar a senha bloqueia imediatamente o acesso de criminosos que tentem autenticar com a credencial antiga que vazou.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'trabalho',
    afirmacao: 'Registrar um Boletim de Ocorrência (BO) ajuda a se defender caso o golpista tente se passar por você e é exigido para contestar fraudes.', 
    respostaCorreta: true, 
    explicacao: 'O BO é uma proteção jurídica formal que comprova a ocorrência da fraude de identidade perante órgãos públicos e privados.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'trabalho',
    afirmacao: 'Se você trocar a senha do aplicativo do banco, os golpistas perdem o acesso ao dinheiro que roubaram de você.', 
    respostaCorreta: false, 
    explicacao: 'A senha do perfil não interfere em transações financeiras bancárias nem ajuda a reaver valores.' 
  }
];