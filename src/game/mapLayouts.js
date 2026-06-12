const gerarMapaAcademico = () => {
  const layout = [
    'inicio', 'branco', 'verde', 'branco', 'laranja', 'branco', 'branco', 'vermelho', 'branco', 'branco',
    'verde', 'branco', 'branco', 'vermelho', 'laranja', 'branco', 'verde', 'branco', 'vermelho', 'laranja', 'branco',
    'branco', 'vermelho', 'branco', 'verde', 'vermelho', 'laranja', 'vermelho', 'branco', 'laranja', 'vermelho', 'fim'
  ];
  let currentX = 90, currentY = 600, direcaoX = 1;
  const passoX = 110, passoY = 110;
  const casas = [];
  layout.forEach((tipo, index) => {
    casas.push({ x: currentX, y: currentY, tipo: tipo });
    if (index < 9) currentX += passoX;
    else if (index < 11) currentY -= passoY;
    else if (index < 20) currentX -= passoX;
    else if (index < 22) currentY -= passoY;
    else if (index < 31) currentX += passoX;
  });
  return casas;
};

const gerarMapaInternetSnake = () => {
  const layout = [
    'inicio', 'branco', 'verde', 'branco', 'laranja', 'branco', 'vermelho', 'verde', 'branco', 'vermelho', 'laranja',
    'branco', 'verde', 'vermelho', 'laranja', 'branco', 'verde', 'branco', 'vermelho', 'laranja', 'branco',
    'verde', 'vermelho', 'laranja', 'branco', 'verde', 'branco', 'vermelho', 'laranja', 'branco', 'verde',
    'branco', 'vermelho', 'branco', 'fim'
  ];
  let currentX = 90, currentY = 630;
  const passoX = 100, passoY = 100;
  const casas = [];
  layout.forEach((tipo, index) => {
    casas.push({ x: currentX, y: currentY, tipo: tipo });
    if (index < 2) currentX += passoX; else if (index < 4) currentY -= passoY; else if (index < 6) currentX -= passoX;
    else if (index < 9) currentY -= passoY; else if (index < 13) currentX += passoX; else if (index < 18) currentY += passoY;
    else if (index < 23) currentX += passoX; else if (index < 25) currentY -= passoY; else if (index < 28) currentX -= passoX;
    else if (index < 31) currentY -= passoY; else if (index < 34) currentX += passoX;
  });
  return casas;
};

const gerarMapaTrabalhoOndas = () => {
  const layout = [
    'inicio', 'branco', 'verde', 'branco', 'vermelho', 'laranja', 'branco', 'verde',
    'branco', 'vermelho', 'laranja', 'branco', 'verde', 'branco', 'laranja',
    'vermelho', 'branco', 'verde', 'branco', 'laranja', 'branco', 'vermelho',
    'branco', 'verde', 'laranja', 'branco', 'vermelho', 'branco', 'verde',
    'laranja', 'branco', 'vermelho', 'branco', 'verde', 'laranja', 'branco',
    'vermelho', 'branco', 'verde', 'fim'
  ];
  let currentX = 90, currentY = 630;
  const passoX = 100, passoY = 100;
  const casas = [];
  layout.forEach((tipo, index) => {
    casas.push({ x: currentX, y: currentY, tipo: tipo });
    if (index < 5) currentY -= passoY; else if (index < 7) currentX += passoX; else if (index < 12) currentY += passoY;
    else if (index < 14) currentX += passoX; else if (index < 19) currentY -= passoY; else if (index < 21) currentX += passoX;
    else if (index < 26) currentY += passoY; else if (index < 28) currentX += passoX; else if (index < 33) currentY -= passoY;
    else if (index < 35) currentX += passoX; else if (index < 39) currentY += passoY;
  });
  return casas;
};

const gerarMapaDesafioFinal = () => {
  const layout = [
    'inicio', 'branco', 'verde', 'branco', 'vermelho', 'laranja', 'branco', 'verde', 'branco', 'vermelho',
    'laranja', 'branco', 'verde', 'vermelho', 'laranja', 'branco', 'verde', 'branco', 'vermelho', 'laranja',
    'branco', 'verde', 'branco', 'vermelho', 'laranja', 'branco', 'verde', 'branco', 'vermelho', 'laranja',
    'branco', 'verde', 'branco', 'vermelho', 'laranja', 'branco', 'verde', 'branco', 'vermelho', 'laranja',
    'branco', 'verde', 'branco', 'vermelho', 'fim'
  ];
  let currentX = 90, currentY = 680;
  const passoX = 100, passoY = 100;
  const casas = [];
  layout.forEach((tipo, index) => {
    casas.push({ x: currentX, y: currentY, tipo: tipo });
    if (index < 4) currentX += passoX; else if (index < 6) currentY -= passoY; else if (index < 10) currentX += passoX;
    else if (index < 12) currentY += passoY; else if (index < 14) currentX += passoX; else if (index < 18) currentY -= passoY;
    else if (index < 26) currentX -= passoX; else if (index < 28) currentY += passoY; else if (index < 30) currentX -= passoX;
    else if (index < 34) currentY -= passoY; else if (index < 44) currentX += passoX;
  });
  return casas;
};

export const MAPAS = {
  1: {
    id: 1, nome: "Nível 1 - Acadêmico", tema: "Autenticação, Backup, Boatos, Celulares e Tablets, Privacidade, Redes Sociais", fundoCor: '#2e377f', tamanhoCasa: 110, casas: gerarMapaAcademico(),
    probabilidades: { facil: 100, medio: 0, dificil: 0 }
  },
  2: {
    id: 2, nome: "Nível 2 - Internet", tema: "Banco via Internet, Comércio via Internet, Redes, Furto de Celular, Golpes: Não se Deixe Enganar, Golpes: Evite Fraudes", fundoCor: '#2e377f', tamanhoCasa: 100, casas: gerarMapaInternetSnake(),
    probabilidades: { facil: 40, medio: 60, dificil: 0 }
  },
  3: {
    id: 3, nome: "Nível 3 - Trabalho", tema: "Trabalho, Computadores, Códigos Maliciosos, Proteção de Dados, Vazamento de Dados, Golpes: Caiu? Veja o que Fazer", fundoCor: '#2e377f', tamanhoCasa: 100, casas: gerarMapaTrabalhoOndas(),
    probabilidades: { facil: 0, medio: 50, dificil: 50 }
  },
  4: {
    id: 4, nome: "Nível 4 - O Desafio Final", tema: "Todos os Temas da Cartilha (Privacidade, Autenticação, Golpes, etc.)", fundoCor: '#2e377f', tamanhoCasa: 100, casas: gerarMapaDesafioFinal(),
    probabilidades: { facil: 0, medio: 25, dificil: 75 }
  }
};