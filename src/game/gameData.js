// =========================================================================
// BANCO DE DADOS: CARTAS E EVENTOS DE CASAS
// =========================================================================

export const bancoCartasRecompensa = [
  {
    titulo: 'VAZAMENTO DE DADOS',
    peso: 100,
    icone: '🔓',
    texto: 'Houve um vazamento de dados geral, felizmente a sua conta estava protegida.',
    efeitoTexto: 'TODOS ADVERSÁRIOS\nVOLTAM 2 CASAS',
    movimentos: [{ alvo: 'adversarios', passos: -2, seguranca: 0 }]
  },
  {
    titulo: 'REDE SEGURA (hotspot)',
    peso: 80,
    icone: '🚀',
    texto: 'Você compartilha sua internet do celular com seus colegas, utilizando uma VPN.',
    efeitoTexto: 'ADVERSÁRIOS AVANÇAM 1\nVOCÊ AVANÇA 4',
    movimentos: [{ alvo: 'adversarios', passos: 1, seguranca: 0 }, { alvo: 'self', passos: 4, seguranca: 0 }]
  },
  {
    titulo: 'ATAQUE DE NEGAÇÃO (DDOS)',
    peso: 50,
    icone: '💥',
    texto: 'Parte da conexão segura dos seus oponentes é desabilitada.',
    efeitoTexto: 'ADVERSÁRIOS PERDEM\n-3 DE SEGURANÇA',
    movimentos: [{ alvo: 'adversarios', passos: 0, seguranca: -3 }]
  },
  {
    titulo: 'BLINDAGEM DIGITAL',
    peso: 30,
    icone: '🛡️',
    texto: 'Sua rede atinge o nível máximo de proteção disponível.',
    efeitoTexto: 'SUA SEGURANÇA\nVAI PARA O MÁXIMO (+10)',
    movimentos: [{ alvo: 'self', passos: 0, seguranca: 10 }]
  },
  {
    titulo: 'ATUALIZAÇÃO DE SEGURANÇA',
    peso: 70,
    icone: '🔄',
    texto: 'Você faz a atualização de segurança do seu celular e alerta seus amigos para fazerem também.',
    efeitoTexto: 'TODOS GANHAM +2 DE SEGURANÇA\nVOCÊ AVANÇA 3 CASAS',
    movimentos: [{ alvo: 'todos', passos: 0, seguranca: 2 }, { alvo: 'self', passos: 3, seguranca: 2 }]
  },
  {
    titulo: 'MALWARE ESCONDIDO',
    peso: 20,
    icone: '🏴‍☠️',
    texto: 'Um malware dentro de um arquivo infecta todos, mas seu antivirus consegue diminuir o dano causado.',
    efeitoTexto: 'ADVERSÁRIOS VOLTAM 5 CASAS\nVOCÊ VOLTA 2 CASAS',
    movimentos: [{ alvo: 'adversarios', passos: -4, seguranca: 0 }, { alvo: 'self', passos: -1, seguranca: 0 }]
  },
  {
    titulo: 'VAZAMENTO CRÍTICO',
    peso: 20,
    icone: '🚨',
    texto: 'Ocorre um grande vazamento de dados de uma rede social. Seus oponentes não estavam protegidos e perderam mais dados que você.',
    efeitoTexto: 'ADVERSÁRIOS PERDEM -5 DE SEGURANÇA\nVOCÊ PERDE -2 DE SEGURANÇA',
    movimentos: [{ alvo: 'adversarios', passos: 0, seguranca: -5 }, { alvo: 'self', passos: 0, seguranca: -2 }]
  },
  {
    titulo: 'SEGURANÇA PESSIMA',
    peso: 25,
    icone: '🔌',
    texto: 'Todos perdem acesso ao email, mas você consegue recuperar rapidamente com verificação de 2 etapas.',
    efeitoTexto: 'ADVERSÁRIOS VOLTAM 2 CASAS\nE PERDEM -2 DE SEGURANÇA',
    movimentos: [{ alvo: 'adversarios', passos: -2, seguranca: -2 }]
  }
];

