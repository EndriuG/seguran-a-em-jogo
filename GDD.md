# Game Design Document (GDD) - Segurança em Jogo

Neste documento apresentamos as definições, mecânicas e a estrutura geral do jogo "Segurança em Jogo". O conteúdo foi organizado para apresentar a visão do projeto de forma clara, explicando desde o funcionamento básico até as escolhas de design.

## 1. Visão Geral do Projeto
Este projeto é um jogo de tabuleiro digital criado para ensinar conceitos de segurança digital e como se prevenir contra golpes na internet. A ideia é que o jogador participe de corridas em tabuleiros com diferentes temas, competindo contra bots (oponentes controlados pelo computador) enquanto aprende a identificar e desviar de armadilhas virtuais.

O grande diferencial do jogo é misturar educação e diversão de forma equilibrada. Para isso, o jogo usa situações reais que acontecem na transição para a vida adulta, como entrar na faculdade, arrumar o primeiro emprego e ter liberdade financeira. Essas situações viram regras e desafios dentro do jogo, como minijogos e consequências nas casas do tabuleiro, fazendo com que o aprendizado seja prático e faça sentido para quem está jogando.

O jogo foi pensado para rodar direto no navegador de internet (Web) e é voltado para jovens e adultos a partir dos 14 anos. A linguagem e a forma de jogar foram pensadas para serem o mais acessíveis e fáceis de entender possível.

## 2. Narrativa e Personagens
A história coloca o jogador no papel de um jovem (que ele mesmo escolhe como avatar) que está aprendendo a lidar com as novas responsabilidades da vida usando a internet. Durante essa jornada, o jogador não está sozinho: ele é acompanhado por Cody, um cachorro da raça Border Collie que age como um mentor e guardião digital. Cody está lá para ajudar o jogador a perceber e escapar das armadilhas criadas por CatWare, um gato cibernético malvado que representa os hackers e os golpes da internet.

O sistema de conversas do jogo é inspirado em "Visual Novels" (jogos focados em contar histórias com imagens). Os personagens aparecem nas laterais da tela, dentro de círculos. Cody e CatWare conversam por meio de balões de texto, enquanto o personagem do jogador não fala, mas mostra o que está sentindo através de expressões faciais na tela.

**A Dualidade dos Personagens: Cody vs. CatWare**
A escolha de colocar um cão de guarda como mentor e um gato vírus como vilão não foi por acaso. Essa rivalidade ajuda o jogador a aprender sem perceber e a se manter interessado no jogo. 

Na segurança da informação, assuntos como vírus e golpes podem parecer muito difíceis de entender. O jogo resolve isso dando um rosto e uma personalidade para a "Ameaça" (CatWare) e para a "Defesa" (Cody). CatWare não é só um obstáculo; ele mostra a malícia de quem quer roubar dados e dinheiro na vida real. Cody, por outro lado, mostra a importância de estar atento e ter boas práticas. O jogador aprende vendo as brigas entre os dois: o vilão tenta enganar e o mentor ensina como desarmar a armadilha. Isso torna o aprendizado natural, exigindo menos esforço mental porque o jogador recebe as informações através das emoções dos personagens, e não lendo textos longos e técnicos.

Além de ensinar, esses dois personagens ajudam a ditar o ritmo da partida. CatWare traz o desafio e a tensão com suas provocações e os bots que ele controla, o que é importante para que as vitórias tenham gosto de conquista. Para evitar que o jogador fique muito frustrado, Cody entra como um alívio, encorajando e ajudando a retomar o controle. O jogador também sabe na hora se foi bem ou mal pelas reações deles: se errar, o vilão comemora e o herói fica triste; se acertar, o vilão se irrita e o mentor festeja. 

