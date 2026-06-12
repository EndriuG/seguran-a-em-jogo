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
    titulo: 'OTIMIZAÇÃO DE REDE',
    peso: 80,
    icone: '🚀',
    texto: 'A conexão segura permitiu um tráfego de dados muito mais rápido.',
    efeitoTexto: 'ADVERSÁRIOS AVANÇAM 1\nVOCÊ AVANÇA 5',
    movimentos: [{ alvo: 'adversarios', passos: 1, seguranca: 0 }, { alvo: 'self', passos: 5, seguranca: 0 }]
  },
  {
    titulo: 'ATAQUE DE NEGAÇÃO',
    peso: 50,
    icone: '💥',
    texto: 'Você desestabiliza a conexão e a defesa dos seus oponentes.',
    efeitoTexto: 'ADVERSÁRIOS PERDEM\n-3 DE SEGURANÇA',
    movimentos: [{ alvo: 'adversarios', passos: 0, seguranca: -3 }]
  },
  {
    titulo: 'FIREWALL ABSOLUTO',
    peso: 30,
    icone: '🛡️',
    texto: 'Sua rede atinge o nível máximo de proteção disponível.',
    efeitoTexto: 'SUA SEGURANÇA\nVAI PARA O MÁXIMO (+10)',
    movimentos: [{ alvo: 'self', passos: 0, seguranca: 10 }]
  },
  {
    titulo: 'ATUALIZAÇÃO DE SISTEMA',
    peso: 70,
    icone: '🔄',
    texto: 'A rede melhora, mas você ganha um impulso extra por estar preparado.',
    efeitoTexto: 'TODOS GANHAM +2 DE SEGURANÇA\nVOCÊ AVANÇA 5 CASAS',
    movimentos: [{ alvo: 'todos', passos: 0, seguranca: 2 }, { alvo: 'self', passos: 5, seguranca: 0 }]
  },
  {
    titulo: 'RANSOMWARE EM MASSA',
    peso: 40,
    icone: '🏴‍☠️',
    texto: 'Você trava o sistema geral, sacrificando um pouco do seu também.',
    efeitoTexto: 'ADVERSÁRIOS VOLTAM 5 CASAS\nVOCÊ VOLTA 2 CASAS',
    movimentos: [{ alvo: 'adversarios', passos: -5, seguranca: 0 }, { alvo: 'self', passos: -2, seguranca: 0 }]
  },
  {
    titulo: 'VAZAMENTO CRÍTICO',
    peso: 20,
    icone: '🚨',
    texto: 'Expõe dados da rede. Seus oponentes sofrem bem mais que você.',
    efeitoTexto: 'ADVERSÁRIOS PERDEM -5 DE SEGURANÇA\nVOCÊ PERDE -2 DE SEGURANÇA',
    movimentos: [{ alvo: 'adversarios', passos: 0, seguranca: -5 }, { alvo: 'self', passos: 0, seguranca: -2 }]
  },
  {
    titulo: 'SOBRECARGA DE SERVIDOR',
    peso: 25,
    icone: '🔌',
    texto: 'A rede cai violentamente para todos os seus oponentes.',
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
      categoria: 'academico',
      tema: 'Autenticação',
      emojis: '🔒🔑'
    },
    { 
      titulo: 'SALVO PELO SISTEMA!', 
      texto: 'Você habilitou a opção de backup nativa e automática do celular, evitando perder seus dados em caso de falha ou furto.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'academico',
      tema: 'Backup',
      emojis: '💾☁️'
    },
    { 
      titulo: 'DETETIVE DA WEB!', 
      texto: 'Você consultou agências de checagem e fontes jornalísticas confiáveis antes de acreditar e enviar uma notícia alarmante.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'academico',
      tema: 'Boatos',
      emojis: '🕵️‍♂️🔍'
    },
    { 
      titulo: 'CONEXÃO BLINDADA!', 
      texto: 'Você evitou realizar transações bancárias no Wi-Fi público da praça e preferiu usar a rede confiável do seu 4G.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'academico',
      tema: 'Celulares e Tablets',
      emojis: '📶🛡️'
    },
    { 
      titulo: 'APAGÃO TOTAL!', 
      texto: 'Ao vender seu tablet antigo, você removeu sua conta ID, tirou o cartão de memória e restaurou as configurações de fábrica.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'academico',
      tema: 'Privacidade',
      emojis: '📱🧹'
    },
    { 
      titulo: 'AMBIENTE LIMPO!', 
      texto: 'Ao detectar um anúncio fraudulento postado na rede social, você usou a ferramenta de denúncia da plataforma para proteger outros usuários.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'academico',
      tema: 'Redes Sociais',
      emojis: '📣🚫'
    }
  ],
  internet: [
    { 
      titulo: 'ALERTA LIGADO!', 
      texto: 'Você recebeu um e-mail suspeito do banco com erros de escrita e endereço estranho; ignorou o link e abriu o aplicativo oficial para checar.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'internet',
      tema: 'Banco via Internet',
      emojis: '📧⚠️'
    },
    { 
      titulo: 'COMPRA CONSCIENTE!', 
      texto: 'Antes de comprar, você pesquisou a reputação do site no Procon e analisou os comentários de outros consumidores.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'internet',
      tema: 'Comércio via Internet',
      emojis: '🛒🧐'
    },
    { 
      titulo: 'WI-FI FECHADO!', 
      texto: 'Você trocou a senha e o nome da sua rede Wi-Fi doméstica, utilizando um padrão de criptografia atual e seguro (WPA2/WPA3).', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'internet',
      tema: 'Redes',
      emojis: '📶🔒'
    },
    { 
      titulo: 'ACESSO BARRADO!', 
      texto: 'O ladrão levou seu aparelho, mas como você tinha uma senha forte de bloqueio na tela e biometria nos apps sensíveis, ele não obteve seus dados.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'internet',
      tema: 'Furto de Celular',
      emojis: '🔒👤'
    },
    { 
      titulo: 'CHECAGEM ESSENCIAL!', 
      texto: 'Um suposto gerente ligou informando um estorno, mas você manteve a calma, encerrou a chamada e conferiu os dados nos canais oficiais.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'internet',
      tema: 'Golpes: Não se Deixe Enganar',
      emojis: '📞🧐'
    },
    { 
      titulo: 'VISÃO DE LINCE!', 
      texto: 'Antes de pagar um boleto e de escanear um QR Code, você confirmou o nome e o CNPJ do beneficiário no seu app bancário.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'internet',
      tema: 'Golpes: Evite Fraudes',
      emojis: '👁️🔎'
    }
  ],
  trabalho: [
    { 
      titulo: 'ACESSO RESTRITO!', 
      texto: 'Você respeitou as regras corporativas usando a VPN para acessar documentos e utilizou apenas aplicativos aprovados pela empresa.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'trabalho',
      tema: 'Trabalho',
      emojis: '🛡️💻'
    },
    { 
      titulo: 'ESCUDO ATIVADO!', 
      texto: 'Você garantiu que o antivírus e o firewall pessoal estivessem sempre atualizados e blindou sua máquina contra ataques.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'trabalho',
      tema: 'Computadores',
      emojis: '🛡️🛡️'
    },
    { 
      titulo: 'ALERTA MÁXIMO!', 
      texto: 'Você desconfiou de um e-mail com anexo suspeito e checou com seu antivírus antes de abrir, evitando uma invasão.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'trabalho',
      tema: 'Códigos Maliciosos',
      emojis: '📎🔍'
    },
    { 
      titulo: 'SAÍDA ESTRATÉGICA!', 
      texto: 'Um desconhecido te adicionou em um grupo cheio de estranhos; você saiu imediatamente, não interagiu com ninguém e bloqueou o contato.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'trabalho',
      tema: 'Proteção de Dados',
      emojis: '🚶‍♂️🚫'
    },
    { 
      titulo: 'AÇÃO ANTI-CATÁSTROFE!', 
      texto: 'Uma grande empresa comunicou um vazamento e você não perdeu tempo: trocou a senha e acionou a verificação em duas etapas logo em seguida.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'trabalho',
      tema: 'Vazamento de Dados',
      emojis: '🔄🔑'
    },
    { 
      titulo: 'AÇÃO RÁPIDA!', 
      texto: 'Após perceber um pagamento fraudulento via PIX, você contestou a transferência pelo aplicativo acionando rapidamente o MED.', 
      passos: 2, 
      efeitoTexto: 'AVANCE +2 CASAS',
      categoria: 'trabalho',
      tema: 'Golpes: Caiu? Veja o que Fazer',
      emojis: '💸⚡'
    }
  ]
};