// Cartas Verdes Categorizadas
export const cartasVerdesCategorizadas = {
  academico: [
    { 
      titulo: 'DUPLA PROTEÇÃO!', 
      texto: 'Você ativou a verificação em duas etapas, exigindo outra informação além da senha para acessar a conta.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '🔒🔑🛡️✅'
    },
    { 
      titulo: 'SALVO PELO SISTEMA!', 
      texto: 'Você habilitou a opção de backup nativa e automática do celular, evitando perder seus dados em caso de falha ou furto.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '💾☁️🔄✅'
    },
    { 
      titulo: 'DETETIVE DA WEB!', 
      texto: 'Você consultou fontes e jornais confiáveis antes de acreditar e compartilhar uma notícia alarmante.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '🕵️‍♂️🔍📰✅'
    },
    { 
      titulo: 'PAGAMENTO SEGURO!', 
      texto: 'Você evitou pagar uma conta no Wi-Fi público e preferiu usar a rede movel do seu celular.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '📶🛡️🔒✅'
    },
    { 
      titulo: 'FORMATAÇÃO COMPLETA!', 
      texto: 'Ao vender seu celular antigo, você removeu sua conta ID, tirou o cartão de memória e restaurou as configurações de fábrica.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '📱🧹🗑️✅'
    },
    { 
      titulo: 'DENÚNCIA DE POST FALSO!', 
      texto: 'Ao detectar um anúncio golpista postado na rede social, você denunciou o post para proteger outros usuários.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '📣🚫🛑✅'
    },
    { 
      titulo: 'ALERTA DE VIRUS NO GRUPO!', 
      texto: 'Alguém mandou no grupo de WhatsApp da turma um link prometendo "Respostas da Prova". Você descobriu que se tratava de um virus e avisou no grupo.', 
      passos: 3, 
      efeitoTexto: 'AVANCE +3 CASAS',
      emojis: '👥🚨🛡️✅'
    },
    { 
      titulo: 'LOGOUT CONSCIENTE!', 
      texto: 'Após usar o computador acadêmico, você não salvou a senha na maquina e fez o logout completo ao sair, impedindo que o próximo aluno acessasse sua conta.', 
      passos: 3,
      efeitoTexto: 'AVANCE +3 CASAS',
      emojis: '🖥️🧹🚪✅'
    },
    { 
      titulo: 'APRENDIZADO CONTRA GOLPES!', 
      texto: 'Você assistiu a uma palestra sobre golpes e fake news na internet e como evitar, ficando mais fácil de navegar na internet sem se prejudicar.', 
      passos: 3, 
      efeitoTexto: 'AVANCE +3 CASAS',
      emojis: '🎓🧠🛡️✅'
    }
  ],
  internet: [
    //NOVAS
    { 
      titulo: 'GANHO FÁCIL!?', 
      texto: 'Em um jogo te oferecem moedas gratuitas se passasse seus dados de login e senha, você percebeu que se tratava de um golpe e não passou seus dados e reportou o golpista.', 
      passos: 3, 
      efeitoTexto: 'AVANCE +3 CASAS',
      emojis: '🎲💰🛑✅'
    },
    //NOVAS
    { 
      titulo: 'ALERTA LIGADO!', 
      texto: 'Você recebeu um e-mail suspeito do banco com erros de escrita e endereço estranho; ignorou o link e abriu o aplicativo oficial para checar.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '📧⚠️🛑✅'
    },
    { 
      titulo: 'COMPRA CONSCIENTE!', 
      texto: 'Antes de comprar, você pesquisou a reputação do site e analisou os comentários de outros consumidores.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '🛒🧐🔎✅'
    },
    { 
      titulo: 'WI-FI FECHADO!', 
      texto: 'Você colocou senha e mudou o nome da sua rede Wi-Fi doméstica para dificultar o acesso de estranhos.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '📶🔒🛡️✅'
    },
    { 
      titulo: 'ACESSO BARRADO!', 
      texto: 'Um ladrão roubou seu aparelho, mas sua senha forte e biometria impediram o acesso aos seus dados.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '🔒👤📱✅'
    },
    { 
      titulo: 'CHECAGEM ESSENCIAL!', 
      texto: 'Um "Gerente" ligou e disse que uma compra sua seria reembolsada e pediu seus dados, você encerrou a ligação e conferiu pelo aplicativo se era verdade.', 
      passos: 3, 
      efeitoTexto: 'AVANCE +3 CASAS',
      emojis: '📞🧐🛑✅'
    },
    { 
      titulo: 'LEITURA ATENTA!', 
      texto: 'Antes de pagar um boleto e de escanear um QR Code, você confirmou o nome e o CNPJ do beneficiário no seu app bancário.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '👁️🔎📱✅'
    },
    { 
      titulo: 'CONEXÃO SEGURA (VPN)!', 
      texto: 'Ao usar um Wi-Fi público, você ativou uma VPN e criptografou seus dados, navegando de forma segura e anônima.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '📶🛡️🔒✅'
    },

    // Muito parecida com AÇÃO ANTI-CATÁSTROFE! (já existente em trabalho)
    { 
      titulo: 'ACESSO INDEVIDO NO E-MAIL!', 
      texto: 'Você recebeu um alerta de tentativa de login em uma de suas contas de um local desconhecido e prontamente trocou sua senha.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '📧🔑🛡️✅'
    },
    { 
      titulo: 'DOWNLOAD SEGURO!', 
      texto: 'Você baixou um aplicativo, mas seu antivírus interrompeu o download alertando ser virus', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '📲🔍🛡️✅'
    }
  ],
  trabalho: [
    { 
      titulo: 'DUPLA CHECAGEM!', 
      texto: 'Sua chefe de trabalho pediu um Pix urgente pelo WhatsApp. Você ligou para ela, descobriu que era um perfil falso e evitou o golpe.', 
      passos: 3, 
      efeitoTexto: 'AVANCE +3 CASAS',
      emojis: '📞✅🛑🛡️'
    },
    { 
      titulo: 'AMBIENTE CORPORATIVO SEGURO!', 
      texto: 'Você respeitou as regras corporativas usando a VPN para acessar documentos e utilizou apenas aplicativos aprovados pela empresa.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '🛡️💻🏢✅'
    },
    { 
      titulo: 'ALERTA MÁXIMO!', 
      texto: 'Você desconfiou de um e-mail com anexo suspeito e checou com seu antivírus antes de abrir, evitando uma invasão.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '📎🔍🛑✅'
    },
    { 
      titulo: 'SAÍDA ESTRATÉGICA!', 
      texto: 'Um desconhecido te adicionou em um grupo cheio de estranhos; você saiu imediatamente, não interagiu com ninguém e bloqueou o contato.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '🚶‍♂️🚫🚪✅'
    },
    { 
      titulo: 'SENHAS FORTES E ATUALIZADAS!', 
      texto: 'A empresa que trabalha comunicou um risco nas senhas dos emails corporativos, você não perdeu tempo, trocou a senha e acionou a verificação em duas etapas.', 
      passos: 3, 
      efeitoTexto: 'AVANCE +3 CASAS',
      emojis: '🔄🔑🛡️✅'
    },
    { 
      titulo: 'MED ACIONADO!', 
      texto: 'Após perceber um pagamento fraudulento via PIX, você contestou a transferência pelo aplicativo acionando rapidamente o MED.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '💸⚡🛑✅'
    },
    // NOVAS
    { 
      titulo: 'ANTIVÍRUS ATIVADO!', 
      texto: 'Você fez uma varredura e removeu um malware escondido, eliminando uma falha de segurança grave.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      emojis: '🛡️🦠🧹✅'
    }
  ]
};

