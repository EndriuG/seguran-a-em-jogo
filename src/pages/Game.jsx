import { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import * as Phaser from 'phaser';
import config from '../game/config';
import { playBGM, stopBGM, crossfadeBGM, playOverlayBGM, stopOverlayBGM, duckBGM, unduckBGM, playSFX, playSFXWithFadeOut, stopSFX, getCurrentBGMKey, getBGMVolume } from '../audio/audioManager';
import VolumeControl from '../components/VolumeControl';

import { bancoCartasRecompensa, bancoCasasVerdes, bancoCasasVermelhas, cartasVerdesCategorizadas, cartasVermelhasCategorizadas } from '../game/gameData';
import { MAPAS } from '../game/mapLayouts';
import { bancoQuiz, bancoMemoria, bancoVerdadeiroFalso } from '../game/minigamesData';
import { renderTextWithTooltips } from '../game/glossary';

import VictoryScreen from '../components/VictoryScreen';
import MinigameModal from '../components/MinigameModal';
import StoryIntroModal from '../components/StoryIntroModal';
import HUDLateral from '../components/HUDLateral';
import PainelAcoes from '../components/PainelAcoes';
import RegrasModal from '../components/RegrasModal';
import CodyHelpModal from '../components/CodyHelpModal';

import imgP0N from '../assets/player_masc_1_neutro.png';
import imgP0F from '../assets/player_masc_1_feliz.png';
import imgP0T from '../assets/player_masc_1_triste.png';
import imgP1N from '../assets/player_fem_1_neutro.png';
import imgP1F from '../assets/player_fem_1_feliz.png';
import imgP1T from '../assets/player_fem_1_triste.png';
import imgP2N from '../assets/player_masc_2_neutro.png';
import imgP2F from '../assets/player_masc_2_feliz.png';
import imgP2T from '../assets/player_masc_2_triste.png';
import imgP3N from '../assets/player_fem_2_neutro.png';
import imgP3F from '../assets/player_fem_2_feliz.png';
import imgP3T from '../assets/player_fem_2_triste.png';

import imgFase1 from '../assets/arte_fase_1.png';
import imgFase2 from '../assets/arte_fase_2.png';
import imgFase3 from '../assets/arte_fase_3.png';
import imgFase4 from '../assets/arte_fase_4.png';

import imgCodyFeliz from '../assets/cody_feliz.png';
import imgCodyTriste from '../assets/cody_triste.png';
import imgCatwareFeliz from '../assets/catware_feliz.png';
import imgCatwareTriste from '../assets/catware_triste.png';

const ARTES_FASES = [imgFase1, imgFase2, imgFase3, imgFase4];

const AVATARS = [
  { n: imgP0N, f: imgP0F, t: imgP0T }, { n: imgP1N, f: imgP1F, t: imgP1T },
  { n: imgP2N, f: imgP2F, t: imgP2T }, { n: imgP3N, f: imgP3F, t: imgP3T },
];

const CORES_JOGADORES = ['#00A8FF', '#E74C3C', '#00C853', '#FFB300'];
const NOMES_BOTS_FAKE = ['M4R1A', 'J040_99', 'C4RL0S'];

const sortearCartasComPeso = (pool, quantidade) => {
  const selecionadas = [];
  const poolDisponivel = [...pool];

  for (let s = 0; s < quantidade; s++) {
    if (poolDisponivel.length === 0) break;

    const somaPesos = poolDisponivel.reduce((acc, c) => acc + (c.peso || 100), 0);
    let rand = Math.random() * somaPesos;

    let indexSelecionado = 0;
    for (let i = 0; i < poolDisponivel.length; i++) {
      rand -= (poolDisponivel[i].peso || 100);
      if (rand <= 0) {
        indexSelecionado = i;
        break;
      }
    }

    selecionadas.push(poolDisponivel[indexSelecionado]);
    poolDisponivel.splice(indexSelecionado, 1);
  }

  return selecionadas;
};

export default function Game() {
  const navigate = useNavigate();
  const location = useLocation();
  const gameRef = useRef(null);

  // Salva no localStorage caso location.state exista para suportar reloads (F5)
  if (location.state?.jogadorAvatar !== undefined) {
    localStorage.setItem('savedAvatarJogador', location.state.jogadorAvatar.toString());
  }
  if (location.state?.jogadorNome) {
    localStorage.setItem('savedNomeJogador', location.state.jogadorNome);
  }
  if (location.state?.tabuleiro?.id) {
    localStorage.setItem('currentTabuleiroId', location.state.tabuleiro.id.toString());
    localStorage.setItem('codyHelpUsedCards', JSON.stringify([])); // Reseta ao iniciar uma nova partida
  }
  if (location.state?.tabuleiro?.nome) {
    localStorage.setItem('currentTabuleiroNome', location.state.tabuleiro.nome);
  }

  const [playerMap] = useState(() => {
    const chosen = location.state?.jogadorAvatar !== undefined
      ? location.state.jogadorAvatar
      : parseInt(localStorage.getItem('savedAvatarJogador') || '0', 10);
    const others = [0, 1, 2, 3].filter(i => i !== chosen);
    return [chosen, others[0], others[1], others[2]];
  });

  const nomeHumano = (location.state?.jogadorNome || localStorage.getItem('savedNomeJogador') || "JOGADOR").toUpperCase();
  const mappedAvatars = playerMap.map(idx => AVATARS[idx]);
  const botsAvataresImgs = [mappedAvatars[1].n, mappedAvatars[2].n, mappedAvatars[3].n];

  const tabuleiroId = location.state?.tabuleiro?.id
    ? location.state.tabuleiro.id
    : parseInt(localStorage.getItem('currentTabuleiroId') || '1', 10);
  const tabuleiroNomeCompleto = location.state?.tabuleiro?.nome
    ? location.state.tabuleiro.nome
    : (localStorage.getItem('currentTabuleiroNome') || "Nível 1 - Acadêmico");
  window.mapaSelecionado = tabuleiroId;
  window.playerAvatarMap = playerMap;

  const totalCasasMapa = MAPAS[tabuleiroId].casas.length - 1;

  const [isEnteringGame, setIsEnteringGame] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsEnteringGame(false), 2000);
    return () => clearTimeout(t);
  }, []);

  const [mostrarStoryIntro, setMostrarStoryIntro] = useState(true);
  const [mostrarBannerRodada, setMostrarBannerRodada] = useState(false);
  const [bannerOpacity, setBannerOpacity] = useState(0);
  const [vazamentoOpacity, setVazamentoOpacity] = useState(0);
  const [eventoOpacity, setEventoOpacity] = useState(0);
  const isGamePausado = mostrarStoryIntro || mostrarBannerRodada;

  const [rodadaAtual, setRodadaAtual] = useState(1);
  const [turnoAtual, setTurnoAtual] = useState(1);

  const [isRolling, setIsRolling] = useState(false);
  const [dadoSelecionado, setDadoSelecionado] = useState(null);
  const [dadoVisual, setDadoVisual] = useState({ ativo: false, tipo: 6, numero: 1, jogadorNome: "", jogadorIndex: 0, finalizado: false });
  const [contagemVF, setContagemVF] = useState(0);
  const [textoDado, setTextoDado] = useState("Sua Vez! Escolha o dado.");

  const [minigameAberto, setMinigameAberto] = useState(false);
  const [jogadorAtivo, setJogadorAtivo] = useState(0);
  const [faseMinigame, setFaseMinigame] = useState('fechado');
  const [estadoResposta, setEstadoResposta] = useState('neutro');
  const [estiloModal, setEstiloModal] = useState({ opacity: 0, transform: 'scale(0.8)' });
  const [tempoRestante, setTempoRestante] = useState(30);

  const [anguloPonteiro, setAnguloPonteiro] = useState(0);
  const [probabilidadeBot, setProbabilidadeBot] = useState(50);

  const [cartasSorteadas, setCartasSorteadas] = useState([]);
  const [cartaAtivaIndex, setCartaAtivaIndex] = useState(null);

  const [tipoMinigameAtual, setTipoMinigameAtual] = useState('quiz');
  const [dificuldadeAtual, setDificuldadeAtual] = useState('facil');
  const [categoriaAtual, setCategoriaAtual] = useState('academico');
  const [perguntaAtual, setPerguntaAtual] = useState(null);
  const [opcoesEmbaralhadas, setOpcoesEmbaralhadas] = useState([]);

  const [cartasMemoria, setCartasMemoria] = useState([]);
  const [indicesVirados, setIndicesVirados] = useState([]);
  const [paresEncontrados, setParesEncontrados] = useState([]);
  const [cartasReveladas, setCartasReveladas] = useState([]);
  const [tentativasMemoria, setTentativasMemoria] = useState(0);
  const [bloquearCliqueMemoria, setBloquearCliqueMemoria] = useState(false);

  const [perguntasVF, setPerguntasVF] = useState([]);
  const [indicePerguntaVF, setIndicePerguntaVF] = useState(0);
  const [respostasJogadorVF, setRespostasJogadorVF] = useState([]);
  const [metaVF, setMetaVF] = useState(2);
  const [totalVF, setTotalVF] = useState(3);

  const [isModoTeste, setIsModoTeste] = useState(false);

  const [eventoCasaAberto, setEventoCasaAberto] = useState(false);
  const [tipoEvento, setTipoEvento] = useState('');
  const [cartaEventoAtual, setCartaEventoAtual] = useState(null);
  const [eventoCasaTimer, setEventoCasaTimer] = useState(20);
  const [podeContinuarEvento, setPodeContinuarEvento] = useState(false);
  const [isNovaDescoberta, setIsNovaDescoberta] = useState(false);

  const [mostrarConfirmacaoSair, setMostrarConfirmacaoSair] = useState(false);

  // =========================================================================
  // SISTEMA DE SEGURANÇA DIGITAL
  // =========================================================================
  const isSegurancaAtiva = tabuleiroId >= 2;
  const [seguranca, setSeguranca] = useState([10, 10, 10, 10]);
  const segurancaRef = useRef([10, 10, 10, 10]);
  const isResolvingBreachRef = useRef(false);
  const isMovimentoDeEfeitoRef = useRef(false);
  const [mostrarAlertaVazamento, setMostrarAlertaVazamento] = useState(null);

  const [mostrarRegras, setMostrarRegras] = useState(false);
  const [codyHelpAberto, setCodyHelpAberto] = useState(false);
  const [codyHelpUses, setCodyHelpUses] = useState(() => {
    if (tabuleiroId === 3) return 1;
    if (tabuleiroId === 4) return 2;
    return 0;
  });
  const [codyHelpUsedCards, setCodyHelpUsedCards] = useState(() => {
    return JSON.parse(localStorage.getItem('codyHelpUsedCards') || '[]');
  });

  useEffect(() => {
    localStorage.setItem('codyHelpUsedCards', JSON.stringify(codyHelpUsedCards));
  }, [codyHelpUsedCards]);

  const isCodyExtraMoveRef = useRef(false);
  const ultimoMinigameRef = useRef(null);

  const aumentarSeguranca = (jogadorIndex, valorAdicional) => {
    if (!isSegurancaAtiva) return;
    segurancaRef.current[jogadorIndex] = Math.min(10, segurancaRef.current[jogadorIndex] + Math.abs(valorAdicional));
    setSeguranca([...segurancaRef.current]);
  };

  const reduzirSeguranca = (jogadorIndex, valorReducao) => {
    if (!isSegurancaAtiva) return;
    segurancaRef.current[jogadorIndex] = Math.max(0, segurancaRef.current[jogadorIndex] - Math.abs(valorReducao));
    setSeguranca([...segurancaRef.current]);
  };

  const loopSize = tabuleiroId === 1 ? 3 : 4;
  const rodadaFase = ((rodadaAtual - 1) % loopSize) + 1;
  const rodadasParaGlobal = loopSize - rodadaFase;
  const isRodadaGlobal = rodadaAtual % loopSize === 0;

  const isPhaserAnimatingRef = useRef(false);
  const isGameOverRef = useRef(false);

  const [posicoesJogadores, setPosicoesJogadores] = useState([0, 0, 0, 0]);
  const posicoesJogadoresRef = useRef([0, 0, 0, 0]);
  const turnoAtualRef = useRef(1);

  const [faseVitoria, setFaseVitoria] = useState('fechado');
  const [estatisticas, setEstatisticas] = useState({ laranjaAcertos: 0, laranjaErros: 0, verdes: 0, vermelhas: 0 });

  const getNomeJogadorOuBot = (id) => {
    if (id === 0) return nomeHumano;
    return NOMES_BOTS_FAKE[id - 1] || `BOT ${id}`;
  };

  const embaralharOpcoes = (perguntaOriginal) => {
    let opcoesComMapeamento = perguntaOriginal.opcoes.map((texto, index) => ({ texto: texto, isCorreta: index === perguntaOriginal.respostaCorreta }));
    for (let i = opcoesComMapeamento.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opcoesComMapeamento[i], opcoesComMapeamento[j]] = [opcoesComMapeamento[j], opcoesComMapeamento[i]];
    }
    return opcoesComMapeamento;
  };

  // CORREÇÃO DO PLACAR: Declaração global antes do useEffect e const
  const processarPlacar = () => {
    const dados = posicoesJogadores.map((pos, id) => ({ id, pos }));
    dados.sort((a, b) => { if (b.pos !== a.pos) return b.pos - a.pos; return a.id - b.id; });
    dados.forEach((p, index) => { if (index > 0 && p.pos === dados[index - 1].pos) p.rank = dados[index - 1].rank; else p.rank = index + 1; });
    const rankMaximo = Math.max(...dados.map(d => d.rank));
    dados.forEach(p => {
      p.casasFaltam = totalCasasMapa - p.pos;
      p.isTurno = turnoAtual === (p.id + 1);
      p.nome = getNomeJogadorOuBot(p.id);
      p.corJogador = CORES_JOGADORES[p.id];
      if (p.rank === 1) { p.corRank = '#FFD700'; p.img = mappedAvatars[p.id].f; }
      else if (p.rank === 2) { p.corRank = '#C0C0C0'; p.img = mappedAvatars[p.id].n; }
      else if (p.rank === 3) { p.corRank = '#CD7F32'; p.img = mappedAvatars[p.id].n; }
      else { p.corRank = '#9B59B6'; p.img = p.rank === rankMaximo ? mappedAvatars[p.id].t : mappedAvatars[p.id].n; }
    });
    return dados;
  };

  const placarPodio = processarPlacar();
  const placarHUD = [...placarPodio].sort((a, b) => a.id - b.id);

  const hasSavedHistoryRef = useRef(false);

  useEffect(() => {
    if (faseVitoria === 'podio' && !hasSavedHistoryRef.current) {
      hasSavedHistoryRef.current = true;

      // Save match to history
      const savedHistory = JSON.parse(localStorage.getItem('historicoPartidas')) || [];
      const newMatch = {
        id: Date.now(),
        dataHora: new Date().toLocaleString('pt-BR'),
        tabuleiroId,
        tabuleiroNome: tabuleiroNomeCompleto,
        placarPodio,
        estatisticas,
        rodadaAtual,
        jogadorNome: nomeHumano,
        jogadorAvatar: playerMap[0],
      };
      localStorage.setItem('historicoPartidas', JSON.stringify([newMatch, ...savedHistory]));

      // Also unlock the next phase!
      const playerRank = placarPodio.find(p => p.id === 0)?.rank || 4;
      if (playerRank <= 2) {
        if (tabuleiroId === 4) {
          localStorage.setItem('mostrarFimJogo', 'true');
        }
        const nextId = tabuleiroId + 1;
        if (nextId <= 4) {
          const liberadas = JSON.parse(localStorage.getItem('fasesLiberadas')) || [1];
          if (!liberadas.includes(nextId)) {
            localStorage.setItem('fasesLiberadas', JSON.stringify([...liberadas, nextId]));
          }
        }


      }

      // Set the next phase to be selected automatically on return
      const nextIndex = tabuleiroId;
      if (nextIndex < 4) {
        localStorage.setItem('faseSelecionadaPadrao', nextIndex.toString());
      }
    }
  }, [faseVitoria, tabuleiroId, tabuleiroNomeCompleto, placarPodio, estatisticas, rodadaAtual, nomeHumano, playerMap]);

  useEffect(() => {
    turnoAtualRef.current = turnoAtual;
    window.dispatchEvent(new CustomEvent('updateTurno', { detail: turnoAtual - 1 }));
  }, [turnoAtual]);

  useEffect(() => { let t; if (eventoCasaAberto) { setPodeContinuarEvento(false); t = setTimeout(() => setPodeContinuarEvento(true), 3000); } return () => clearTimeout(t); }, [eventoCasaAberto]);

  useEffect(() => {
    let t1, t2, t3;
    if (mostrarBannerRodada) {
      setBannerOpacity(0);
      t1 = setTimeout(() => {
        setBannerOpacity(1);
      }, 50);
      t2 = setTimeout(() => {
        setBannerOpacity(0);
      }, 3400);
      t3 = setTimeout(() => {
        setMostrarBannerRodada(false);
      }, 4000);
    }
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [mostrarBannerRodada]);

  // ---- BGM da fase: inicia junto com a entrada, mas fica baixa durante diálogos do StoryIntro ----
  useEffect(() => {
    if (!isEnteringGame) {
      const bgmKey = `fase_${tabuleiroId}`;
      if (getCurrentBGMKey() !== bgmKey) {
        playBGM(bgmKey, { fadeIn: 1000 });
      }
      // Se o StoryIntro está aberto, abaixa a música durante os diálogos
      if (mostrarStoryIntro) {
        setTimeout(() => duckBGM(getBGMVolume() * 0.25, 800), 1200);
      }
    }
  }, [isEnteringGame, tabuleiroId]);

  // Quando o StoryIntro fecha, restaura o volume da BGM
  useEffect(() => {
    if (!mostrarStoryIntro && !isEnteringGame) {
      unduckBGM(600);
    }
  }, [mostrarStoryIntro]);

  // ---- Cleanup BGM ao desmontar ----
  useEffect(() => {
    return () => { stopBGM(0); };
  }, []);

  // ---- Prevenção de bug de pulo de turno ao trocar de aba ----
  // Quando a aba perde foco, browsers throttlam setTimeout/setInterval.
  // Ao voltar, os timers podem disparar em rajada causando estados inconsistentes.
  // Este handler garante que a aba não se torna uma fonte de bugs ao retornar.
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        // Ao voltar para a aba, se o Phaser estava animando e algum tween travou,
        // fazemos o Phaser re-resumir. Phaser já faz isso internamente,
        // mas o importante é que nossos refs estejam corretos.
        // Se estamos num turno de bot com isRolling ativo, deixamos o timer
        // resolver naturalmente (o Date.now() garante que ele não fica preso).
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const lastTurnAdvanceTimeRef = useRef(0);

  const avancarTurno = () => {
    if (isGameOverRef.current) return;
    const now = Date.now();
    if (now - lastTurnAdvanceTimeRef.current < 600) {
      console.warn("[Game] Ignorando chamada duplicada de avancarTurno");
      return;
    }
    lastTurnAdvanceTimeRef.current = now;

    setTurnoAtual((prev) => {
      const proximo = prev === 4 ? 1 : prev + 1;
      turnoAtualRef.current = proximo;
      if (proximo === 1) {
        setRodadaAtual((r) => r + 1);
        setTextoDado("Sua Vez! Escolha o dado.");
        setMostrarBannerRodada(true);
        playSFX('inicio_fase');
      }
      return proximo;
    });
  };

  const fecharTelasEPassarVez = (efeitoEscolhido = null, idJogadorAtual) => {
    if (isModoTeste) {
      setMinigameAberto(false); setEventoCasaAberto(false); setFaseMinigame('fechado');
      setPerguntaAtual(null); setOpcoesEmbaralhadas([]); setCartaEventoAtual(null); setCartaAtivaIndex(null); setIsNovaDescoberta(false);
      setIsModoTeste(false); return;
    }

    if (efeitoEscolhido) {
      isPhaserAnimatingRef.current = true;
      isMovimentoDeEfeitoRef.current = true;
    } else {
      isPhaserAnimatingRef.current = false;
    }

    setMinigameAberto(false); setEventoCasaAberto(false); setFaseMinigame('fechado');
    setPerguntaAtual(null); setOpcoesEmbaralhadas([]); setCartaEventoAtual(null); setCartaAtivaIndex(null); setIsNovaDescoberta(false);
    // Para a música de minigame e despausa a BGM da fase de onde parou!
    stopOverlayBGM(600);

    if (efeitoEscolhido) {
      // Aplicar efeitos de segurança das cartas de minijogo se estiver no tabuleiro 2, 3 ou 4
      if (isSegurancaAtiva && efeitoEscolhido.movimentos) {
        efeitoEscolhido.movimentos.forEach(mov => {
          if (mov.seguranca && mov.seguranca !== 0) {
            const targets = [];
            if (mov.alvo === 'self') {
              targets.push(idJogadorAtual);
            } else if (mov.alvo === 'adversarios') {
              for (let i = 0; i < 4; i++) {
                if (i !== idJogadorAtual) targets.push(i);
              }
            } else if (mov.alvo === 'todos') {
              for (let i = 0; i < 4; i++) {
                targets.push(i);
              }
            }

            targets.forEach(targetId => {
              if (mov.seguranca > 0) {
                aumentarSeguranca(targetId, mov.seguranca);
              } else {
                reduzirSeguranca(targetId, mov.seguranca);
              }
            });
          }
        });
      }

      window.dispatchEvent(new CustomEvent('aplicarEfeitoCarta', { detail: { movimentos: efeitoEscolhido.movimentos, jogador: idJogadorAtual } }));
    } else {
      window.dispatchEvent(new CustomEvent('fimMovimento', { detail: { jogador: idJogadorAtual } }));
    }
  };

  const dispararTeste = () => {
    const type = document.getElementById('debugType').value;
    const diff = document.getElementById('debugDiff').value;
    window.dispatchEvent(new CustomEvent('abrirMinigame', { detail: { jogador: 0, forceType: type, forceDiff: diff, isTest: true } }));
  };

  useEffect(() => {
    if (!gameRef.current) { gameRef.current = new Phaser.Game(config); }

    const selecionarPerguntasVF = (categoria, dificuldade) => {
      const poolCategoria = bancoVerdadeiroFalso.filter(q => q.categoria === categoria);
      const poolFacil = poolCategoria.filter(q => q.dificuldade === 'facil');
      const poolMedio = poolCategoria.filter(q => q.dificuldade === 'medio');
      const poolDificil = poolCategoria.filter(q => q.dificuldade === 'dificil');

      let qtFacil = 0, qtMedio = 0, qtDificil = 0;
      if (dificuldade === 'facil') {
        qtMedio = 1;
        qtFacil = 2;
      } else if (dificuldade === 'medio') {
        qtMedio = 2;
        qtFacil = 1;
        qtDificil = 1;
      } else { // dificil
        qtDificil = 2;
        qtMedio = 2;
        qtFacil = 1;
      }

      const shuffle = (array) => [...array].sort(() => 0.5 - Math.random());
      let shufFacil = shuffle(poolFacil);
      let shufMedio = shuffle(poolMedio);
      let shufDificil = shuffle(poolDificil);

      const selecionadas = [];
      const pick = (fromList, count) => {
        const picked = fromList.splice(0, count);
        selecionadas.push(...picked);
      };

      pick(shufFacil, qtFacil);
      pick(shufMedio, qtMedio);
      pick(shufDificil, qtDificil);

      const totalNecessario = qtFacil + qtMedio + qtDificil;
      if (selecionadas.length < totalNecessario) {
        const restante = shuffle([...shufFacil, ...shufMedio, ...shufDificil]);
        const faltam = totalNecessario - selecionadas.length;
        selecionadas.push(...restante.slice(0, faltam));
      }
      return shuffle(selecionadas);
    };

    const selecionarParesMemoria = (categoria, dificuldade) => {
      const poolCategoria = bancoMemoria.filter(q => q.categoria === categoria);
      const poolFacil = poolCategoria.filter(q => q.dificuldade === 'facil');
      const poolMedio = poolCategoria.filter(q => q.dificuldade === 'medio');
      const poolDificil = poolCategoria.filter(q => q.dificuldade === 'dificil');

      let qtFacil = 0, qtMedio = 0, qtDificil = 0;
      if (dificuldade === 'facil') {
        qtFacil = 2;
        qtMedio = 1;
      } else if (dificuldade === 'medio') {
        qtFacil = 1;
        qtMedio = 2;
        qtDificil = 1;
      } else { // dificil
        qtFacil = 1;
        qtMedio = 1;
        qtDificil = 2;
      }

      const shuffle = (array) => [...array].sort(() => 0.5 - Math.random());
      let shufFacil = shuffle(poolFacil);
      let shufMedio = shuffle(poolMedio);
      let shufDificil = shuffle(poolDificil);

      const selecionadas = [];
      const pick = (fromList, count) => {
        const picked = fromList.splice(0, count);
        selecionadas.push(...picked);
      };

      pick(shufFacil, qtFacil);
      pick(shufMedio, qtMedio);
      pick(shufDificil, qtDificil);

      const totalNecessario = qtFacil + qtMedio + qtDificil;
      if (selecionadas.length < totalNecessario) {
        const restante = shuffle([...shufFacil, ...shufMedio, ...shufDificil]);
        const faltam = totalNecessario - selecionadas.length;
        selecionadas.push(...restante.slice(0, faltam));
      }
      return shuffle(selecionadas);
    };

    const handleMinigame = (e) => {
      if (isGameOverRef.current) return;
      const idJogador = e.detail ? e.detail.jogador : 0;
      const isTestCall = e.detail ? e.detail.isTest : false;

      setJogadorAtivo(idJogador); setMinigameAberto(true); setEstadoResposta('neutro'); setCartaAtivaIndex(null); setIsModoTeste(isTestCall);
      setEstiloModal({ opacity: 0, transform: 'translateY(50px) scale(0.8)' });
      setTimeout(() => setEstiloModal({ opacity: 1, transform: 'translateY(0) scale(1)' }), 50);
      // Toca a música de minigame pausando a BGM da fase (sem reiniciar de 0)
      const minigameBGM = Math.random() < 0.5 ? 'minigame_1' : 'minigame_2';
      playOverlayBGM(minigameBGM, { fadeIn: 600 });

      const winChance = MAPAS[tabuleiroId].botWinChance;
      setProbabilidadeBot(winChance);

      const sortearCategoria = (fase) => {
        const probs = MAPAS[fase].categoriasProb;
        const rand = Math.random() * 100;
        if (rand < probs.academico) return 'academico';
        if (rand < probs.academico + probs.internet) return 'internet';
        return 'trabalho';
      };

      const sortearDificuldade = (fase) => {
        const probs = MAPAS[fase].dificuldadesProb;
        const rand = Math.random() * 100;
        if (rand < probs.facil) return 'facil';
        if (rand < probs.facil + probs.medio) return 'medio';
        return 'dificil';
      };

      let diffSelecionada = 'facil';
      if (e.detail?.forceDiff) { diffSelecionada = e.detail.forceDiff; }
      else {
        diffSelecionada = sortearDificuldade(tabuleiroId);
      }
      setDificuldadeAtual(diffSelecionada);

      let typeSelecionado = 'quiz';
      if (e.detail?.forceType) { typeSelecionado = e.detail.forceType; }
      else if (idJogador === 0) {
        let minigamesDisponiveis = ['quiz', 'memoria', 'vf'];
        if (ultimoMinigameRef.current === 'quiz') {
          minigamesDisponiveis = ['memoria', 'vf'];
        }
        typeSelecionado = minigamesDisponiveis[Math.floor(Math.random() * minigamesDisponiveis.length)];
        ultimoMinigameRef.current = typeSelecionado;
      }
      setTipoMinigameAtual(typeSelecionado);

      const categoriaSorteada = sortearCategoria(tabuleiroId);
      setCategoriaAtual(categoriaSorteada);

      if (typeSelecionado === 'quiz') {
        let pool = bancoQuiz.filter(q => q.categoria === categoriaSorteada && q.dificuldade === diffSelecionada);
        if (pool.length === 0) {
          pool = bancoQuiz.filter(q => q.categoria === categoriaSorteada);
        }
        const sorteio = pool[Math.floor(Math.random() * pool.length)];
        setPerguntaAtual(sorteio); setOpcoesEmbaralhadas(embaralharOpcoes(sorteio)); setTempoRestante(30);
      } else if (typeSelecionado === 'memoria') {
        const paresSorteados = selecionarParesMemoria(categoriaSorteada, diffSelecionada);
        let ameacas = [];
        let prevencoes = [];
        paresSorteados.forEach((par, index) => {
          ameacas.push({ idUnique: `A${index}`, texto: par.ameaca, parId: index, tipoCarta: 'ameaca' });
          prevencoes.push({ idUnique: `S${index}`, texto: par.solucao, parId: index, tipoCarta: 'prevencao' });
        });
        const ameacasShuffled = [...ameacas].sort(() => 0.5 - Math.random());
        const prevencoesShuffled = [...prevencoes].sort(() => 0.5 - Math.random());
        const cartasBoard = [...ameacasShuffled, ...prevencoesShuffled];
        setCartasMemoria(cartasBoard);
        setIndicesVirados([]); setParesEncontrados([]); setCartasReveladas(cartasBoard.map((_, i) => i));
        setTentativasMemoria(diffSelecionada === 'dificil' ? 1 : 2); setBloquearCliqueMemoria(false); setTempoRestante(45);
      } else if (typeSelecionado === 'vf') {
        const perguntasSorteadas = selecionarPerguntasVF(categoriaSorteada, diffSelecionada);
        let totalPegar = perguntasSorteadas.length;
        setTotalVF(totalPegar); setMetaVF(diffSelecionada === 'medio' ? 3 : (diffSelecionada === 'dificil' ? 4 : 2));
        setPerguntasVF(perguntasSorteadas);
        setIndicePerguntaVF(0); setRespostasJogadorVF([]); setTempoRestante(25);
        setContagemVF(idJogador === 0 ? 3 : 0);
      }

      if (idJogador === 0) {
        setFaseMinigame('apresentacao'); setTimeout(() => { setFaseMinigame('ativo'); }, 3500);
      } else {
        setFaseMinigame('roleta_bot'); setAnguloPonteiro(0);
        setTimeout(() => {
          const chance = Math.random(); const chanceDecimal = winChance / 100;
          const greenDegrees = chanceDecimal * 360;
          let anguloSorteado = 0; let resultadoFuturo = '';
          if (chance <= chanceDecimal) {
            resultadoFuturo = 'correto'; anguloSorteado = greenDegrees > 0 ? (Math.random() * (greenDegrees * 0.8)) + (greenDegrees * 0.1) : 0;
          } else {
            resultadoFuturo = 'errado'; const redDegrees = 360 - greenDegrees;
            anguloSorteado = redDegrees > 0 ? greenDegrees + (Math.random() * (redDegrees * 0.8)) + (redDegrees * 0.1) : greenDegrees;
          }
          setAnguloPonteiro(1800 + anguloSorteado);
          setTimeout(() => {
            setEstadoResposta(resultadoFuturo); setFaseMinigame('resultado_bot');

            // SFX de acerto/erro para o bot
            if (resultadoFuturo === 'correto') { playSFX('positivo'); }
            else { playSFX('negativo'); }

            if (resultadoFuturo === 'errado') { reduzirSeguranca(idJogador, 3); }

            setTimeout(() => {
              if (resultadoFuturo === 'correto') {
                // FILTRAGEM: No Tabuleiro 1, remove cartas que alteram a segurança digital!
                let poolRecompensas = bancoCartasRecompensa;
                if (tabuleiroId === 1) {
                  poolRecompensas = poolRecompensas.filter(c => !c.movimentos.some(m => m.seguranca !== 0 && m.seguranca !== undefined));
                }

                const selecionadas = sortearCartasComPeso(poolRecompensas, 2);
                setCartasSorteadas(selecionadas);
                setFaseMinigame('escolha_carta');
                setCartaAtivaIndex(null);

                const choice = Math.floor(Math.random() * 2);
                setTimeout(() => {
                  playSFX('escolha_carta');
                  setCartaAtivaIndex(choice);
                  setTimeout(() => {
                    fecharTelasEPassarVez(selecionadas[choice], idJogador);
                  }, 3000);
                }, 3000);
              } else {
                fecharTelasEPassarVez(null, idJogador);
              }
            }, 2000); // Mostra o resultado do acerto/erro por 2 segundos e abre escolha ou fecha
          }, 3000);
        }, 800);
      }
    };

    const handleEventoCasa = (e) => {
      if (isGameOverRef.current) return;
      const { jogador, tipo } = e.detail;
      setJogadorAtivo(jogador); setTipoEvento(tipo); setIsNovaDescoberta(false);
      let carta;

      // Sorteia categoria com base no tabuleiroId (fase)
      const sortearCategoria = (fase) => {
        const probs = MAPAS[fase].categoriasProb;
        const rand = Math.random() * 100;
        if (rand < probs.academico) return 'academico';
        if (rand < probs.academico + probs.internet) return 'internet';
        return 'trabalho';
      };

      const categoriaSorteada = sortearCategoria(tabuleiroId);

      if (tipo === 'verde') {
        const pool = cartasVerdesCategorizadas[categoriaSorteada] || bancoCasasVerdes;
        const cartaOriginal = pool[Math.floor(Math.random() * pool.length)];
        carta = { ...cartaOriginal };
        setEstadoResposta('correto');
        playSFX('positivo');
        if (isSegurancaAtiva) {
          aumentarSeguranca(jogador, 1);
        }
      } else if (tipo === 'vermelho') {
        const pool = cartasVermelhasCategorizadas[categoriaSorteada] || bancoCasasVermelhas;
        const cartaOriginal = pool[Math.floor(Math.random() * pool.length)];
        carta = { ...cartaOriginal };
        setEstadoResposta('errado');
        playSFX('negativo');
        if (isSegurancaAtiva) {
          reduzirSeguranca(jogador, 3);
        }
      }

      // SFX de animal do personagem que aparece na carta (Cody ou CatWare)
      // Só toca SFX de animais para o jogador humano (jogador === 0), pois o Cody/CatWare
      // aparece visualmente ao lado apenas na tela do jogador.
      if (carta && jogador === 0) {
        const personagemSom = (carta.titulo && carta.titulo.charCodeAt(0) % 2 === 0) ? 'cody' : 'catware';
        if (tipo === 'verde') {
          // Reação positiva
          if (personagemSom === 'cody') playSFX('latido');
          else playSFX('rosnado_gato'); // CatWare fica triste com casa verde
        } else {
          // Reação negativa
          if (personagemSom === 'cody') playSFXWithFadeOut('choro_cachorro', 700, 300);
          else playSFX('miado'); // CatWare fica feliz com casa vermelha
        }
      }

      // Abaixa o volume da BGM em 50% suavemente ao cair em casa verde/vermelha
      duckBGM(getBGMVolume() * 0.5, 600);

      if (jogador === 0) {
        if (tipo === 'verde') setEstatisticas(prev => ({ ...prev, verdes: prev.verdes + 1 }));
        else if (tipo === 'vermelho') setEstatisticas(prev => ({ ...prev, vermelhas: prev.vermelhas + 1 }));

        const descobertasSalvas = JSON.parse(localStorage.getItem('descobertas_seguranca')) || [];
        if (!descobertasSalvas.includes(carta.titulo)) {
          localStorage.setItem('descobertas_seguranca', JSON.stringify([...descobertasSalvas, carta.titulo]));
          setIsNovaDescoberta(true);
        }
      }

      setCartaEventoAtual(carta); setEventoCasaTimer(jogador === 0 ? 20 : 4);
      setEventoOpacity(0);
      setEventoCasaAberto(true);
      setEstiloModal({ opacity: 0, transform: 'translateY(50px) scale(0.8)' });
      setTimeout(() => {
        setEventoOpacity(1);
        setEstiloModal({ opacity: 1, transform: 'translateY(0) scale(1)' });
      }, 50);
    };

    const gerenciarFimDeMovimento = (e) => {
      if (isCodyExtraMoveRef.current) {
        isCodyExtraMoveRef.current = false;
        isPhaserAnimatingRef.current = false;
        isMovimentoDeEfeitoRef.current = false;
        if (!isGameOverRef.current) {
          setTextoDado("Você avançou 5 casas com a ajuda de Cody! Agora escolha o dado para jogar.");
        }
        return;
      }

      isPhaserAnimatingRef.current = false;

      // IDENTIFICAÇÃO INFALÍVEL EM TEMPO REAL PARA CASA BRANCA
      let currentJogador = turnoAtualRef.current - 1;
      if (e && e.detail && e.detail.jogador !== undefined) {
        currentJogador = e.detail.jogador;
      }

      if (isResolvingBreachRef.current) {
        isResolvingBreachRef.current = false;
        avancarTurno(); return;
      }

      if (isSegurancaAtiva) {
        const posAtual = posicoesJogadoresRef.current[currentJogador];
        const tipoCasa = MAPAS[tabuleiroId].casas[posAtual]?.tipo;

        // CASA BRANCA DÁ -1 DE SEGURANÇA PARA QUEM PAROU NELA!
        if (tipoCasa === 'branco' && !isMovimentoDeEfeitoRef.current) {
          reduzirSeguranca(currentJogador, 1);
        }

        // Verifica se QUALQUER jogador ou bot ficou com segurança zerada (vazamento de dados)
        let jogadorComVazamento = -1;
        for (let i = 0; i < 4; i++) {
          if (segurancaRef.current[i] <= 0) {
            jogadorComVazamento = i;
            break;
          }
        }

        if (jogadorComVazamento !== -1) {
          playSFXWithFadeOut('vazamento', 3500, 800);
          setMostrarAlertaVazamento({ jogador: jogadorComVazamento });
          isMovimentoDeEfeitoRef.current = false; return;
        }
      }

      isMovimentoDeEfeitoRef.current = false;
      avancarTurno();
    };

    const handleUpdatePositions = (e) => {
      const novosDados = e.detail;

      const newState = [...posicoesJogadoresRef.current];
      novosDados.forEach(d => { newState[d.id] = d.pos; });
      posicoesJogadoresRef.current = newState;

      setPosicoesJogadores(newState);

      if (!isGameOverRef.current && newState.some(pos => pos >= totalCasasMapa)) {
        isGameOverRef.current = true;
        playSFX('vitoria_tabuleiro');
        stopBGM(1500);
        setTimeout(() => { setFaseVitoria('animacao_inicial'); setTimeout(() => { setFaseVitoria('podio'); setEstiloModal({ opacity: 0, transform: 'scale(0.8)' }); setTimeout(() => setEstiloModal({ opacity: 1, transform: 'scale(1)' }), 50); }, 4000); }, 1000);
      }
    };

    window.addEventListener('abrirMinigame', handleMinigame);
    window.addEventListener('abrirEventoCasa', handleEventoCasa);
    window.addEventListener('fimMovimento', gerenciarFimDeMovimento);
    window.addEventListener('updatePositions', handleUpdatePositions);

    return () => {
      if (gameRef.current) { gameRef.current.destroy(true); gameRef.current = null; }
      window.removeEventListener('abrirMinigame', handleMinigame);
      window.removeEventListener('abrirEventoCasa', handleEventoCasa);
      window.removeEventListener('fimMovimento', gerenciarFimDeMovimento);
      window.removeEventListener('updatePositions', handleUpdatePositions);
    };
  }, [totalCasasMapa]);

  const vazamentoTimeoutRef = useRef(null);

  const fecharAlertaVazamento = (jId) => {
    if (vazamentoTimeoutRef.current) {
      clearTimeout(vazamentoTimeoutRef.current);
      vazamentoTimeoutRef.current = null;
    }
    setVazamentoOpacity(0);
    setTimeout(() => {
      setMostrarAlertaVazamento(null);

      // Após o vazamento, a vida restaura para 10!
      segurancaRef.current[jId] = 10;
      setSeguranca([...segurancaRef.current]);

      isResolvingBreachRef.current = true;
      isPhaserAnimatingRef.current = true;
      window.dispatchEvent(new CustomEvent('aplicarEfeitoCarta', { detail: { movimentos: [{ alvo: 'self', passos: -8, seguranca: 0 }], jogador: jId } }));
    }, 500);
  };

  useEffect(() => {
    let t_fade;
    if (mostrarAlertaVazamento) {
      setVazamentoOpacity(0);
      t_fade = setTimeout(() => setVazamentoOpacity(1), 50);
      vazamentoTimeoutRef.current = setTimeout(() => {
        const jId = mostrarAlertaVazamento.jogador;
        fecharAlertaVazamento(jId);
      }, 4500); // 4.5 seconds to show it completely
    }
    return () => {
      clearTimeout(t_fade);
      if (vazamentoTimeoutRef.current) {
        clearTimeout(vazamentoTimeoutRef.current);
      }
    };
  }, [mostrarAlertaVazamento]);

  useEffect(() => {
    if (!isGameOverRef.current && isRodadaGlobal && turnoAtual === 1 && !mostrarBannerRodada && !minigameAberto && !eventoCasaAberto && !mostrarAlertaVazamento && !isGamePausado && !isPhaserAnimatingRef.current) {
      const timerAuto = setTimeout(() => { window.dispatchEvent(new CustomEvent('abrirMinigame', { detail: { jogador: 0 } })); }, 800);
      return () => clearTimeout(timerAuto);
    }
  }, [turnoAtual, isRodadaGlobal, mostrarBannerRodada, minigameAberto, eventoCasaAberto, mostrarAlertaVazamento, isGamePausado]);

  useEffect(() => {
    let delayPensamento; let intervaloBot; let timeoutResultado;
    if (!isGameOverRef.current && turnoAtual > 1 && turnoAtual <= 4 && !mostrarBannerRodada && !isPhaserAnimatingRef.current && !mostrarAlertaVazamento && !isGamePausado) {

      let nomeDado = 'D6 🎲'; let tamanhoDado = 6;
      const nomeReal = getNomeJogadorOuBot(turnoAtual - 1);

      if (isRodadaGlobal) {
        setTextoDado('RODADA GLOBAL...');
        delayPensamento = setTimeout(() => { window.dispatchEvent(new CustomEvent('abrirMinigame', { detail: { jogador: turnoAtual - 1 } })); }, 1500);
      } else {
        setTextoDado(`${nomeReal} ROLANDO ${nomeDado}...`);
        delayPensamento = setTimeout(() => {
          setIsRolling(true);
          setDadoVisual({ ativo: true, tipo: tamanhoDado, numero: 1, jogadorNome: nomeReal, jogadorIndex: turnoAtual - 1, finalizado: false });
          playSFX('rolar_dado');
          // Usa Date.now() para medir tempo real decorrido, evitando que timers throttled
          // pelo browser (ao trocar de aba) causem saltos ou pulos de turno.
          const startTime = Date.now();
          let finished = false;
          intervaloBot = setInterval(() => {
            if (finished) return;
            const elapsed = Date.now() - startTime;
            const numAleatorio = Math.floor(Math.random() * tamanhoDado) + 1;
            setTextoDado(`${nomeReal} ROLANDO ${nomeDado}... ${numAleatorio}`);
            setDadoVisual(prev => ({ ...prev, numero: numAleatorio }));
            if (elapsed >= 1000) {
              finished = true;
              clearInterval(intervaloBot);
              const passosBot = Math.floor(Math.random() * tamanhoDado) + 1;
              setTextoDado(`${nomeReal} TIROU ${passosBot}!`);
              setDadoVisual(prev => ({ ...prev, numero: passosBot, finalizado: true }));
              playSFX('dado_resultado');
              timeoutResultado = setTimeout(() => {
                setIsRolling(false);
                setDadoVisual(prev => ({ ...prev, ativo: false }));
                isPhaserAnimatingRef.current = true;
                window.dispatchEvent(new CustomEvent('rolarDado', { detail: { passos: passosBot, jogador: turnoAtual - 1 } }));
              }, 2200);
            }
          }, 100);
        }, 1500);
      }
    }
    return () => { clearTimeout(delayPensamento); clearInterval(intervaloBot); clearTimeout(timeoutResultado); };
  }, [turnoAtual, isRodadaGlobal, mostrarBannerRodada, mostrarAlertaVazamento, isGamePausado]);

  useEffect(() => {
    let intervaloTimer;
    if (jogadorAtivo === 0 && faseMinigame === 'ativo' && contagemVF === 0 && tempoRestante > 0) {
      intervaloTimer = setInterval(() => {
        setTempoRestante((prev) => {
          const nextVal = prev - 1;
          if (nextVal <= 8 && nextVal > 0) {
            playSFX('timer_tick', { volume: 0.4 });
          }
          return nextVal;
        });
      }, 1000);
    } else if (jogadorAtivo === 0 && faseMinigame === 'ativo' && contagemVF === 0 && tempoRestante === 0) {
      setFaseMinigame('resultado'); setEstadoResposta('tempo_esgotado'); setEstatisticas(prev => ({ ...prev, laranjaErros: prev.laranjaErros + 1 }));
      playSFX('negativo');
      reduzirSeguranca(jogadorAtivo, 3);
    }
    return () => clearInterval(intervaloTimer);
  }, [faseMinigame, tempoRestante, jogadorAtivo, contagemVF]);

  useEffect(() => {
    let t;
    if (contagemVF > 0 && faseMinigame === 'ativo') {
      t = setTimeout(() => {
        setContagemVF(prev => prev - 1);
      }, 1000);
    }
    return () => clearTimeout(t);
  }, [contagemVF, faseMinigame]);

  useEffect(() => {
    let intervaloTimer;
    const isGreenOrRedPlayerEvent = eventoCasaAberto && (tipoEvento === 'verde' || tipoEvento === 'vermelho') && jogadorAtivo === 0;
    if (eventoCasaAberto && eventoCasaTimer > 0 && !isGreenOrRedPlayerEvent) {
      intervaloTimer = setInterval(() => setEventoCasaTimer(prev => prev - 1), 1000);
    }
    else if (eventoCasaAberto && eventoCasaTimer === 0 && !isGreenOrRedPlayerEvent) {
      aceitarEventoCasa();
    }
    return () => clearInterval(intervaloTimer);
  }, [eventoCasaAberto, eventoCasaTimer, tipoEvento, jogadorAtivo]);

  const rolarDadoMove = (tamanhoDado) => {
    if (isGameOverRef.current || turnoAtual !== 1 || isRolling || minigameAberto || eventoCasaAberto || mostrarBannerRodada || isRodadaGlobal || isPhaserAnimatingRef.current || isGamePausado) return;
    setIsRolling(true);
    setDadoSelecionado(tamanhoDado);
    setDadoVisual({ ativo: true, tipo: tamanhoDado, numero: 1, jogadorNome: nomeHumano, jogadorIndex: 0, finalizado: false });
    playSFX('rolar_dado');
    let tempoDecorrido = 0;

    let nomeDado = 'D6 🎲';
    if (tamanhoDado === 4) nomeDado = 'D4 🛡️';
    if (tamanhoDado === 8) nomeDado = 'D8 🚀';

    if (tamanhoDado === 8) { reduzirSeguranca(0, 1); }

    const intervaloDado = setInterval(() => {
      const numeroAleatorio = Math.floor(Math.random() * tamanhoDado) + 1;
      setTextoDado(`Rolando ${nomeDado}... ${numeroAleatorio}`);
      setDadoVisual(prev => ({ ...prev, numero: numeroAleatorio }));

      tempoDecorrido += 100;
      if (tempoDecorrido >= 1000) {
        clearInterval(intervaloDado);
        //MUDA O NUMERO DO DADO AQUI
        const passosFinais = Math.floor(Math.random() * tamanhoDado) + 1;
        setTextoDado(`Você tirou ${passosFinais}!`);
        setDadoVisual(prev => ({ ...prev, numero: passosFinais, finalizado: true }));
        playSFX('dado_resultado');

        if (tamanhoDado === 4) { aumentarSeguranca(0, passosFinais); }

        setTimeout(() => {
          setIsRolling(false);
          setDadoSelecionado(null);
          setDadoVisual(prev => ({ ...prev, ativo: false }));
          isPhaserAnimatingRef.current = true;
          window.dispatchEvent(new CustomEvent('rolarDado', { detail: { passos: passosFinais, jogador: 0 } }));
        }, 2200);
      }
    }, 100);
  };

  const handleSelectCodyHelp = (escolha) => {
    setCodyHelpAberto(false);
    setCodyHelpUses(prev => Math.max(0, prev - 1));
    setCodyHelpUsedCards(prev => [...prev, escolha]);
    if (escolha === 'escudo') {
      aumentarSeguranca(0, 5);
      setTextoDado("Cody te deu um Escudo! Sua segurança digital aumentou em +5. Escolha o dado para jogar.");
    } else if (escolha === 'impulso') {
      isCodyExtraMoveRef.current = true;
      isPhaserAnimatingRef.current = true;
      isMovimentoDeEfeitoRef.current = true;
      setTextoDado("Cody te deu um Impulso! Avançando 5 casas...");
      window.dispatchEvent(new CustomEvent('aplicarEfeitoCarta', { detail: { movimentos: [{ alvo: 'self', passos: 5 }], jogador: 0 } }));
    }
  };

  const responderQuiz = (opcaoSelecionadaObj) => {
    if (faseMinigame !== 'ativo') return;
    setFaseMinigame('resultado');
    if (opcaoSelecionadaObj.isCorreta) {
      setEstadoResposta('correto'); setEstatisticas(prev => ({ ...prev, laranjaAcertos: prev.laranjaAcertos + 1 }));
      playSFX('positivo');
    } else {
      setEstadoResposta('errado'); setEstatisticas(prev => ({ ...prev, laranjaErros: prev.laranjaErros + 1 }));
      playSFX('negativo');
      reduzirSeguranca(jogadorAtivo, 3);
    }
  };

  const responderVF = (respostaBooleana) => {
    const novasRespostas = [...respostasJogadorVF, respostaBooleana];
    setRespostasJogadorVF(novasRespostas);

    if (indicePerguntaVF < (totalVF - 1)) {
      setIndicePerguntaVF(prev => prev + 1);
    } else {
      let acertos = 0;
      novasRespostas.forEach((resp, i) => { if (resp === perguntasVF[i].respostaCorreta) acertos++; });
      setFaseMinigame('resultado');
      if (acertos >= metaVF) {
        setEstadoResposta('correto'); setEstatisticas(prev => ({ ...prev, laranjaAcertos: prev.laranjaAcertos + 1 }));
        playSFX('positivo');
      } else {
        setEstadoResposta('errado'); setEstatisticas(prev => ({ ...prev, laranjaErros: prev.laranjaErros + 1 }));
        playSFX('negativo');
        reduzirSeguranca(jogadorAtivo, 3);
      }
    }
  };

  const handleClickCartaMemoria = (index) => {
    if (bloquearCliqueMemoria || indicesVirados.includes(index) || paresEncontrados.includes(index) || faseMinigame !== 'ativo') return;
    const novosVirados = [...indicesVirados, index];
    setIndicesVirados(novosVirados);

    if (novosVirados.length === 2) {
      setBloquearCliqueMemoria(true);
      const carta1 = cartasMemoria[novosVirados[0]];
      const carta2 = cartasMemoria[novosVirados[1]];

      if (carta1.parId === carta2.parId) {
        const novosPares = [...paresEncontrados, novosVirados[0], novosVirados[1]];
        setParesEncontrados(novosPares);
        setIndicesVirados([]);
        setBloquearCliqueMemoria(false);

        if (novosPares.length === cartasMemoria.length) {
          playSFX('positivo');
          setTimeout(() => { setFaseMinigame('resultado'); setEstadoResposta('correto'); setEstatisticas(prev => ({ ...prev, laranjaAcertos: prev.laranjaAcertos + 1 })); }, 800);
        }
      } else {
        setTimeout(() => {
          setIndicesVirados([]); setBloquearCliqueMemoria(false);
          const novasTentativas = tentativasMemoria - 1;
          setTentativasMemoria(novasTentativas);
          if (novasTentativas <= 0) {
            setFaseMinigame('resultado'); setEstadoResposta('errado'); setEstatisticas(prev => ({ ...prev, laranjaErros: prev.laranjaErros + 1 }));
            reduzirSeguranca(jogadorAtivo, 3);
          }
        }, 1200);
      }
    }
  };

  const clicarContinuarJogador = () => {
    if (isModoTeste) { fecharTelasEPassarVez(null, 0); return; }
    if (estadoResposta === 'correto') {
      // FILTRAGEM: No Tabuleiro 1, remove cartas que alteram a segurança digital!
      let poolRecompensas = bancoCartasRecompensa;
      if (tabuleiroId === 1) {
        poolRecompensas = poolRecompensas.filter(c => !c.movimentos.some(m => m.seguranca !== 0 && m.seguranca !== undefined));
      }

      const selecionadas = sortearCartasComPeso(poolRecompensas, 2);
      setCartasSorteadas(selecionadas);
      setFaseMinigame('escolha_carta');
    } else { fecharTelasEPassarVez(null, 0); }
  };

  const clicarCartaJogador = (index, cartaEscolhida) => {
    if (cartaAtivaIndex !== null || jogadorAtivo !== 0) return;
    playSFX('escolha_carta');
    setCartaAtivaIndex(index);
    setTimeout(() => fecharTelasEPassarVez(cartaEscolhida, 0), 1500);
  };

  const aceitarEventoCasa = () => {
    if (!eventoCasaAberto) return;
    const passos = cartaEventoAtual.passos;
    setEstiloModal({ opacity: 0, transform: 'scale(0.8)' });
    setEventoOpacity(0);
    setTimeout(() => fecharTelasEPassarVez({ movimentos: [{ alvo: 'self', passos: passos }] }, jogadorAtivo), 400);
  };

  const handleSairLogo = () => { playSFX('ui_abrir_modal'); setMostrarConfirmacaoSair(true); };

  let corTema = '#FFB300'; let imagemAvatar = mappedAvatars[jogadorAtivo].n; let textoResultado = '⚠️ AMEAÇA DETECTADA!';
  if (estadoResposta === 'correto') { corTema = '#00C853'; imagemAvatar = mappedAvatars[jogadorAtivo].f; textoResultado = jogadorAtivo === 0 ? 'MUITO BEM! DESAFIO CONCLUÍDO.' : `✅ ${getNomeJogadorOuBot(jogadorAtivo)} ACERTOU!`; }
  else if (estadoResposta === 'errado' || estadoResposta === 'tempo_esgotado') { corTema = '#F44336'; imagemAvatar = mappedAvatars[jogadorAtivo].t; textoResultado = jogadorAtivo === 0 ? 'OPS! DESAFIO FALHOU.' : `❌ ${getNomeJogadorOuBot(jogadorAtivo)} ERROU!`; }

  const isPlayerTurn = !isGameOverRef.current && turnoAtual === 1 && !minigameAberto && !eventoCasaAberto && !mostrarBannerRodada && !isRodadaGlobal && !isPhaserAnimatingRef.current && !mostrarAlertaVazamento && !isGamePausado;

  const personagemEvento = (cartaEventoAtual && cartaEventoAtual.titulo) ? ((cartaEventoAtual.titulo.charCodeAt(0) % 2 === 0) ? 'cody' : 'catware') : 'cody';
  const imgPersonagem = (tipoEvento === 'verde')
    ? (personagemEvento === 'cody' ? imgCodyFeliz : imgCatwareTriste)
    : (personagemEvento === 'cody' ? imgCodyTriste : imgCatwareFeliz);
  const nomePersonagem = personagemEvento === 'cody' ? 'Cody' : 'CatWare';

  return (
    <div style={{ backgroundColor: '#2e377f', height: '100vh', width: '100vw', color: 'white', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>

      {/* Controle de Volume Flutuante */}
      <VolumeControl />

      <style>{`
        @keyframes pulseRed { 0% { opacity: 1; text-shadow: 0 0 10px #F44336; } 100% { opacity: 0.6; text-shadow: 0 0 20px #F44336; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes floatIcon { 0% { transform: translateY(0px) rotate(var(--rot)); } 50% { transform: translateY(-20px) rotate(var(--rot)); } 100% { transform: translateY(0px) rotate(var(--rot)); } }
        @keyframes pulseVignette { 0% { box-shadow: inset 0 0 80px rgba(244, 67, 54, 0.5); } 100% { box-shadow: inset 0 0 180px rgba(244, 67, 54, 0.95); } }
        @keyframes shakeDie {
          0% { transform: translate(2px, 1px) rotate(0deg); }
          10% { transform: translate(-1px, -2px) rotate(-1deg); }
          20% { transform: translate(-3px, 0px) rotate(1deg); }
          30% { transform: translate(0px, 2px) rotate(0deg); }
          40% { transform: translate(1px, -1px) rotate(1deg); }
          50% { transform: translate(-1px, 2px) rotate(-1deg); }
          60% { transform: translate(-3px, 1px) rotate(0deg); }
          70% { transform: translate(2px, 1px) rotate(-1deg); }
          80% { transform: translate(-1px, -1px) rotate(1deg); }
          90% { transform: translate(2px, 2px) rotate(0deg); }
          100% { transform: translate(1px, -2px) rotate(-1deg); }
        }
        @keyframes pulseHighlight {
          0% { transform: scale(1); box-shadow: 0 0 30px rgba(255,179,0,0.4); }
          100% { transform: scale(1.05); box-shadow: 0 0 50px rgba(255,179,0,0.8); }
        }
        
        .vignette-alert {
          animation: pulseVignette 1.5s infinite alternate;
        }
        
        .btn-dado { padding: 15px 25px; font-size: 16px; font-weight: 900; border: none; border-radius: 12px; cursor: pointer; text-transform: uppercase; transition: all 0.2s cubic-bezier(0.25, 1, 0.5, 1); display: flex; align-items: center; gap: 10px; }
        .btn-dado:hover:not(:disabled) { transform: translateY(-4px) scale(1.02); filter: brightness(1.15); }
        .btn-dado:active:not(:disabled) { transform: translateY(2px); }
        .btn-dado:disabled { cursor: not-allowed; opacity: 0.8; transform: none; filter: none; }
        .btn-hud-small { width: 160px; padding: 12px; font-size: 14px; font-weight: bold; border-radius: 8px; cursor: pointer; text-transform: uppercase; transition: all 0.2s; }
        .btn-hud-small:hover { transform: translateY(-2px); }
      `}</style>

      {/* COMPONENTES FLUTUANTES / MODAIS DE EVENTOS */}
      <StoryIntroModal isOpen={mostrarStoryIntro} onComplete={() => { setMostrarStoryIntro(false); setMostrarBannerRodada(true); }} jogadorAvatar={mappedAvatars[0].n} jogadorAvatarObj={mappedAvatars[0]} nomeJogador={nomeHumano} botsAvatares={botsAvataresImgs} nomesBots={NOMES_BOTS_FAKE} tabuleiroId={tabuleiroId} />

      {mostrarConfirmacaoSair && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 5000, display: 'flex', justifyContent: 'center', alignItems: 'center', animation: 'fadeIn 0.3s' }}>
          <div style={{ backgroundColor: '#1a1f4d', border: '5px solid #F44336', borderRadius: '20px', padding: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 0 60px rgba(244,67,54,0.6)' }}>
            <h2 style={{ color: '#fff', fontSize: '36px', marginBottom: '15px' }}>Deseja mesmo sair?</h2>
            <p style={{ color: '#ccc', fontSize: '20px', marginBottom: '40px' }}>Todo o progresso desta partida será perdido.</p>
            <div style={{ display: 'flex', gap: '25px', width: '100%' }}>
              <button onClick={() => { playSFX('ui_fechar_modal'); setMostrarConfirmacaoSair(false); }} style={{ flex: 1, padding: '18px', fontSize: '20px', fontWeight: 'bold', borderRadius: '12px', border: 'none', backgroundColor: '#555', color: '#fff', cursor: 'pointer', transition: 'all 0.2s' }}>Cancelar</button>
              <button onClick={() => { playSFX('ui_fechar_modal'); navigate('/preparacao'); }} style={{ flex: 1, padding: '18px', fontSize: '20px', fontWeight: 'bold', borderRadius: '12px', border: 'none', backgroundColor: '#F44336', color: '#fff', cursor: 'pointer', boxShadow: '0 5px 0 #b71c1c', transition: 'all 0.2s' }}>Sim, Sair</button>
            </div>
          </div>
        </div>
      )}

      {/* TELA DE VAZAMENTO DE DADOS (PUNIÇÃO MÁXIMA) */}
      {mostrarAlertaVazamento && (
        <div className="vignette-alert" style={{
          position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(20, 5, 5, 0.96)',
          zIndex: 4000, display: 'flex', justifyContent: 'center', alignItems: 'center',
          opacity: vazamentoOpacity,
          transition: 'opacity 0.5s ease-in-out'
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '60px',
            maxWidth: '1000px', width: '90%', animation: 'fadeIn 0.5s',
            backgroundColor: '#110202', border: '5px solid #F44336',
            borderRadius: '25px', padding: '40px 50px',
            boxShadow: '0 0 50px rgba(244, 67, 54, 0.5)'
          }}>
            {/* Lado Esquerdo: Avatar Triste */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
              <img src={mappedAvatars[mostrarAlertaVazamento.jogador].t} alt="Avatar Triste" style={{ width: '240px', height: '240px', borderRadius: '50%', objectFit: 'cover', backgroundColor: '#fff', border: `8px solid #F44336`, boxShadow: `0 0 40px rgba(244, 67, 54, 0.6)` }} />
              <h3 style={{ marginTop: '20px', color: '#fff', fontWeight: 'bold', fontSize: '24px', letterSpacing: '0.5px', textShadow: '2px 2px 5px rgba(0,0,0,0.8)' }}>{getNomeJogadorOuBot(mostrarAlertaVazamento.jogador)}</h3>
            </div>

            {/* Lado Direito: Texto Curto e Direto */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
              <h2 style={{ color: '#F44336', fontSize: '38px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '1px', margin: 0, textShadow: '0 0 15px rgba(244, 67, 54, 0.4)' }}>
                🚨 SISTEMA COMPROMETIDO!
              </h2>
              <p style={{ fontSize: '22px', lineHeight: '1.4', margin: 0, color: '#fff' }}>
                A segurança digital de <strong>{getNomeJogadorOuBot(mostrarAlertaVazamento.jogador)}</strong> foi comprometida e reduzida a <strong>0/10</strong>!
              </p>
              <div style={{
                backgroundColor: '#F44336', color: 'white', padding: '12px 25px',
                borderRadius: '10px', fontSize: '24px', fontWeight: '900',
                textTransform: 'uppercase', width: 'fit-content',
                boxShadow: '0 4px 15px rgba(244, 67, 54, 0.3)'
              }}>
                Punição: Recuar 8 casas
              </div>
              <div style={{ marginTop: '10px' }}>
                {mostrarAlertaVazamento.jogador === 0 ? (
                  <button onClick={() => {
                    fecharAlertaVazamento(mostrarAlertaVazamento.jogador);
                  }} style={{ padding: '15px 40px', backgroundColor: '#FFB300', color: '#000', fontSize: '18px', fontWeight: '900', border: 'none', borderRadius: '10px', cursor: 'pointer', boxShadow: '0 5px 0 #cc8f00', textTransform: 'uppercase' }}>Aceitar Consequência</button>
                ) : (
                  <span style={{ color: '#ccc', fontSize: '18px', fontStyle: 'italic', animation: 'pulseRed 1s infinite alternate' }}>{getNomeJogadorOuBot(mostrarAlertaVazamento.jogador)} está processando a punição...</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DEBUG MENU */}
      {localStorage.getItem('debugHabilitado') === 'true' && (
        <div style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 100, backgroundColor: 'rgba(0,0,0,0.8)', padding: '15px', borderRadius: '10px', border: '2px solid #FFB300', display: 'flex', gap: '10px' }}>
          <select id="debugType" style={{ padding: '8px', borderRadius: '5px' }}><option value="quiz">Quiz</option><option value="memoria">Memória</option><option value="vf">V ou F</option></select>
          <select id="debugDiff" style={{ padding: '8px', borderRadius: '5px' }}><option value="facil">Fácil</option><option value="medio">Médio</option><option value="dificil">Difícil</option></select>
          <button onClick={dispararTeste} style={{ padding: '8px 15px', backgroundColor: '#FFB300', color: '#000', fontWeight: 'bold', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Testar Minigame</button>
        </div>
      )}

      <VictoryScreen faseVitoria={faseVitoria} placarPodio={placarPodio} estatisticas={estatisticas} rodadaAtual={rodadaAtual} estiloModal={estiloModal} />

      <RegrasModal
        isOpen={mostrarRegras}
        onClose={() => setMostrarRegras(false)}
        tabuleiroId={tabuleiroId}
      />

      <CodyHelpModal
        isOpen={codyHelpAberto}
        onClose={() => setCodyHelpAberto(false)}
        onSelect={handleSelectCodyHelp}
        usosRestantes={codyHelpUses}
        usedCards={codyHelpUsedCards}
      />

      {/* NOVO INDICADOR E TRANSIÇÃO DE RODADA */}
      {mostrarBannerRodada && (
        <div
          onClick={() => {
            playSFX('ui_click');
            setMostrarBannerRodada(false);
          }}
          style={{
            position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: 'rgba(10, 15, 50, 0.7)', zIndex: 6000,
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            opacity: bannerOpacity,
            transition: 'opacity 0.6s ease-in-out',
            cursor: 'pointer'
          }}
        >
          <div style={{
            textAlign: 'center',
            transform: bannerOpacity === 0 ? 'scale(0.95)' : 'scale(1)',
            transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
            padding: '40px'
          }}>
            <h3 style={{ color: '#FFB300', fontSize: '28px', textTransform: 'uppercase', letterSpacing: '4px', margin: '0 0 20px 0', fontWeight: 'bold' }}>{tabuleiroNomeCompleto}</h3>
            <h1 style={{
              color: isRodadaGlobal ? '#00C853' : '#fff',
              fontSize: '96px', fontWeight: '900', fontStyle: 'italic',
              margin: '0 0 50px 0', textShadow: '0 10px 30px rgba(0,0,0,0.8)'
            }}>
              {isRodadaGlobal ? `RODADA ${rodadaAtual} (MINIGAME!)` : `RODADA ${rodadaAtual}`}
            </h1>

            {/* Linha dos ícones de rodada */}
            <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', alignItems: 'center', marginBottom: '40px' }}>
              {Array.from({ length: loopSize }).map((_, index) => {
                const numRodada = index + 1;
                const isActive = numRodada <= rodadaFase;
                const isMinigame = numRodada === loopSize;

                let displayIcon = "⚪";
                let style = { fontSize: '72px', transition: 'all 0.3s' };

                if (isMinigame) {
                  displayIcon = "👑";
                  if (isActive) {
                    style = { ...style, fontSize: '90px', filter: 'drop-shadow(0 0 25px #FFD700)', animation: 'floatIcon 2s infinite' };
                  } else {
                    style = { ...style, opacity: 0.3, filter: 'grayscale(100%)' };
                  }
                } else {
                  displayIcon = isActive ? "⭐" : "☆";
                  if (isActive) {
                    style = { ...style, color: '#00C853', filter: 'drop-shadow(0 0 15px #00C853)' };
                  } else {
                    style = { ...style, color: '#444' };
                  }
                }

                return (
                  <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                    <span style={style}>{displayIcon}</span>
                    <span style={{ fontSize: '20px', color: isActive ? '#fff' : '#555', fontWeight: 'bold' }}>R{rodadaAtual - rodadaFase + numRodada}</span>
                  </div>
                );
              })}
            </div>

            <p style={{ color: '#eee', fontSize: '28px', margin: '0 0 25px 0', fontWeight: '500', textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>
              {isRodadaGlobal ? 'Preparem-se para o desafio cibernético global!' : `Faltam ${rodadasParaGlobal} rodadas para o desafio global.`}
            </p>

            <div style={{ color: '#aaa', fontSize: '18px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1.5px', animation: 'pulseRed 1.5s infinite alternate' }}>
              🖱️ Clique para fechar e jogar
            </div>
          </div>
        </div>
      )}

      <MinigameModal
        minigameAberto={minigameAberto} estiloModal={estiloModal} corTema={corTema} imagemAvatar={imagemAvatar} jogadorAtivo={jogadorAtivo} faseMinigame={faseMinigame}
        tipoMinigameAtual={tipoMinigameAtual} probabilidadeBot={probabilidadeBot} cartasSorteadas={cartasSorteadas} cartaAtivaIndex={cartaAtivaIndex} clicarCartaJogador={clicarCartaJogador}
        perguntaAtual={perguntaAtual} tempoRestante={tempoRestante} textoResultado={textoResultado} opcoesEmbaralhadas={opcoesEmbaralhadas} responderQuiz={responderQuiz} estadoResposta={estadoResposta} clicarContinuarJogador={clicarContinuarJogador}
        tentativasMemoria={tentativasMemoria} cartasMemoria={cartasMemoria} indicesVirados={indicesVirados} paresEncontrados={paresEncontrados} cartasReveladas={cartasReveladas} handleClickCartaMemoria={handleClickCartaMemoria}
        anguloPonteiro={anguloPonteiro} perguntasVF={perguntasVF} indicePerguntaVF={indicePerguntaVF} respostasJogadorVF={respostasJogadorVF} responderVF={responderVF} metaVF={metaVF} totalVF={totalVF}
        getNomeJogadorOuBot={getNomeJogadorOuBot} contagemVF={contagemVF}
        categoriaAtual={categoriaAtual} dificuldadeAtual={dificuldadeAtual}
      />

      {eventoCasaAberto && cartaEventoAtual && (
        <div onClick={podeContinuarEvento ? aceitarEventoCasa : undefined} style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 1000, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', cursor: podeContinuarEvento ? 'pointer' : 'default', opacity: eventoOpacity, transition: 'opacity 0.4s ease-in-out' }}>
          {jogadorAtivo === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: (tipoEvento === 'verde' || tipoEvento === 'vermelho') ? '60px' : '40px', maxWidth: (tipoEvento === 'verde' || tipoEvento === 'vermelho') ? '1600px' : '1200px', width: '95%', opacity: estiloModal.opacity, transform: estiloModal.transform, transition: 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                  <img src={imagemAvatar} alt="Avatar" style={{ width: (tipoEvento === 'verde' || tipoEvento === 'vermelho') ? '250px' : '220px', height: (tipoEvento === 'verde' || tipoEvento === 'vermelho') ? '250px' : '220px', borderRadius: '50%', objectFit: 'cover', backgroundColor: '#fff', border: `${(tipoEvento === 'verde' || tipoEvento === 'vermelho') ? '12px' : '8px'} solid ${corTema}`, boxShadow: `0 0 ${(tipoEvento === 'verde' || tipoEvento === 'vermelho') ? '60px' : '40px'} ${corTema}`, transition: 'all 0.3s' }} />
                  <h3 style={{ marginTop: '20px', color: '#fff', fontWeight: 'bold', fontSize: (tipoEvento === 'verde' || tipoEvento === 'vermelho') ? '26px' : '20px', letterSpacing: '0.5px', textShadow: '2px 2px 5px rgba(0,0,0,0.8)' }}>{nomeHumano}</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1, backgroundColor: '#1a1f4d', borderRadius: '15px', border: `4px solid ${corTema}`, overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}>
                  {(tipoEvento === 'verde' || tipoEvento === 'vermelho') && (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)', padding: '10px 15px', borderBottom: `2px solid rgba(255,255,255,0.1)` }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <div style={{ width: '15px', height: '15px', borderRadius: '50%', backgroundColor: '#27C93F' }}></div>
                        <div style={{ width: '15px', height: '15px', borderRadius: '50%', backgroundColor: '#FFBD2E' }}></div>
                        <div style={{ width: '15px', height: '15px', borderRadius: '50%', backgroundColor: '#FF5F56' }}></div>
                      </div>
                    </div>
                  )}
                  <div style={{ flex: 1, padding: '30px 40px', display: 'flex', flexDirection: 'column', position: 'relative', alignItems: 'center' }}>
                    {!(tipoEvento === 'verde' || tipoEvento === 'vermelho') && (
                      <div style={{ position: 'absolute', top: '15px', right: '20px', fontSize: '18px', fontWeight: 'bold', color: '#FFF', backgroundColor: 'rgba(0,0,0,0.3)', padding: '5px 10px', borderRadius: '8px' }}>⏱️ {eventoCasaTimer}s</div>
                    )}
                    {isNovaDescoberta && (<div style={{ backgroundColor: '#FFB300', color: '#1a1f4d', padding: '5px 15px', borderRadius: '20px', fontWeight: '900', fontSize: '14px', marginBottom: '10px', textTransform: 'uppercase', boxShadow: '0 0 20px rgba(255, 179, 0, 0.8)', animation: 'pulseRed 1s infinite alternate', border: '2px solid #fff' }}>🌟 NOVA DESCOBERTA REGISTRADA NO GUIA!</div>)}
                    <h2 style={{ color: corTema, marginBottom: '20px', marginTop: isNovaDescoberta ? '0' : '20px', fontSize: (tipoEvento === 'verde' || tipoEvento === 'vermelho') ? '38px' : '26px', textTransform: 'uppercase', textAlign: 'center', letterSpacing: '1px' }}>{cartaEventoAtual.titulo}</h2>
                    {(tipoEvento === 'verde' || tipoEvento === 'vermelho') ? (
                      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '20px 0', userSelect: 'none' }}>
                        <span style={{ fontSize: '110px', letterSpacing: '12px', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.3))', animation: 'floatIcon 3s ease-in-out infinite' }}>{cartaEventoAtual.emojis || (tipoEvento === 'verde' ? '🛡️✅' : '⚠️🚨')}</span>
                      </div>
                    ) : (
                      <div style={{ width: '100%', height: '220px', backgroundColor: 'rgba(255,255,255,0.05)', border: '2px dashed rgba(255,255,255,0.2)', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '20px' }}><span style={{ color: '#ccc', fontSize: '18px' }}>🖼️ IMAGEM DA CENA</span></div>
                    )}
                    <p style={{ fontSize: (tipoEvento === 'verde' || tipoEvento === 'vermelho') ? '24px' : '18px', lineHeight: '1.5', marginBottom: '25px', textAlign: 'center', padding: (tipoEvento === 'verde' || tipoEvento === 'vermelho') ? '0 40px' : '0 20px' }}>{renderTextWithTooltips(cartaEventoAtual.texto)}</p>
                    <div style={{ backgroundColor: corTema, color: 'white', padding: (tipoEvento === 'verde' || tipoEvento === 'vermelho') ? '20px 40px' : '15px 30px', borderRadius: '10px', fontSize: (tipoEvento === 'verde' || tipoEvento === 'vermelho') ? '28px' : '22px', fontWeight: 'bold', textAlign: 'center', textTransform: 'uppercase', width: '80%', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>{cartaEventoAtual.efeitoTexto}</div>
                  </div>
                </div>
                {tipoEvento === 'vermelho' && (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', width: '350px', flexShrink: 0 }}>
                    {/* 1. Conselho */}
                    <div style={{ width: '100%', backgroundColor: 'rgba(30, 25, 60, 0.95)', border: '2px solid #F44336', borderRadius: '15px', padding: '25px', display: 'flex', flexDirection: 'column', boxShadow: '0 10px 20px rgba(0,0,0,0.5)' }}>
                      <h3 style={{ color: '#FFB300', fontSize: '22px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px', textTransform: 'uppercase' }}><span style={{ fontSize: '24px' }}>💡</span> CONSELHO:</h3>
                      <p style={{ color: '#e0e0e0', fontSize: '20px', lineHeight: '1.6' }}>{renderTextWithTooltips(cartaEventoAtual.conselho)}</p>
                    </div>
                    {/* 2. Avatar fora, em baixo do conselho */}
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                      <img src={imgPersonagem} alt={nomePersonagem} style={{ width: '200px', height: '200px', borderRadius: '50%', objectFit: 'cover', backgroundColor: '#fff', border: `10px solid ${corTema}`, boxShadow: `0 0 50px ${corTema}`, transition: 'all 0.3s' }} />
                      <h3 style={{ marginTop: '15px', color: '#fff', fontWeight: 'bold', fontSize: '22px', letterSpacing: '0.5px', textShadow: '2px 2px 5px rgba(0,0,0,0.8)' }}>{nomePersonagem}</h3>
                    </div>
                  </div>
                )}
                {tipoEvento === 'verde' && (
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                    <img src={imgPersonagem} alt={nomePersonagem} style={{ width: '250px', height: '250px', borderRadius: '50%', objectFit: 'cover', backgroundColor: '#fff', border: `12px solid ${corTema}`, boxShadow: `0 0 60px ${corTema}`, transition: 'all 0.3s' }} />
                    <h3 style={{ marginTop: '20px', color: '#fff', fontWeight: 'bold', fontSize: '26px', letterSpacing: '0.5px', textShadow: '2px 2px 5px rgba(0,0,0,0.8)' }}>{nomePersonagem}</h3>
                  </div>
                )}
              </div>
              {podeContinuarEvento && (
                <div style={{ position: 'absolute', bottom: '40px', color: '#aaa', fontSize: '20px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1.5px', animation: 'pulseRed 1.5s infinite alternate' }}>
                  🖱️ Clique em qualquer lugar para continuar
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '50px', maxWidth: '1000px', width: '95%', opacity: estiloModal.opacity, transform: estiloModal.transform, transition: 'all 0.5s cubic-bezier(0.25, 1, 0.5, 1)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                <img src={imagemAvatar} alt="Bot Avatar" style={{ width: '250px', height: '250px', borderRadius: '50%', objectFit: 'cover', backgroundColor: '#fff', border: `10px solid ${corTema}`, boxShadow: `0 0 45px ${corTema}` }} />
                <h3 style={{ marginTop: '20px', color: '#fff', fontWeight: 'bold', fontSize: '26px', letterSpacing: '0.5px', textShadow: '2px 2px 6px rgba(0,0,0,0.8)' }}>{getNomeJogadorOuBot(jogadorAtivo)}</h3>
              </div>
              <div style={{ flex: 1, backgroundColor: '#1a1f4d', borderRadius: '20px', border: `5px solid ${corTema}`, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 15px 40px rgba(0,0,0,0.6)' }}>
                {(tipoEvento === 'verde' || tipoEvento === 'vermelho') && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)', padding: '10px 15px', borderBottom: `2px solid rgba(255,255,255,0.1)` }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <div style={{ width: '15px', height: '15px', borderRadius: '50%', backgroundColor: '#27C93F' }}></div>
                      <div style={{ width: '15px', height: '15px', borderRadius: '50%', backgroundColor: '#FFBD2E' }}></div>
                      <div style={{ width: '15px', height: '15px', borderRadius: '50%', backgroundColor: '#FF5F56' }}></div>
                    </div>
                  </div>
                )}
                <div style={{ padding: '45px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '25px' }}>
                  <h2 style={{ color: corTema, fontSize: '32px', fontWeight: '900', textTransform: 'uppercase', margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>{tipoEvento === 'vermelho' ? `${getNomeJogadorOuBot(jogadorAtivo)} CAIU EM UM GOLPE!` : `${getNomeJogadorOuBot(jogadorAtivo)} SE PROTEGEU!`}</h2>
                  <h3 style={{ color: '#fff', fontSize: '28px', fontWeight: 'bold', margin: 0, fontStyle: 'italic', opacity: 0.9 }}>"{cartaEventoAtual.titulo}"</h3>
                  <div style={{ backgroundColor: corTema, color: 'white', padding: '18px 35px', borderRadius: '12px', fontSize: '28px', fontWeight: '900', textTransform: 'uppercase', width: '100%', boxShadow: '0 6px 15px rgba(0,0,0,0.3)' }}>{cartaEventoAtual.efeitoTexto}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TELA PRINCIPAL DE JOGO: SEM A ANIMAÇÃO DE ENTRADA QUE CAUSAVA BUGS */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', justifyContent: 'center', alignItems: 'center', padding: '0px', paddingTop: '0px' }}>
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center', maxWidth: '1600px', width: '100%', padding: '20px', borderRadius: '20px' }}>

          <HUDLateral
            rodadaAtual={rodadaAtual} isRodadaGlobal={isRodadaGlobal} rodadasParaGlobal={rodadasParaGlobal}
            placarHUD={placarHUD} isSegurancaAtiva={isSegurancaAtiva} seguranca={seguranca} handleSairLogo={() => setMostrarConfirmacaoSair(true)}
            loopSize={loopSize} rodadaFase={rodadaFase}
            tabuleiroNome={MAPAS[tabuleiroId].nome}
          />

          {/* Tabuleiro Limpo */}
          <div id="game-container" style={{ width: '1160px', height: '750px', position: 'relative', borderRadius: '10px', overflow: 'hidden', flexShrink: 1 }}></div>
        </div>
      </div>

      <PainelAcoes
        isRolling={isRolling} textoDado={textoDado} isRodadaGlobal={isRodadaGlobal} isPlayerTurn={isPlayerTurn}
        isSegurancaAtiva={isSegurancaAtiva} tabuleiroId={tabuleiroId} rolarDadoMove={rolarDadoMove}
        setMostrarConfirmacaoSair={setMostrarConfirmacaoSair} dadoSelecionado={dadoSelecionado}
        onOpenRegras={() => setMostrarRegras(true)}
        onOpenCodyHelp={() => setCodyHelpAberto(true)}
        codyHelpUses={codyHelpUses}
      />

      {/* DIE ROLL VISUAL SIMULATION OVERLAY */}
      {dadoVisual.ativo && (
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(10, 15, 50, 0.7)', zIndex: 7000,
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <div style={{
            display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '80px',
            backgroundColor: 'transparent',
            textAlign: 'center'
          }}>
            {/* Left side: Avatar and name */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <img
                src={mappedAvatars[dadoVisual.jogadorIndex]?.n}
                alt="Avatar"
                style={{
                  width: '180px', height: '180px',
                  borderRadius: '50%', objectFit: 'cover',
                  backgroundColor: '#fff',
                  border: `8px solid ${CORES_JOGADORES[dadoVisual.jogadorIndex]}`,
                  boxShadow: `0 0 35px ${CORES_JOGADORES[dadoVisual.jogadorIndex]}`
                }}
              />
              <h3 style={{
                marginTop: '15px', color: '#fff', fontWeight: 'bold', fontSize: '28px',
                textShadow: '2px 2px 8px rgba(0,0,0,0.8)', textTransform: 'uppercase'
              }}>
                {getNomeJogadorOuBot(dadoVisual.jogadorIndex)}
              </h3>
            </div>

            {/* Right side: The giant rolling die */}
            <div style={{
              width: '180px', height: '180px',
              backgroundColor: dadoVisual.tipo === 4 ? '#00C853' : (dadoVisual.tipo === 8 ? '#9B59B6' : '#FFB300'),
              color: dadoVisual.tipo === 6 ? '#000' : '#fff',
              border: '6px solid #fff',
              borderRadius: '24px',
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              fontSize: '96px', fontWeight: '900',
              boxShadow: dadoVisual.finalizado
                ? `0 0 50px ${dadoVisual.tipo === 4 ? '#00C853' : (dadoVisual.tipo === 8 ? '#9B59B6' : '#FFB300')}`
                : '0 12px 0 rgba(0,0,0,0.35), 0 0 25px rgba(255,255,255,0.15)',
              transform: dadoVisual.finalizado ? 'scale(1.25)' : 'scale(1)',
              transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            }}>
              {dadoVisual.numero}
            </div>
          </div>
        </div>
      )}

      {/* ANIMAÇÃO DE ENTRADA DO JOGO */}
      {isEnteringGame && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundImage: `linear-gradient(to top, rgba(10, 15, 50, 0.9) 0%, rgba(10, 15, 50, 0.6) 100%), url('${ARTES_FASES[tabuleiroId - 1]}')`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          zIndex: 9999, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
          animation: 'fadeOutOverlay 1.5s forwards', animationDelay: '0.5s',
          fontFamily: 'sans-serif'
        }}>
          <style>{`@keyframes fadeOutOverlay { 0% { opacity: 1; } 100% { opacity: 0; pointer-events: none; } }`}</style>

          <div style={{
            backgroundColor: 'rgba(10, 15, 50, 0.85)',
            border: '3px solid #00C853',
            borderRadius: '24px',
            padding: '40px 50px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            maxWidth: '800px',
            width: '90%',
            boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
            gap: '20px'
          }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#00C853', textTransform: 'uppercase', letterSpacing: '2px' }}>
              INICIANDO PARTIDA...
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', textAlign: 'center' }}>
              <h2 style={{ color: '#fff', fontSize: '32px', margin: 0, fontWeight: 'bold' }}>
                <span style={{ color: '#00C853' }}>Nível:</span> {tabuleiroId}
              </h2>
              <h1 style={{ color: '#fff', fontSize: '42px', margin: 0, fontWeight: '900', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {tabuleiroNomeCompleto.split(" - ")[1] || tabuleiroNomeCompleto}
              </h1>
              <h3 style={{ color: '#fff', fontSize: '24px', margin: 0, fontWeight: 'bold', lineHeight: '1.4' }}>
                <span style={{ color: '#00C853' }}>Categorias:</span> {MAPAS[tabuleiroId]?.tema}
              </h3>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}