// Cartas Vermelhas Categorizadas
export const cartasVermelhasCategorizadas = {
  academico: [
    { 
      titulo: 'RECICLAGEM PERIGOSA!', 
      texto: 'Você usou a mesma senha em diversos lugares e ela vazou, colocando todas as suas contas em risco.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Nunca repita senhas, pois uma senha vazada pode dar acesso a várias contas e dispositivos.',
      categoria: 'academico',
      tema: 'Autenticação',
      emojis: '🔑⚠️'
    },
    { 
      titulo: 'ACIDENTE FATAL!', 
      texto: 'Você quebrou o celular ou o computador e perdeu todas as fotos e conversas, pois não deixou o backup automático ativado.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Ative o backup automático no seu aparelho. Acidentes e quebras acontecem do nada e a nuvem protege suas memórias.',
      categoria: 'academico',
      tema: 'Backup',
      emojis: '💥📱'
    },
    { 
      titulo: 'DISSEMINADOR!', 
      texto: 'Você repassou uma Fake News no grupo da família sem checar e contribuiu com a desinformação.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Verifique todo o conteúdo antes de repassar uma notícia; não se deixe levar pela emoção e, na dúvida, não compartilhe.',
      categoria: 'academico',
      tema: 'Boatos',
      emojis: '📢❌'
    },
    { 
      titulo: 'PROXIMIDADE PERIGOSA!', 
      texto: 'Você deixou o Bluetooth ligado sem necessidade e se expôs a pedidos de pareamento fraudulentos para furto de dados.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Reduza sua exposição desligando recursos de comunicação por proximidade (Bluetooth/NFC) que normalmente não usa.',
      categoria: 'academico',
      tema: 'Celulares e Tablets',
      emojis: '📶⚠️'
    },
    { 
      titulo: 'CADASTRO ABUSIVO!', 
      texto: 'Você colocou seus dados pessoais e confidenciais em um site qualquer só para ganhar um teste gratuito de jogo. O site vazou e expôs sua vida.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Só forneça dados obrigatórios em sites confiáveis. Evite colocar suas informações pessoais em qualquer página da internet apenas por impulsividade.',
      categoria: 'academico',
      tema: 'Privacidade',
      emojis: '🎮😈'
    },
    { 
      titulo: 'INVASÃO DE PERFIS!', 
      texto: 'Diversos perfis desconhecidos e esquisitos começaram a te seguir; você não se importou, mas mais tarde seus dados e fotos foram explorados em golpes.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'É muito importante checar quem te segue. Se notar contas fakes ou suspeitas te acompanhando, bloqueie e denuncie o perfil para se proteger.',
      categoria: 'academico',
      tema: 'Redes Sociais',
      emojis: '👥🕵️'
    }
  ],
  internet: [
    { 
      titulo: 'LIGAÇÃO FALSA!', 
      texto: 'Você recebeu uma ligação falsa do seu "banco" pedindo o código recebido via SMS e passou os dados.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Instituições financeiras nunca pedem senhas, tokens ou códigos por ligação ou mensagem. Se desconfiar, desligue na hora.',
      categoria: 'internet',
      tema: 'Banco via Internet',
      emojis: '📞🚨'
    },
    { 
      titulo: 'FALSO APLICATIVO!', 
      texto: 'Você fez compras em um aplicativo pirateado baixado por um link e os golpistas clonaram o seu cartão de crédito.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Acesse o site digitando o endereço diretamente no navegador e baixe o aplicativo legítimo apenas das lojas oficiais.',
      categoria: 'internet',
      tema: 'Comércio via Internet',
      emojis: '📲🏴‍☠️'
    },
    { 
      titulo: 'REDE ESCANCARADA!', 
      texto: 'Você nunca alterou a senha padrão do Wi-Fi e compartilha ela com qualquer pessoa; alguém mal-intencionado invadiu sua rede.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Altere a senha padrão do roteador e não compartilhe seu Wi-Fi com qualquer um. Se precisar dar acesso a visitas, ative a "rede para convidados".',
      categoria: 'internet',
      tema: 'Redes',
      emojis: '📶🔓'
    },
    { 
      titulo: 'SENHA NO BLOCO DE NOTAS!', 
      texto: 'Você guardou todas as senhas dos bancos no bloco de notas do celular roubado. Fizeram a limpa nas suas contas!', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Nunca guarde senhas escritas em aplicativos de notas ou e-mails. Use biometria ou recursos de bloqueio adicionais do sistema.',
      categoria: 'internet',
      tema: 'Furto de Celular',
      emojis: '📝🔓'
    },
    { 
      titulo: 'LÁBIA DIGITAL!', 
      texto: 'O golpista usou Engenharia Social para apelar aos seus sentimentos. Por desespero, você repassou o dinheiro sem pensar.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Golpistas criam histórias falsas e usam o senso de urgência ou medo. Antes de agir, fazer uma transferência ou passar dados, pare e pense.',
      categoria: 'internet',
      tema: 'Golpes: Não se Deixe Enganar',
      emojis: '🗣️😈'
    },
    { 
      titulo: 'O LINK DA "RECEITA"!', 
      texto: 'Você recebeu um SMS dizendo "Multa Pendente", se apavorou, acessou o link e caiu direto em uma página de Phishing.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Não acesse links recebidos por e-mail ou SMS sem avaliar. Verifique sempre o endereço do site (URL) na barra do navegador antes de interagir.',
      categoria: 'internet',
      tema: 'Golpes: Evite Fraudes',
      emojis: '💬🚨'
    }
  ],
  trabalho: [
    { 
      titulo: 'HISTÓRICO MANCHADO!', 
      texto: 'Você instalou um programa pirateado e acessou conteúdo não profissional no computador da empresa, contaminando a rede com um malware.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Tomar decisões ruins em computadores de trabalho prejudica a empresa e complica seu histórico. Use o computador corporativo estritamente para tarefas profissionais.',
      categoria: 'trabalho',
      tema: 'Trabalho',
      emojis: '💻🏴‍☠️'
    },
    { 
      titulo: 'VULNERABILIDADE EXPLORADA!', 
      texto: 'Você adiou as atualizações do sistema por muito tempo e um atacante aproveitou a brecha para invadir seu computador.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Mantenha o sistema, aplicativos e antivírus sempre atualizados. Ative as atualizações automáticas para fechar brechas de segurança.',
      categoria: 'trabalho',
      tema: 'Computadores',
      emojis: '🔄🚨'
    },
    { 
      titulo: 'ARQUIVO FATAL!', 
      texto: 'Você abriu um anexo duvidoo e ativou um Ransomware, que criptografou todas as suas fotos e dados.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Não clique em links suspeitos e use sempre um antivírus atualizado. O ransomware tranca seus arquivos e cobra um resgate para devolvê-los.',
      categoria: 'trabalho',
      tema: 'Códigos Maliciosos',
      emojis: '📎🏴‍☠️'
    },
    { 
      titulo: 'CLIQUE IMPULSIVO!', 
      texto: 'Você recebeu um e-mail com anexo suspeito de um remetente desconhecido e abriu na mesma hora, infectando sua máquina.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Não clique em links em e-mails desconhecidos e use o antivírus para checar qualquer arquivo antes de abri-lo.',
      categoria: 'trabalho',
      tema: 'Proteção de Dados',
      emojis: '🖱️💥'
    },
    { 
      titulo: 'IGNOROU A FRAUDE!', 
      texto: 'Você soube de um vazamento de dados que o afetava e não ligou. Um fraudador utilizou suas informações e pegou um empréstimo.', 
      passos: -3, 
      efeitoTexto: 'VOLTE -3 CASAS', 
      conselho: 'Caso receba a notícia de um vazamento que o afete, monitore sua vida financeira e score de crédito e troque as senhas de serviços expostos imediatamente.',
      categoria: 'trabalho',
      tema: 'Vazamento de Dados',
      emojis: '🧐💸'
    },
    { 
      titulo: 'DEMOROU DEMAIS!', 
      texto: 'Você percebeu o golpe no PIX, mas sentiu vergonha e demorou dois dias para avisar o banco. O dinheiro não voltou.', 
      passos: -2, 
      efeitoTexto: 'VOLTE -2 CASAS', 
      conselho: 'Agir rápido faz toda a diferença. Se cair em um golpe, corte o contato com o criminoso, junte as provas (prints) e conteste no banco na mesma hora.',
      categoria: 'trabalho',
      tema: 'Golpes: Caiu? Veja o que Fazer',
      emojis: '⏳💸'
    }
  ]
};

// Mantendo exportações planas para compatibilidade total com o Guia de Descobertas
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