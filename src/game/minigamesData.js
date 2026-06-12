// =========================================================================
// BANCO DE DADOS DOS MINIGAMES (Com Temas e Dificuldades)
// =========================================================================

export const bancoQuiz = [
  // ACADEMICO
  { 
    dificuldade: 'facil', 
    categoria: 'academico',
    tema: 'Autenticação',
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
    tema: 'Backup',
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
    tema: 'Boatos',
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
    tema: 'Celulares e Tablets',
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
    tema: 'Privacidade',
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
    tema: 'Redes Sociais',
    pergunta: 'Por que devemos ser seletivos e avaliar a identidade da pessoa antes de aceitá-la em redes sociais?', 
    opcoes: [
      'Para não ultrapassar o limite de amigos na plataforma.', 
      'Porque quanto maior a rede, maior a exposição dos seus dados e postagens para pessoas mal-intencionadas.', 
      'Para gastar menos internet visualizando fotos.', 
      'Porque contas com muitos amigos recebem menos likes.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Aceitar qualquer perfil desconhecido dá a estranhos o acesso direto às suas fotos, locais que você frequenta, nomes de familiares e sua rotina. Golpistas usam exatamente esses detalhes para criar golpes convincentes contra você.' 
  },

  // INTERNET
  { 
    dificuldade: 'facil', 
    categoria: 'internet',
    tema: 'Banco via Internet',
    pergunta: 'Qual é a postura das instituições financeiras legítimas na internet?', 
    opcoes: [
      'Elas mandam links por SMS solicitando atualização urgente do Token.', 
      'Elas não contatam pessoas pedindo senhas, códigos de verificação ou dados do cartão.', 
      'Elas pedem a senha do cliente para realizar estornos via telefone.', 
      'Elas bloqueiam sua conta se você não clicar no banner do site.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Bancos e cartões possuem sistemas seguros e dão instruções claras de que nunca vão ligar ou mandar mensagens pedindo suas senhas ou códigos. Se alguém pedir isso, é golpe com certeza.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'internet',
    tema: 'Comércio via Internet',
    pergunta: 'Por que você deve pesquisar a reputação do site ou plataforma antes de realizar uma compra?', 
    opcoes: [
      'Para descobrir quem é o dono do site.', 
      'Porque golpistas criam páginas fraudulentas que vendem e não entregam, além de usarem seus dados em outras fraudes.', 
      'Para verificar as cores do logotipo.', 
      'Porque plataformas novas não podem vender.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Na internet, criar um site bonito que finge ser uma loja de verdade é muito fácil. Pesquisar a reputação em canais oficiais evita que você pague por um produto que nunca vai chegar.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    tema: 'Redes',
    pergunta: 'Por que é perigoso compartilhar a senha da sua rede Wi-Fi doméstica com terceiros não confiáveis?', 
    opcoes: [
      'A conta de energia da sua casa aumenta.', 
      'O roteador pode queimar pelo excesso de conexões móveis.', 
      'Dispositivos infectados de terceiros podem capturar dados e propagar malware direto na sua rede.', 
      'A operadora de internet bloqueia seu sinal.'
    ], 
    respostaCorreta: 2, 
    explicacao: 'Quando alguém entra na sua rede Wi-Fi, o dispositivo dessa pessoa se conecta diretamente aos seus aparelhos de casa. Se o celular dela tiver um vírus, esse vírus pode tentar invadir a sua TV ou o seu computador.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    tema: 'Furto de Celular',
    pergunta: 'Qual é a função de ativar um bloqueio com senha forte (PIN) diretamente no chip SIM do celular?', 
    opcoes: [
      'Melhorar o plano de dados da operadora.', 
      'Impedir que o ladrão ative o chip em outro aparelho e receba seus códigos SMS de recuperação de senha.', 
      'Limitar as ligações internacionais.', 
      'Deixar as conversas mais rápidas.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Se o ladrão colocar o seu chip em outro celular, ele pode descobrir seu número e pedir a recuperação de senhas das suas redes sociais ou bancos por SMS. A senha no chip bloqueia essa tentativa na hora.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    tema: 'Golpes: Não se Deixe Enganar',
    pergunta: 'O que os golpistas pretendem ao utilizar a técnica da Engenharia Social?', 
    opcoes: [
      'Ensinar sobre segurança de sistemas.', 
      'Criar redes wi-fi gratuitas para captar sinal.', 
      'Enganar pessoas explorando sentimentos e emoções para levá-las a agir por impulso e fornecer dados.', 
      'Melhorar o relacionamento entre bancos e clientes.'
    ], 
    respostaCorreta: 2, 
    explicacao: 'A Engenharia Social é um truque psicológico. O golpista finge ser uma autoridade ou alguém conhecido e te assusta ou te deixa ansioso para que você entregue senhas ou dinheiro sem parar para raciocinar.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    tema: 'Golpes: Evite Fraudes',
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
    tema: 'Trabalho',
    pergunta: 'Por que é fundamental respeitar as regras da empresa sobre o uso do computador corporativo e tomar cuidado redobrado com links e senhas?', 
    opcoes: [
      'Para evitar que as teclas do notebook se desgastam rápido.', 
      'Porque uma conta invadida ou um PC infectado servem de porta de entrada para ataques contra toda a rede da empresa, gerando grandes prejuízos.', 
      'Apenas para economizar a energia elétrica do escritório.', 
      'Porque a internet da empresa costuma ser mais lenta.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Os computadores de trabalho estão conectados a sistemas internos valiosos com dados de clientes e finanças. Um único clique errado seu em um e-mail ou site falso pode dar aos hackers o controle da rede da empresa inteira.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'trabalho',
    tema: 'Computadores',
    pergunta: 'Por que é imprescindível manter a sua ferramenta de antivírus (antimalware) constantemente atualizada?', 
    opcoes: [
      'Para não perder a garantia da placa-mãe.', 
      'Para limpar o pó do hardware.', 
      'Porque precisam de atualizações contínuas para serem efetivas contra novos malwares que surgem todos os dias.', 
      'Apenas para mudar o layout do programa.'
    ], 
    respostaCorreta: 2, 
    explicacao: 'Novos vírus e ameaças digitais surgem na internet diariamente. Se o antivírus não for atualizado o tempo todo, ele não vai reconhecer nem conseguir parar os vírus mais novos que tentarem infectar sua máquina.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    tema: 'Códigos Maliciosos',
    pergunta: 'Como um código malicioso do tipo Ransomware atua após infectar o dispositivo?', 
    opcoes: [
      'Ele exibe pop-ups coloridos na tela.', 
      'Torna inacessíveis os dados do dispositivo, geralmente usando criptografia, e exige pagamento de resgate.', 
      'Desliga e liga o computador várias vezes.', 
      'Cria pastas vazias na área de trabalho.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'O ransomware funciona como um "sequestrador" digital. Ele embaralha e tranca todos os seus arquivos pessoais com uma chave secreta e os criminosos exigem dinheiro para liberar o acesso.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    tema: 'Proteção de Dados',
    pergunta: 'Como você deve agir ao receber mensagens eletrônicas com links de promoções muito imperdíveis?', 
    opcoes: [
      'Clicar imediatamente para não perder a oferta.', 
      'Encaminhar para os amigos aproveitarem a oportunidade.', 
      'Não clicar, analisar o contexto e questionar a oferta, pois pode ser uma "isca" de Phishing para pegar seus dados.', 
      'Responder a mensagem pedindo mais descontos.'
    ], 
    respostaCorreta: 2, 
    explicacao: 'Golpistas usam promoções falsas e fingem ser de marcas famosas para que você clique no link por impulso. Ao clicar, você pode ir para um site idêntico ao original feito só para roubar suas senhas e dados.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'trabalho',
    tema: 'Vazamento de Dados',
    pergunta: 'O que você deve fazer imediatamente após a confirmação de que um site onde você tem cadastro sofreu um vazamento de dados?', 
    opcoes: [
      'Mandar e-mails revoltados para o serviço de atendimento ao consumidor.', 
      'Trocar a senha vazada no site e em todos os outros serviços em que ela for usada, ativando mecanismos em duas etapas.', 
      'Tentar acessar fóruns na dark web para recuperar os dados perdidos.', 
      'Limpar todos os históricos do seu navegador de celular.'
    ], 
    respostaCorreta: 1, 
    explicacao: 'Mudar a senha impede que os criminosos que tiveram acesso ao vazamento entrem no seu perfil. Ativar a verificação em duas etapas garante que, mesmo que eles tenham sua senha, não consigam logar sem o código extra.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'trabalho',
    tema: 'Golpes: Caiu? Veja o que Fazer',
    pergunta: 'Qual a atitude mais indicada ao perceber uma compra indevida na fatura do seu cartão de crédito?', 
    opcoes: [
      'Cancelar a conta de e-mail.', 
      'Ignorar a cobrança e pagar a fatura normalmente.', 
      'Solicitar o bloqueio do cartão e contestar a compra nos canais oficiais do banco.', 
      'Reclamar nas redes sociais.'
    ], 
    respostaCorreta: 2, 
    explicacao: 'Contestar a compra avisa o banco de que o cartão foi clonado. O bloqueio ou cancelamento imediato impede que os criminosos continue usando o seu limite para fazer novas fraudes e compras em seu nome.' 
  }
];

export const bancoMemoria = [
  // ACADEMICO
  { dificuldade: 'facil', categoria: 'academico', tema: 'Autenticação', ameaca: 'Reutilizar senhas', solucao: 'Gerenciador de senhas' },
  { dificuldade: 'facil', categoria: 'academico', tema: 'Backup', ameaca: 'Esquecer de salvar arquivos', solucao: 'Ativar backup automático' },
  { dificuldade: 'medio', categoria: 'academico', tema: 'Boatos', ameaca: 'Notícia urgente e sem fonte', solucao: 'Consultar agências de checagem' },
  { dificuldade: 'medio', categoria: 'academico', tema: 'Celulares e Tablets', ameaca: 'Bluetooth ativado sem uso', solucao: 'Risco de pareamento falso' },
  { dificuldade: 'dificil', categoria: 'academico', tema: 'Privacidade', ameaca: 'Passar o celular para alguém', solucao: 'Travar o app específico na tela' },
  { dificuldade: 'dificil', categoria: 'academico', tema: 'Redes Sociais', ameaca: 'Perfil falso fingindo ser loja', solucao: 'Denunciar e bloquear conta' },

  // INTERNET
  { dificuldade: 'facil', categoria: 'internet', tema: 'Banco via Internet', ameaca: 'E-mail suspeito do banco', solucao: 'Abrir aplicativo oficial' },
  { dificuldade: 'facil', categoria: 'internet', tema: 'Comércio via Internet', ameaca: 'Comprar em loja desconhecida', solucao: 'Pesquisar a reputação do site' },
  { dificuldade: 'medio', categoria: 'internet', tema: 'Redes', ameaca: 'Compartilhar Wi-Fi com todo mundo', solucao: 'Risco de infecção na rede' },
  { dificuldade: 'medio', categoria: 'internet', tema: 'Furto de Celular', ameaca: 'Aparelho celular furtado', solucao: 'Bloquear chip e avisar o banco' },
  { dificuldade: 'dificil', categoria: 'internet', tema: 'Golpes: Não se Deixe Enganar', ameaca: 'Pedido de PIX urgente', solucao: 'Ligar para o número antigo do contato' },
  { dificuldade: 'dificil', categoria: 'internet', tema: 'Golpes: Evite Fraudes', ameaca: 'Escanear um código QR', solucao: 'Conferir o link antes de abrir' },

  // TRABALHO
  { dificuldade: 'facil', categoria: 'trabalho', tema: 'Trabalho', ameaca: 'PC do trabalho', solucao: 'Apenas uso profissional' },
  { dificuldade: 'facil', categoria: 'trabalho', tema: 'Computadores', ameaca: 'Notificação de atualização', solucao: 'Instalar imediatamente' },
  { dificuldade: 'medio', categoria: 'trabalho', tema: 'Códigos Maliciosos', ameaca: 'Link promocional incrível', solucao: 'Não clicar na dúvida' },
  { dificuldade: 'medio', categoria: 'trabalho', tema: 'Proteção de Dados', ameaca: 'E-mail com anexo duvidoso', solucao: 'Checar detalhes e usar antivírus' },
  { dificuldade: 'dificil', categoria: 'trabalho', tema: 'Vazamento de Dados', ameaca: 'Senha vazada na internet', solucao: 'Trocar imediatamente a senha' },
  { dificuldade: 'dificil', categoria: 'trabalho', tema: 'Golpes: Caiu? Veja o que Fazer', ameaca: 'Fez PIX e era fraude', solucao: 'Contestar no banco (MED)' }
];

export const bancoVerdadeiroFalso = [
  // ACADEMICO
  { 
    dificuldade: 'facil', 
    categoria: 'academico',
    tema: 'Autenticação',
    afirmacao: 'A verificação em duas etapas adiciona uma segunda camada de proteção no acesso às suas contas.', 
    respostaCorreta: true, 
    explicacao: 'Ela exige uma segunda informação (como um código enviado por SMS ou app) além da senha comum.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'academico',
    tema: 'Autenticação',
    afirmacao: 'Se o serviço não oferecer verificação em duas etapas, você deve usar senhas simples para facilitar o suporte.', 
    respostaCorreta: false, 
    explicacao: 'Senhas devem ser sempre complexas e exclusivas para cada serviço, independentemente de haver verificação em duas etapas.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'academico',
    tema: 'Backup',
    afirmacao: 'Backups automáticos estão menos propensos a erros humanos e esquecimentos.', 
    respostaCorreta: true, 
    explicacao: 'Uma vez configurados, eles salvam cópias dos seus arquivos regularmente sem depender de uma ação manual.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'academico',
    tema: 'Backup',
    afirmacao: 'O backup automático não é necessário se você tiver um celular moderno com muito espaço.', 
    respostaCorreta: false, 
    explicacao: 'O espaço local não protege seus arquivos de falhas físicas, quebras, roubos ou sequestros de dados por malware.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'academico',
    tema: 'Boatos',
    afirmacao: 'Compartilhar imagens com a data alterada e usadas fora de contexto é uma tática para gerar desinformação.', 
    respostaCorreta: true, 
    explicacao: 'Alterar a data ou o contexto de fotos reais é uma das formas mais comuns de manipular a opinião pública.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'academico',
    tema: 'Boatos',
    afirmacao: 'Áudios com a voz de pessoas não podem ser gerados por ferramentas de edição, sendo sempre autênticos.', 
    respostaCorreta: false, 
    explicacao: 'Ferramentas de Inteligência Artificial modernas conseguem clonar vozes de pessoas com extrema fidelidade.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'academico',
    tema: 'Celulares e Tablets',
    afirmacao: 'Redes Wi-Fi públicas representam riscos, pois podem redirecionar suas conexões para sites maliciosos.', 
    respostaCorreta: true, 
    explicacao: 'Redes públicas desprotegidas podem ser monitoradas por criminosos para desviar o tráfego ou capturar dados.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'academico',
    tema: 'Celulares e Tablets',
    afirmacao: 'A comunicação por proximidade do aparelho móvel deve ficar ligada permanentemente sem causar riscos.', 
    respostaCorreta: false, 
    explicacao: 'Deixar conexões como Bluetooth ou NFC ligadas sem uso expõe o aparelho a tentativas de pareamento fraudulentas.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'academico',
    tema: 'Privacidade',
    afirmacao: 'Compartilhar seu celular sem limitar acessos pode expor facilmente a sua intimidade para terceiros.', 
    respostaCorreta: true, 
    explicacao: 'Se outras pessoas puderem acessar livremente o aparelho, elas poderão ver fotos, e-mails e histórico pessoal.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'academico',
    tema: 'Privacidade',
    afirmacao: 'Lojas e aplicativos famosos coletam seus dados pessoais mas não usam com intuito de traçar seu perfil de consumo.', 
    respostaCorreta: false, 
    explicacao: 'A coleta de dados por grandes plataformas visa justamente traçar perfis detalhados de consumo para publicidade direcionada.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'academico',
    tema: 'Redes Sociais',
    afirmacao: 'As informações compartilhadas em contas não-privadas se propagam rapidamente e podem ser copiadas por estranhos de forma permanente.', 
    respostaCorreta: true, 
    explicacao: 'Qualquer publicação pública pode ser salva, replicada e indexada por mecanismos de busca ou pessoas mal-intencionadas.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'academico',
    tema: 'Redes Sociais',
    afirmacao: 'Configurar verificações e alertas de tentativas de login nas redes sociais é perda de tempo, pois nunca há invasões ali.', 
    respostaCorreta: false, 
    explicacao: 'As redes sociais são alvos constantes de ataques. Os alertas de login avisam imediatamente se sua senha for descoberta.' 
  },

  // INTERNET
  { 
    dificuldade: 'facil', 
    categoria: 'internet',
    tema: 'Banco via Internet',
    afirmacao: 'Usar um gerenciador de senhas é uma forma segura de guardar senhas bancárias, em vez de anotá-las no bloco de notas do celular.', 
    respostaCorreta: true, 
    explicacao: 'Gerenciadores utilizam criptografia forte, enquanto blocos de notas ficam descriptografados e vulneráveis.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'internet',
    tema: 'Banco via Internet',
    afirmacao: 'Reduzir os limites de transferências e do PIX não ajuda em nada a diminuir os prejuízos em casos de fraude.', 
    respostaCorreta: false, 
    explicacao: 'Limitar os valores diários do Pix impede que criminosos limpem todo o seu saldo caso acessem sua conta bancária.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'internet',
    tema: 'Comércio via Internet',
    afirmacao: 'É seguro salvar a página oficial de uma loja nos "Favoritos" para garantir acessos futuros livres de sites falsos.', 
    respostaCorreta: true, 
    explicacao: 'Usar marcadores ou favoritos evita que você pesquise a loja nos buscadores e caia em links patrocinados fraudulentos.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'internet',
    tema: 'Comércio via Internet',
    afirmacao: 'O uso de aplicativos não oficiais de grandes lojas garante preços menores sem risco aos dados do cartão.', 
    respostaCorreta: false, 
    explicacao: 'Aplicativos não oficiais são criados por criminosos especificamente para roubar credenciais e dados de cartões de crédito.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    tema: 'Redes',
    afirmacao: 'Alterar a senha de administração dos equipamentos (como modems e roteadores) dificulta a invasão e alteração de configurações por atacantes.', 
    respostaCorreta: true, 
    explicacao: 'A senha de fábrica dos roteadores é pública; alterá-la impede que invasores controlem a sua conexão.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    tema: 'Redes',
    afirmacao: 'Manter a rede Wi-Fi aberta e sem senha facilita muito a conexão e não traz nenhum risco de vazamento aos seus dispositivos conectados.', 
    respostaCorreta: false, 
    explicacao: 'Wi-Fi aberto permite que qualquer pessoa intercepte dados enviados de seu celular e invada computadores na rede.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    tema: 'Furto de Celular',
    afirmacao: 'O código IMEI do aparelho é necessário para que a operadora bloqueie o dispositivo na rede de telefonia móvel após um furto.', 
    respostaCorreta: true, 
    explicacao: 'O IMEI serve para que a operadora bloqueie o uso do aparelho celular no país inteiro, impedindo novas ativações.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'internet',
    tema: 'Furto de Celular',
    afirmacao: 'Fixar (travar) um aplicativo específico na tela ao usá-lo em vias públicas não oferece nenhuma proteção se o celular for puxado da sua mão.', 
    respostaCorreta: false, 
    explicacao: 'Travar o aplicativo impede que a pessoa que roubou o celular acesse a tela inicial ou abra outros apps sem a senha.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    tema: 'Golpes: Não se Deixe Enganar',
    afirmacao: 'Golpistas podem usar inteligência artificial para criar áudios realistas que imitam a voz de pessoas conhecidas e pedir dinheiro.', 
    respostaCorreta: true, 
    explicacao: 'Com as tecnologias de deepfake de voz por IA, criminosos conseguem clonar falas com alta similaridade sonora.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    tema: 'Golpes: Não se Deixe Enganar',
    afirmacao: 'Se o número que enviou a mensagem tiver a foto idêntica de um familiar no perfil, é comprovado que não é golpe.', 
    respostaCorreta: false, 
    explicacao: 'Imagens do WhatsApp podem ser facilmente baixadas de redes sociais e usadas em perfis falsos que simulam novos números.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    tema: 'Golpes: Evite Fraudes',
    afirmacao: 'O golpe de Phishing ocorre quando criminosos enviam mensagens "isca" para enganar usuários e obter dados pessoais e financeiros.', 
    respostaCorreta: true, 
    explicacao: 'Phishing é a tentativa de roubar senhas e dados confidenciais por meio de comunicações disfarçadas e links enganosos.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'internet',
    tema: 'Golpes: Evite Fraudes',
    afirmacao: 'Pagar cobranças enviadas por links de desconhecidos no WhatsApp é totalmente seguro.', 
    respostaCorreta: false, 
    explicacao: 'Links recebidos por desconhecidos podem levar a boletos falsos ou páginas para roubar os dados bancários.' 
  },

  // TRABALHO
  { 
    dificuldade: 'facil', 
    categoria: 'trabalho',
    tema: 'Trabalho',
    afirmacao: 'Acessar os sistemas da corporação através de uma VPN garante que as informações trafeguem pela rede com criptografia, dificultando interceptações.', 
    respostaCorreta: true, 
    explicacao: 'A VPN (Virtual Private Network) cria um túnel seguro e criptografado para a comunicação entre sua máquina e o servidor remoto.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'trabalho',
    tema: 'Trabalho',
    afirmacao: 'É seguro usar senhas fracas no e-mail do trabalho, pois a infraestrutura da empresa já bloqueia todas as invasões automaticamente.', 
    respostaCorreta: false, 
    explicacao: 'Nenhuma infraestrutura de rede é 100% segura contra ataques de força bruta ou vazamentos causados por senhas fracas.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'trabalho',
    tema: 'Computadores',
    afirmacao: 'O firewall pessoal atua bloqueando conexões não autorizadas de entrada, protegendo o computador contra ataques vindos pela rede.', 
    respostaCorreta: true, 
    explicacao: 'Ele fiscaliza o tráfego da rede para bloquear solicitações de conexões externas suspeitas que tentam invadir seu computador.' 
  },
  { 
    dificuldade: 'facil', 
    categoria: 'trabalho',
    tema: 'Computadores',
    afirmacao: 'Usar sistemas operacionais e aplicativos não originais (piratas) é isento de risco se o computador não estiver conectado no Wi-Fi.', 
    respostaCorreta: false, 
    explicacao: 'Softwares piratas costumam conter vírus pré-instalados em seus cracks e instaladores, agindo de forma oculta localmente.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    tema: 'Códigos Maliciosos',
    afirmacao: 'Códigos maliciosos exploram vulnerabilidades em sistemas desatualizados para infectar dispositivos e se propagar.', 
    respostaCorreta: true, 
    explicacao: 'Fabricantes de software lançam atualizações justamente para corrigir brechas que vírus e hackers usam para invadir.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    tema: 'Códigos Maliciosos',
    afirmacao: 'Mensagens com arquivos anexos vindas de pessoas conhecidas nunca carregam malware.', 
    respostaCorreta: false, 
    explicacao: 'Se o dispositivo de seu conhecido foi infectado por vírus, ele pode disparar e-mails com anexos maliciosos a toda a lista de contatos.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    tema: 'Proteção de Dados',
    afirmacao: 'Limitar as permissões de acesso de aplicativos no celular ajuda a evitar coletas abusivas de dados como câmera e localização.', 
    respostaCorreta: true, 
    explicacao: 'Limitar acessos previne que aplicativos de terceiros usem seus sensores e dados de forma abusiva em segundo plano.' 
  },
  { 
    dificuldade: 'medio', 
    categoria: 'trabalho',
    tema: 'Proteção de Dados',
    afirmacao: 'Golpistas são incapazes de criar sites falsos muito parecidos com originais de grandes empresas para roubar dados nas redes sociais.', 
    respostaCorreta: false, 
    explicacao: 'Criar cópias idênticas e enganosas de grandes sites de comércio ou bancos é uma das estratégias de Phishing mais comuns.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'trabalho',
    tema: 'Vazamento de Dados',
    afirmacao: 'Acompanhar seus registros financeiros no sistema "Registrato" do Banco Central é uma forma de atuar preventivamente contra fraudes usando seu CPF.', 
    respostaCorreta: true, 
    explicacao: 'O Registrato monitora aberturas de contas, chaves Pix e empréstimos vinculados ao seu CPF, facilitando a rápida detecção de fraudes.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'trabalho',
    tema: 'Vazamento de Dados',
    afirmacao: 'Mudar a senha não impede que os criminosos que tiveram acesso ao vazamento entrem no seu perfil.', 
    respostaCorreta: false, 
    explicacao: 'Alterar a senha bloqueia imediatamente o acesso de criminosos que tentem autenticar com a credencial antiga que vazou.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'trabalho',
    tema: 'Golpes: Caiu? Veja o que Fazer',
    afirmacao: 'Registrar um Boletim de Ocorrência (BO) ajuda a se defender caso o golpista tente se passar por você e é exigido para contestar fraudes.', 
    respostaCorreta: true, 
    explicacao: 'O BO é uma proteção jurídica formal que comprova a ocorrência da fraude de identidade perante órgãos públicos e privados.' 
  },
  { 
    dificuldade: 'dificil', 
    categoria: 'trabalho',
    tema: 'Golpes: Caiu? Veja o que Fazer',
    afirmacao: 'Se você trocar a foto de perfil do seu WhatsApp, os golpistas perdem o acesso ao dinheiro que roubaram de você.', 
    respostaCorreta: false, 
    explicacao: 'A foto do perfil de um aplicativo de mensagem não interfere em transações financeiras bancárias nem ajuda a reaver valores.' 
  }
];