**Cody, o Cão de Guarda Digital**
Na área de segurança de computadores, existem termos como "Watchdog" (cão de guarda) e "Sniffer" (farejador) para sistemas que encontram problemas. O Cody é literalmente o farejador de golpes do jogo. A raça Border Collie foi escolhida por ser considerada a mais inteligente do mundo, muito focada e rápida para resolver problemas, que é o que queremos que o jogador aprenda a fazer. Originalmente, esses cães guiam ovelhas e as protegem de predadores; no jogo, os predadores são os criminosos da internet, e o cachorro guia o jovem adulto por esse ambiente perigoso. Além disso, as pessoas aprendem melhor quando gostam de quem está ensinando. O cachorro cria uma conexão emocional, então quando o jogador erra e o cãozinho faz uma cara triste, a correção é recebida como um conselho amigável, e não como uma punição pesada.

Essa abordagem tem base em teorias famosas de aprendizado, que dizem que aprendemos melhor com uma linguagem mais informal e conversada, com um personagem nos guiando (Teoria do Aprendizado Multimídia), e que o jogo ensina melhor quando coloca as regras em ações e personagens em vez de textos difíceis (Aprendizado Tangencial).

## 3. Jogabilidade e Mecânicas Principais
Nesta seção abordamos como a partida funciona na prática, desde os objetivos básicos até as mecânicas mais complexas de dificuldade. O jogo funciona como uma corrida de tabuleiro onde o jogador rola dados e participa de minijogos de conhecimento.

O caminho do tabuleiro é único e linear até a linha de chegada. Durante o trajeto, os jogadores vão cair em casas especiais. Essas casas só ativam seus efeitos depois que o movimento acaba (não acontecem várias coisas ao mesmo tempo). As casas vermelhas são os golpes virtuais que fazem o jogador perder progresso. As casas verdes são boas práticas de segurança que ajudam a avançar mais rápido. Por fim, as casas amarelas (ou laranjas) iniciam os minijogos que testam o que o jogador aprendeu; ir bem nesses joguinhos dá recompensas, e ir mal traz punições. 

**Objetivo, Desafio e Recompensa**
De forma resumida, o jogador tem o **objetivo** de sobreviver às armadilhas da internet e terminar a corrida pelo menos em primeiro ou segundo lugar, condição necessária para desbloquear o próximo nível. O **desafio** está em evitar as casas que dão penalidades, lidar com os ataques dos bots e vencer minijogos que vão ficando mais difíceis com o tempo. A **recompensa** pelo esforço é liberar novas fases, completar uma enciclopédia dentro do jogo com tudo o que foi aprendido e avançar na história.

**Os Oponentes (A Botnet do CatWare)**
Os adversários na corrida são controlados pelo computador e fazem parte da história: são robôs (bots) criados pelo vilão CatWare para fingir que são humanos. Um detalhe legal e educativo é que os nomes deles usam técnicas reais de criminosos para enganar as pessoas, como trocar letras por números (leetspeak). Então, em vez de se chamarem "João", "Maria" e "Carlos", os nomes são "J0a0_99", "M4ri4" e "C4rl0s". Isso já treina o olho do jogador para perceber coisas falsas de forma sutil. O jogo é justo: os bots também caem nas armadilhas, sofrem consequências e podem atrapalhar uns aos outros, mas eles também vão ficando melhores e mais precisos nos minijogos nas fases mais avançadas.

**Dificuldade Progressiva**
Para garantir que o jogo não fique chato nem muito frustrante, o desafio aumenta aos poucos conforme o jogador avança pelos quatro tabuleiros. Isso acontece de três formas:

1. **Escalonamento de Ameaças (O "Nível de Malícia"):** Nos minijogos iniciais, os golpes que o jogador precisa identificar são bem óbvios. Mais para frente, eles passam a exigir muito mais atenção aos detalhes. Isso acompanha a evolução do jogador e força um olhar crítico mais aguçado para não deixar a partida entediante.
2. **Gerenciamento de Risco (Medidor de Segurança Digital):** A partir do segundo tabuleiro, o jogo introduz uma mecânica que funciona como uma barra de vida (vai de 10 a 0). Quando o jogador cai em armadilhas vermelhas (-2), perde em minijogos (-3) ou cai em casas brancas (-1), essa barra diminui. Cair em casas verdes recupera a barra (+1). Se chegar a zero, ocorre um grande "Vazamento de Dados", e o jogador recua muitas casas de uma vez, simulando um ataque hacker bem-sucedido. Para recuperar essa barra sem depender das casas verdes, o jogador pode jogar com cuidado: em seu turno, em vez de rolar o dado normal de 6 lados (D6), ele pode escolher rolar um dado de 4 lados (D4), avançando menos casas, mas aumentando sua barra de segurança no valor tirado no dado. Os bots sempre jogam o D6. Isso ensina que grandes desastres na internet são fruto de pequenos descuidos acumulados, forçando o jogador a gerenciar os riscos de suas ações de forma intuitiva.
3. **Ajuda do Cody:** Para não deixar a pressão insuportável nos níveis mais difíceis, o jogador pode contar com uma intervenção de emergência. Ele pode clicar no mascote (limitado a uma vez na fase 3 e duas na fase 4) para ganhar duas cartas de ajuda: uma que o avança 5 casas e outra que recupera 5 pontos de segurança digital. Isso dá ao jogador a sensação de agência e controle sobre a situação, quebrando sequências de muito azar e aliviando a frustração.

## 4. Os Minijogos
Os minijogos são os testes práticos de conhecimento que acontecem durante a corrida, ativados quando alguém cai numa casa amarela/laranja. Para garantir o desafio, eles sempre embaralham as respostas e a posição dos botões na tela, obrigando o jogador a ler as opções em vez de apenas decorar onde clicar.

Existem diferentes formatos de desafio:
*   **Quiz Clássico:** Uma pergunta teórica ou de situação-problema sobre segurança digital com quatro opções, onde o jogador precisa achar a única alternativa certa.
*   **Radar de Links e E-mails:** O jogador lê um texto dizendo que vai acessar um site de banco, loja ou rede social e precisa analisar quatro opções de links ou endereços de e-mails para achar erros sutis típicos de golpistas, como letras trocadas (ex: itaau.com.br).
*   **O Mestre das Senhas:** O jogo mostra algumas opções de senhas e pede para o jogador escolher a mais forte (ou a mais fraca), analisando tamanho e o uso de letras, números e caracteres especiais.
*   **Jogo de Associações:** Como um jogo da memória ou de ligar os pontos, onde o jogador possui um número limitado de tentativas para virar cartas e encontrar os pares correspondentes que ligam um problema à sua solução (por exemplo, parear "Ransomware" com "Fazer Backup Regular").
*   **Verdadeiro ou Falso (Time Attack):** Uma bateria rápida de quatro afirmações onde o jogador precisa dizer se cada uma é verdadeira ou falsa com um cronômetro rodando, simulando a urgência de decisões na internet. É preciso acertar no mínimo três para passar no minijogo e ganhar a recompensa. Ao final, o jogo exibe um resumo com as respostas corretas.

**Mecânica de Colecionismo: O Guia de Descobertas**
Tudo o que o jogador vivencia no tabuleiro, como os golpes novos e as boas práticas, é registrado em uma galeria no menu do jogo chamada "Guia de Descobertas". Quando o jogador encontra um evento inédito, ele recebe um aviso visual de "NOVO!" na tela. Como a corrida tem um ritmo mais acelerado, o jogador pode não conseguir absorver tudo na hora. Esse guia permite que ele consulte e estude os textos e artes com calma, no seu próprio ritmo, assimilando o aprendizado. Ver a coleção incompleta também motiva o jogador a iniciar novas partidas e tentar caminhos diferentes para revelar todas as cartas de eventos do jogo.