// Cartas Vermelhas Categorizadas
export const cartasVermelhasCategorizadas = {
  academico: [
    { 
      titulo: 'TROCA DE DADOS!', 
      texto: 'Um golpista se passou por um colega de turma e pediu sua conta do Moodle para acessar um material de estudo, você passou seu login e acabou perdendo acesso a plataforma.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Nunca compartilhe suas senhas com ninguém, mesmo que seja alguém que você conheça.',
      emojis: '🔐⚠️🛑🚨'
    },
    { 
      titulo: 'ARQUIVO SUSPEITO!', 
      texto: 'Você baixou o "gabarito da prova" que um colega mandou no grupo, mas era um malware disfarçado de PDF.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Sempre desconfie de arquivos não solicitados em grupos, mesmo vindo de conhecidos. O número deles pode ter sido clonado.',
      emojis: '📄🦠💻🚨'
    },
    //NOVAS
    { 
      titulo: 'REUTILIZAÇÃO DE SENHA!', 
      texto: 'Sua senha acabou vazando na internet, e, por usar a mesma para todos e-mails, facilmente invadiram suas contas.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Nunca repita senhas, pois uma senha vazada pode dar acesso a várias contas e dispositivos.',
      emojis: '🔑⚠️🔄🚨'
    },
    { 
      titulo: 'PERDA DE DADOS!', 
      texto: 'Você quebrou o celular e perdeu todas as fotos e conversas, pois não deixou o backup automático ativado.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Ative o backup automático no seu aparelho. Acidentes e quebras acontecem do nada e a nuvem protege suas memórias.',
      emojis: '💥📱☁️🚨'
    },
    { 
      titulo: 'DISSEMINADOR!', 
      texto: 'Você repassou uma Fake News no grupo da família sem checar e contribuiu com a desinformação.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Verifique todo o conteúdo antes de repassar uma notícia; não se deixe levar pela emoção e, na dúvida, não compartilhe.',
      emojis: '📢❌🗣️🚨'
    },
    { 
      titulo: 'PROXIMIDADE PERIGOSA!', 
      texto: 'Você deixou o Bluetooth ligado sem necessidade e se expôs a pedidos de pareamento maliciosos.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Reduza sua exposição desligando recursos de comunicação por proximidade (Bluetooth/NFC) que normalmente não usa.',
      emojis: '📶⚠️📱🚨'
    },
    { 
      titulo: 'CADASTRO ABUSIVO!', 
      texto: 'Você colocou seus dados pessoais e confidenciais em um site qualquer só para ganhar um produto de graça. O site te enganou.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Só forneça dados obrigatórios em sites confiáveis. Evite colocar suas informações pessoais em qualquer página da internet apenas por impulsividade e descontos.',
      emojis: '🎮😈🌐🚨'
    },

    //tirar talvez a invasão de perfis
    { 
      titulo: 'INVASÃO DE PERFIS!', 
      texto: 'Diversos perfis desconhecidos começaram a te seguir; você não se importou, mas mais tarde seus dados e fotos foram explorados em golpes.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'É muito importante checar quem te segue. Se notar contas fakes ou suspeitas te acompanhando, bloqueie e denuncie o perfil para se proteger.',
      emojis: '👥🕵️⚠️🚨'
    }
  ],
  internet: [
    { 
      titulo: 'SCAREWARE NO SITE!', 
      texto: 'Um aviso apareceu em um site "5 vírus detectados!" você acreditou e baixou o falso antivírus que acabou infectando seu computador.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Isso se chama "Scareware". Avisos piscantes, alarmantes em sites quase sempre são falsos. Apenas feche a aba imediatamente.',
      emojis: '😱🚨💻🚨'
    },
    //NOVAS
    { 
      titulo: 'BANCO PEDINDO SENHA?', 
      texto: 'Você recebeu uma ligação falsa do seu "banco" pedindo o código recebido via SMS e passou os dados.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Instituições financeiras nunca pedem senhas, tokens ou códigos por ligação ou mensagem. Se desconfiar, desligue na hora.',
      emojis: '📞🚨📱🚨'
    },
    { 
      titulo: 'REDE ESCANCARADA!', 
      texto: 'Você nunca alterou a senha padrão do Wi-Fi e compartilha ela com qualquer pessoa; alguém mal-intencionado invadiu sua rede.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Altere a senha padrão do roteador e não compartilhe seu Wi-Fi com qualquer um. Altere a senha do Wi-Fi quando achar necessario.',
      emojis: '📶🔓🏠🚨'
    },
    { 
      titulo: 'SENHA NO BLOCO DE NOTAS!', 
      texto: 'Você guardou todas as senhas dos bancos no bloco de notas do celular que foi roubado. Ladrões pegaram todas suas senhas e fizeram a limpa nas suas contas!', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Não é recomendado guardar senhas escritas em aplicativos de notas ou e-mails. Prefira usar biometria ou recursos de bloqueio adicionais do sistema.',
      emojis: '📝🔓📱🚨'
    },
    { 
      titulo: 'O LINK DA "RECEITA"!', 
      texto: 'Você recebeu um SMS dizendo "Multa Pendente", se apavorou, acessou o link e caiu direto em uma página de Phishing.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Não acesse links recebidos por e-mail ou SMS sem avaliar detalhes. Verifique sempre o endereço do site (URL) antes de interagir.',
      emojis: '💬🚨🌐🚨'
    },
    { 
      titulo: 'ANÚNCIO FALSO PERSONALIZADO!', 
      texto: 'Você compra um produto em uma super promoção, mas só depois percebe que as imagens foram geradas por IA e esse produto nunca chegará...', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Verifique a autenticidade de anúncios, especialmente aqueles que usam imagens suspeitas geradas por IA ou ofertas irreais.',
      emojis: '🛒🤖⚠️🚨'
    },
    { 
      titulo: 'EXTORSÃO COM DEEPFAKE!', 
      texto: 'Você foi ameaçado de ter um vídeo falso e comprometedor seu, gerado por IA, espalhado na internet se não pagasse um resgate. Você pagou, mas não deveria', 
      passos: -4, 
      efeitoTexto: 'VOLTE -4 CASAS', 
      conselho: 'Em casos de chantagem virtual, não pague resgate. Denuncie às autoridades e às plataformas, deepfakes configuram crimes virtuais.',
      emojis: '🎭💸😱🚨'
    },
    { 
      titulo: 'SITE FALSO!', 
      texto: 'Você digitou seus dados em um site que imitava um serviço famoso conhecido, apenas notou seu erro tarde demais.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Sempre confira a URL (endereço) do site antes de inserir dados sensíveis, para evitar páginas clonadas de phishing.',
      emojis: '🌐⚠️🎣🚨'
    },
    // 
    { 
      titulo: 'GOLPE DO PERFIL FALSO!', 
      texto: 'Alguém se passou por um conhecido pedindo dinheiro, você confiou de imediato e fez um pix, só mais tarde entendeu que foi um golpe.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Se um conhecido pedir dinheiro por aplicativo de mensagem, ligue ou faça uma chamada de vídeo para confirmar a identidade.',
      emojis: '👤💸🛑🚨'
    }
  ],
  trabalho: [
    //NOVAS
    { 
      titulo: 'A CURIOSIDADE MATOU A REDE!', 
      texto: 'Você achou um pendrive jogado no chão do escritorio, de curiosidade você conectou no PC da empresa sem nenhuma verificação, acabou instalando um malware na rede inteira.', 
      passos: -4, 
      efeitoTexto: 'VOLTE -4 CASAS', 
      conselho: 'Nunca conecte dispositivos USB desconhecidos em suas máquinas! Isso é um ataque de Baiting (isca).',
      emojis: '💾💥💻🚨'
    },
    //NOVAS
    { 
      titulo: 'HISTÓRICO MANCHADO!', 
      texto: 'Você instalou um programa pirateado e acessou conteúdo não profissional no computador da empresa, contaminando a rede com um malware.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Tomar decisões ruins em computadores de trabalho prejudica a empresa e complica seu histórico. Use o computador corporativo estritamente para tarefas profissionais.',
      emojis: '💻🏴‍☠️🏢🚨'
    },
    { 
      titulo: 'SISTEMA DESATUALIZADO!', 
      texto: 'Você adiou as atualizações do sistema por muito tempo e um hacker aproveitou a brecha para invadir seu computador.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Mantenha o sistema, aplicativos e antivírus sempre atualizados. Ative as atualizações automáticas para fechar brechas de segurança.',
      emojis: '🔄🚨⚠️🚨'
    },
    { 
      titulo: 'ARQUIVO FATAL!', 
      texto: 'Você abriu um anexo duvidoso e ativou um Ransomware, que criptografou todas as suas fotos e dados.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Não clique em links suspeitos e use sempre um antivírus atualizado. O ransomware tranca seus arquivos e cobra um resgate para devolvê-los.',
      emojis: '📎🏴‍☠️📧🚨'
    },
    { 
      titulo: 'CLIQUE IMPULSIVO!', 
      texto: 'Você recebeu um e-mail com anexo suspeito de um remetente desconhecido e abriu na mesma hora, infectando sua máquina.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Não clique em links em e-mails desconhecidos e deixe o antivírus ativo para checar qualquer arquivo antes de abri-lo.',
      emojis: '🖱️💥💻🚨'
    },
    { 
      titulo: 'IGNOROU A FRAUDE!', 
      texto: 'Você soube de um vazamento de dados que o afetava e não ligou. Um fraudador utilizou suas informações e pegou um empréstimo.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Caso receba a notícia de um vazamento que o afete, troque as senhas de serviços expostos imediatamente.',
      emojis: '🧐💸⚠️🚨'
    },
    { 
      titulo: 'DEMOROU DEMAIS!', 
      texto: 'Você percebeu o golpe no PIX, mas sentiu vergonha e demorou dois dias para avisar o banco. O dinheiro não voltou.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Agir rápido faz toda a diferença. Se cair em um golpe, corte o contato com o criminoso, junte as provas (prints) e conteste no banco na mesma hora.',
      emojis: '⏳💸📱🚨'
    },

    { 
      titulo: 'OFERTA DE TRABALHO FALSA!', 
      texto: 'Você recebeu uma proposta de emprego irrecusável, a empresa parecia moderna e confiável, então por que não passar informações pessoais?', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Desconfie de ofertas de emprego fáceis demais e pesquise sobre a empresa em plataformas oficiais antes de fornecer dados pessoais.',
      emojis: '💼⚠️🛑🚨'
    }
  ]
};

export const bancoCasasVerdes = [
  ...cartasVerdesCategorizadas.academico,
  ...cartasVerdesCategorizadas.internet,
  ...cartasVerdesCategorizadas.trabalho
];

export const bancoCasasVermelhas = [
  ...cartasVermelhasCategorizadas.academico,
  ...cartasVermelhasCategorizadas.internet,
  ...cartasVermelhasCategorizadas.trabalho
];