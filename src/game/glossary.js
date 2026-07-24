// =========================================================================
// GLOSSÁRIO DE TERMOS TÉCNICOS E EM INGLÊS
// =========================================================================
// Cada termo possui uma explicação curta exibida via tooltip ao passar o mouse.
// A função renderTextWithTooltips() processa strings e retorna JSX com destaques.

import React from 'react';

/**
 * Dicionário de termos técnicos / em inglês usados nos textos do jogo.
 * Chave: termo em minúsculas (para busca case-insensitive).
 * Valor: explicação curta para o tooltip.
 */
const GLOSSARIO = {
  'backup': 'Cópia de segurança dos seus dados',
  'wi-fi': 'Rede sem fio para acessar a internet',
  'login': 'Dados de acesso a uma conta (usuário e senha)',
  'logout': 'Sair de uma conta ou sessão',
  'link': 'Endereço que leva a uma página na internet',
  'malware': 'Software malicioso que danifica ou invade dispositivos',
  'ransomware': 'Vírus que sequestra seus dados e pede resgate',
  'phishing': 'Golpe que imita sites ou mensagens reais para roubar dados',
  'scareware': 'Software que assusta o usuário com alertas falsos',
  'deepfake': 'Vídeo ou imagem falsa criada por inteligência artificial',
  'deepfakes': 'Vídeos ou imagens falsas criadas por inteligência artificial',
  'fake news': 'Notícia falsa espalhada para enganar pessoas',
  'vpn': 'Rede privada que protege sua conexão na internet',
  'qr code': 'Código visual que pode ser escaneado pelo celular',
  'bluetooth': 'Tecnologia de conexão sem fio de curto alcance',
  'nfc': 'Comunicação por proximidade entre dispositivos',
  'wpa2/wpa3': 'Padrões de criptografia que protegem redes Wi-Fi',
  'hacker': 'Pessoa que explora falhas em sistemas digitais',
  'usb': 'Porta e conector para conectar dispositivos',
  'baiting': 'Técnica de golpe que usa iscas para atrair vítimas',
  'pdf': 'Formato de arquivo de documento digital',
  'sms': 'Mensagem curta de texto enviada pelo celular',
  'url': 'Endereço de um site na internet',
  'cnpj': 'Número de registro de uma empresa no Brasil',
  'pix': 'Sistema de pagamento instantâneo brasileiro',
  'med': 'Mecanismo Especial de Devolução do PIX',
  'e-mail': 'Correio eletrônico digital',
  'whatsapp': 'Aplicativo de mensagens instantâneas',
  'moodle': 'Plataforma online de ensino e aprendizagem',
  'procon': 'Órgão de defesa do consumidor',
  'id': 'Identificação digital de uma conta',
  '4g': 'Rede móvel de internet de alta velocidade',
  'ia': 'Inteligência Artificial',
  'score': 'Pontuação ou classificação',
  'tokens': 'Códigos temporários de verificação de segurança',
  'biometria': 'Autenticação por impressão digital ou reconhecimento facial',
  'antivírus': 'Programa que protege contra vírus e malwares',
  'criptografia': 'Técnica que codifica dados para protegê-los',
  'firewall': 'Sistema que filtra e bloqueia acessos não autorizados',
  'prints': 'Capturas de tela do celular ou computador',
  'app': 'Aplicativo de celular',
  'bots': 'Programas que simulam ações humanas automaticamente',
  'fakes': 'Perfis ou contas falsas na internet',
  'apps': 'Aplicativos de celular',
};

/**
 * Constrói uma regex que detecta todos os termos do glossário.
 * Ordena do maior para o menor para priorizar termos compostos (ex: "Fake News" antes de "News").
 * Usa word-boundary (\b) para evitar match parcial.
 */
const buildGlossaryRegex = () => {
  const termos = Object.keys(GLOSSARIO).sort((a, b) => b.length - a.length);
  // Escape special regex characters in terms
  const escaped = termos.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');
};

const GLOSSARY_REGEX = buildGlossaryRegex();

/**
 * Recebe uma string de texto e retorna um array de fragmentos React.
 * Termos do glossário são envolvidos em <span> com tooltip CSS.
 * Strings normais são mantidas como texto puro.
 * 
 * @param {string} texto - O texto a ser processado
 * @returns {React.ReactNode} - Array de fragmentos React ou string original se não houver match
 */
export function renderTextWithTooltips(texto) {
  if (!texto || typeof texto !== 'string') return texto;

  const partes = [];
  let lastIndex = 0;
  let match;

  // Reset regex lastIndex for global search
  GLOSSARY_REGEX.lastIndex = 0;

  while ((match = GLOSSARY_REGEX.exec(texto)) !== null) {
    const termoOriginal = match[0]; // preserva capitalização original
    const termoKey = termoOriginal.toLowerCase();
    const explicacao = GLOSSARIO[termoKey];

    if (!explicacao) continue;

    // Adiciona texto antes do match
    if (match.index > lastIndex) {
      partes.push(texto.slice(lastIndex, match.index));
    }

    // Adiciona o termo com tooltip
    partes.push(
      React.createElement('span', {
        key: `glossary-${match.index}`,
        className: 'glossary-term',
        'data-tooltip': explicacao
      }, termoOriginal)
    );

    lastIndex = match.index + termoOriginal.length;
  }

  // Se não houve match algum, retorna o texto original (string pura)
  if (partes.length === 0) return texto;

  // Adiciona o texto restante após o último match
  if (lastIndex < texto.length) {
    partes.push(texto.slice(lastIndex));
  }

  return partes;
}

export default GLOSSARIO;