## 5. Level Design (Progressão de Tabuleiros)
O jogo é estruturado em 4 fases temáticas. A cada novo nível, surgem novas mecânicas e a dificuldade aumenta, alterando o número de casas, o posicionamento das armadilhas e a agressividade dos bots.
*   **Nível 1 - Acadêmico (Fácil):** Traz os golpes mais comuns do dia a dia e situações ambientadas no contexto de escola e faculdade.
*   **Nível 2 - Internet (Difícil):** Aborda ameaças mais vastas e situações gerais, englobando compras em lojas virtuais e problemas em redes sociais.
*   **Nível 3 - Trabalho (Médio - Focado em complexidade):** Foca em responsabilidades do mundo adulto corporativo, como e-mails de trabalho, contas e segurança no ambiente profissional.
*   **Nível 4 - O Desafio Final (Muito Difícil):** O embate definitivo contra CatWare. Este tabuleiro engloba todos os temas anteriores ao mesmo tempo, exigindo do jogador tudo o que ele aprendeu.

## 6. Interface e Experiência do Usuário (UI/UX)
A navegação e os visuais do jogo foram desenhados para serem acolhedores. O fluxo começa no botão "Iniciar Jogo", seguido por uma animação de introdução (que pode ser pulada nos acessos futuros), levando ao Menu de Preparação. Nos acessos seguintes, o progresso já está salvo e o jogador pode pular direto para a preparação.

No **Menu de Preparação**, o jogador atua como em um "Hub", onde pode escolher seu avatar, selecionar qual tabuleiro quer jogar, consultar o manual de regras e acessar o Guia de Descobertas.

Durante a partida, a **tela do tabuleiro (HUD)** é bastante informativa. Ela exibe a ordem de quem vai jogar, a posição atual na corrida, e a importante barra de segurança digital (do nível 2 em diante). Nela também ficam os botões para rolar os diferentes dados, chamar a ajuda do Cody e ler regras. Os minijogos e as consequências das casas aparecem em painéis sobrepostos (pop-ups) para garantir o foco da leitura.

## 7. Arte, Estética e Som
A direção de arte aposta em gráficos 2D em estilo flat design 2.0 e cartoon, resultando em visuais bem amigáveis e expressivos. As cartas e os elementos da interface usam cantos arredondados, o que torna a visualização mais leve e confortável. A cor predominante da interface é o azul, uma cor que transmite as ideias de tecnologia e confiança/segurança. O som acompanha o mesmo conceito: as músicas e os efeitos sonoros trazem uma pegada eletrônica e indie, criando um ambiente divertido que lembra o universo digital.

## 8. Desfecho (Endgame)
Ao finalizar com sucesso o desafiador Nível 4, o jogador recebe um "Certificado de Segurança Digital" virtual entregue pelo Cody, simbolizando que os conhecimentos propostos foram realmente adquiridos.

A história termina com uma moral muito realista: o vilão CatWare é derrotado na corrida, mas quebra a quarta parede falando diretamente com o jogador para avisar que, no mundo real lá fora, ele vai continuar inventando novos golpes o tempo todo. Cody então encerra a narrativa reforçando que a segurança digital não é algo com uma linha de chegada, mas sim um processo constante de atenção e cuidado ao longo da vida.

## 9. Arquitetura Técnica (Programação)
A fundação do jogo foi construída com tecnologias web modernas. O desenvolvimento utilizou JavaScript, React, HTML, CSS, a biblioteca Phaser para a parte gráfica do jogo e o Vite como ferramenta de construção. A hospedagem do projeto é voltada para plataformas como Vercel ou GitHub Pages.

Os sistemas principais que fazem o jogo funcionar incluem o gerenciamento dos turnos e do tabuleiro, um sistema aleatório equilibrado para a rolagem dos dados e sorteio dos minijogos (para manter o frescor de cada partida), e a gravação do progresso e da enciclopédia direto no navegador do jogador usando o Local Storage.
