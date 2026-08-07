// ===================================================================
// audioManager.js — Gerenciador Central de Áudio do Segurança em Jogo
// ===================================================================
// Controla BGM (músicas de fundo) e SFX (efeitos sonoros).
// Oferece fade in, fade out, crossfade, volume separado para BGM/SFX,
// e randomização de variações de efeitos.

// ── Imports de BGM ────────────────────────────────────────
import bgm_fase_1 from './bgm/bgm_fase_1.mp3';
import bgm_fase_2 from './bgm/bgm_fase_2.mp3';
import bgm_fase_3 from './bgm/bgm_fase_3.mp3';
import bgm_fase_4 from './bgm/bgm_fase_4.mp3';
import bgm_minigame_1 from './bgm/bgm_minigame_1.mp3';
import bgm_minigame_2 from './bgm/bgm_minigame_2.mp3';
import bgm_preparacao from './bgm/bgm_preparacao.mp3';

// ── Imports de SFX ────────────────────────────────────────
import latido_1 from './sfx/latido_1.mp3';
import latido_2 from './sfx/latido_2.mp3';
import miado_1 from './sfx/miado_1.mp3';
import miado_2 from './sfx/miado_2.mp3';
import choro_cachorro from './sfx/choro_cachorro.mp3';
import rosnado_gato_1 from './sfx/rosnado_gato_1.mp3';
import rosnado_gato_2 from './sfx/rosnado_gato_2.mp3';
import sfx_dado_resultado from './sfx/sfx_dado_resultado.mp3';
import sfx_derrota_tabuleiro from './sfx/sfx_derrota_tabuleiro.mp3';
import sfx_escolha_carta from './sfx/sfx_escolha_carta.mp3';
import sfx_inicio_fase_1 from './sfx/sfx_inicio_fase_1.mp3';
import sfx_inicio_fase_2 from './sfx/sfx_inicio_fase_2.mp3';
import sfx_inicio_fase_3 from './sfx/sfx_inicio_fase_3_.mp3';
import sfx_negativo_1 from './sfx/sfx_negativo_1.mp3';
import sfx_negativo_2 from './sfx/sfx_negativo_2.mp3';
import sfx_negativo_3 from './sfx/sfx_negativo_3.mp3';
import sfx_negativo_4 from './sfx/sfx_negativo_4.mp3';
import sfx_negativo_5 from './sfx/sfx_negativo_5.mp3';
import sfx_positivo_1 from './sfx/sfx_positivo_1.mp3';
import sfx_positivo_2 from './sfx/sfx_positivo_2.mp3';
import sfx_positivo_3 from './sfx/sfx_positivo_3.mp3';
import sfx_positivo_4 from './sfx/sfx_positivo_4.mp3';
import sfx_rolar_dado from './sfx/sfx_rolar_dado.mp3';
import sfx_timer_tick from './sfx/sfx_timer_tick.mp3';
import sfx_ui_abrir_modal from './sfx/sfx_ui_abrir_modal.mp3';
import sfx_ui_click from './sfx/sfx_ui_click.mp3';
import sfx_ui_fechar_modal from './sfx/sfx_ui_fechar_modal.mp3';

import sfx_vazamento from './sfx/sfx_vazamento.mp3';
import sfx_vitoria_tabuleiro from './sfx/sfx_vitoria_tabuleiro.mp3';

// ── Mapeamento de BGM ─────────────────────────────────────
const BGM_MAP = {
  landing: bgm_fase_4,         // Por enquanto usa bgm_fase_4 como landing
  prologo: bgm_minigame_2,     // Prólogo usa bgm_minigame_2
  preparacao: bgm_preparacao,
  fase_1: bgm_fase_1,
  fase_2: bgm_fase_2,
  fase_3: bgm_fase_3,
  fase_4: bgm_fase_4,
  minigame_1: bgm_minigame_1,
  minigame_2: bgm_minigame_2,
};

// ── Mapeamento de SFX (com variações) ─────────────────────
// Efeitos com variações usam arrays; sorteia aleatoriamente ao tocar
const SFX_MAP = {
  latido: [latido_1, latido_2],
  miado: [miado_1, miado_2],
  choro_cachorro: choro_cachorro,
  rosnado_gato: [rosnado_gato_1, rosnado_gato_2],
  glitch: sfx_negativo_2,  // sfx_glitch é o sfx_negativo_2
  dado_resultado: sfx_dado_resultado,
  derrota_tabuleiro: sfx_derrota_tabuleiro,
  escolha_carta: sfx_escolha_carta,
  inicio_fase: [sfx_inicio_fase_1, sfx_inicio_fase_2, sfx_inicio_fase_3],
  negativo: [sfx_negativo_1, sfx_negativo_2, sfx_negativo_3, sfx_negativo_4, sfx_negativo_5],
  positivo: [sfx_positivo_1, sfx_positivo_2, sfx_positivo_3, sfx_positivo_4],
  rolar_dado: sfx_rolar_dado,
  timer_tick: sfx_timer_tick,
  ui_abrir_modal: sfx_ui_abrir_modal,
  ui_click: sfx_ui_click,
  ui_fechar_modal: sfx_ui_fechar_modal,

  vazamento: sfx_vazamento,
  vitoria_tabuleiro: sfx_vitoria_tabuleiro,
};

// ── Estado interno ────────────────────────────────────────
let currentBGM = null;          // Audio element tocando agora
let currentBGMKey = null;       // Chave da BGM atual (ex: 'fase_1')
let overlayBGM = null;          // Audio element de overlay (minigames)
let overlayBGMKey = null;       // Chave da BGM de overlay
let bgmVolume = 0.25;           // Volume da música (0 a 1) — mais baixo por padrão
let sfxVolume = 0.5;            // Volume dos efeitos (0 a 1)
let isMuted = false;            // Mute geral (master)
let isBGMMuted = false;         // Mute independente para BGM
let isSFXMuted = false;         // Mute independente para SFX
let fadeIntervals = [];         // Guarda intervalos de fade ativos para poder cancelar

// Pool de Audio elements reutilizáveis para SFX
const sfxPool = [];
const MAX_SFX_POOL = 10;

// Carrega preferências do localStorage
try {
  const savedBGMVol = localStorage.getItem('audio_bgm_volume');
  const savedSFXVol = localStorage.getItem('audio_sfx_volume');
  const savedMute = localStorage.getItem('audio_muted');
  const savedBGMMute = localStorage.getItem('audio_bgm_muted');
  const savedSFXMute = localStorage.getItem('audio_sfx_muted');
  if (savedBGMVol !== null) bgmVolume = parseFloat(savedBGMVol);
  if (savedSFXVol !== null) sfxVolume = parseFloat(savedSFXVol);
  if (savedMute !== null) isMuted = savedMute === 'true';
  if (savedBGMMute !== null) isBGMMuted = savedBGMMute === 'true';
  if (savedSFXMute !== null) isSFXMuted = savedSFXMute === 'true';
} catch (e) { /* localStorage indisponível */ }

// ── Funções de persistência ───────────────────────────────
function savePreferences() {
  try {
    localStorage.setItem('audio_bgm_volume', bgmVolume.toString());
    localStorage.setItem('audio_sfx_volume', sfxVolume.toString());
    localStorage.setItem('audio_muted', isMuted.toString());
    localStorage.setItem('audio_bgm_muted', isBGMMuted.toString());
    localStorage.setItem('audio_sfx_muted', isSFXMuted.toString());
  } catch (e) { /* localStorage indisponível */ }
}

// ── Função utilitária: limpa intervalos de fade ───────────
function clearFadeIntervals() {
  fadeIntervals.forEach(id => clearInterval(id));
  fadeIntervals = [];
}

// ── Escolher variação aleatória ───────────────────────────
function pickVariation(entry) {
  if (Array.isArray(entry)) {
    return entry[Math.floor(Math.random() * entry.length)];
  }
  return entry;
}

// ═══════════════════════════════════════════════════════════
// API PÚBLICA — BGM (Músicas de Fundo)
// ═══════════════════════════════════════════════════════════

/**
 * Toca uma música de fundo com fade in opcional.
 * @param {string} key - Chave do BGM_MAP (ex: 'fase_1', 'landing', 'preparacao')
 * @param {object} options - { fadeIn: ms (default 800), loop: bool (default true) }
 */
export function playBGM(key, options = {}) {
  const { fadeIn = 800, loop = true } = options;
  const src = BGM_MAP[key];
  if (!src) {
    console.warn(`[AudioManager] BGM "${key}" não encontrada no mapa.`);
    return;
  }

  // Se já está tocando a mesma música, não faz nada
  if (currentBGMKey === key && currentBGM && !currentBGM.paused) return;

  // Para a BGM atual sem fade (o crossfade cuida disso se necessário)
  if (currentBGM) {
    currentBGM.pause();
    currentBGM.currentTime = 0;
  }

  const audio = new Audio(src);
  audio.loop = loop;
  audio.volume = 0;
  currentBGM = audio;
  currentBGMKey = key;

  if (isMuted || isBGMMuted) {
    audio.volume = 0;
    audio.play().catch(() => { });
    return;
  }

  audio.play().catch(() => { });

  // Fade in
  const targetVol = bgmVolume;
  const steps = 20;
  const increment = targetVol / steps;
  const interval = fadeIn / steps;
  let step = 0;

  const fadeId = setInterval(() => {
    step++;
    audio.volume = Math.min(increment * step, targetVol);
    if (step >= steps) {
      clearInterval(fadeId);
    }
  }, interval);
  fadeIntervals.push(fadeId);
}

/**
 * Para a música de fundo atual com fade out opcional.
 * @param {number} fadeOut - Duração do fade out em ms (default 600)
 */
export function stopBGM(fadeOut = 600) {
  if (!currentBGM) return;

  const audio = currentBGM;
  const startVol = audio.volume;

  if (fadeOut <= 0 || isMuted || isBGMMuted) {
    audio.pause();
    audio.currentTime = 0;
    currentBGM = null;
    currentBGMKey = null;
    return;
  }

  const steps = 20;
  const decrement = startVol / steps;
  const interval = fadeOut / steps;
  let step = 0;

  const fadeId = setInterval(() => {
    step++;
    audio.volume = Math.max(startVol - decrement * step, 0);
    if (step >= steps) {
      clearInterval(fadeId);
      audio.pause();
      audio.currentTime = 0;
      if (currentBGM === audio) {
        currentBGM = null;
        currentBGMKey = null;
      }
    }
  }, interval);
  fadeIntervals.push(fadeId);
}

/**
 * Transição suave entre duas músicas (crossfade).
 * @param {string} nextKey - Chave da próxima BGM
 * @param {number} duration - Duração do crossfade em ms (default 800)
 */
export function crossfadeBGM(nextKey, duration = 800) {
  const nextSrc = BGM_MAP[nextKey];
  if (!nextSrc) {
    console.warn(`[AudioManager] BGM "${nextKey}" não encontrada no mapa.`);
    return;
  }

  // Se já está tocando a mesma, ignorar
  if (currentBGMKey === nextKey && currentBGM && !currentBGM.paused) return;

  const oldAudio = currentBGM;
  const oldStartVol = oldAudio ? oldAudio.volume : 0;

  // Cria nova
  const newAudio = new Audio(nextSrc);
  newAudio.loop = true;
  newAudio.volume = 0;
  currentBGM = newAudio;
  currentBGMKey = nextKey;

  if (isMuted || isBGMMuted) {
    if (oldAudio) { oldAudio.pause(); oldAudio.currentTime = 0; }
    newAudio.play().catch(() => { });
    return;
  }

  newAudio.play().catch(() => { });

  const steps = 20;
  const interval = duration / steps;
  let step = 0;

  const fadeId = setInterval(() => {
    step++;
    const progress = step / steps;

    // Fade out da antiga
    if (oldAudio) {
      oldAudio.volume = Math.max(oldStartVol * (1 - progress), 0);
    }
    // Fade in da nova
    newAudio.volume = Math.min(bgmVolume * progress, bgmVolume);

    if (step >= steps) {
      clearInterval(fadeId);
      if (oldAudio) {
        oldAudio.pause();
        oldAudio.currentTime = 0;
      }
    }
  }, interval);
  fadeIntervals.push(fadeId);
}

/**
 * Baixa o volume da BGM atual temporariamente (para minigame overlay).
 * @param {number} targetVolume - Volume alvo (ex: 0.15)
 * @param {number} duration - Duração do duck em ms
 */
export function duckBGM(targetVolume = 0.15, duration = 400) {
  if (!currentBGM || isMuted || isBGMMuted) return;
  const audio = currentBGM;
  const startVol = audio.volume;
  const steps = 15;
  const decrement = (startVol - targetVolume) / steps;
  const interval = duration / steps;
  let step = 0;

  const fadeId = setInterval(() => {
    step++;
    audio.volume = Math.max(startVol - decrement * step, targetVolume);
    if (step >= steps) clearInterval(fadeId);
  }, interval);
  fadeIntervals.push(fadeId);
}

/**
 * Restaura o volume da BGM ao volume normal após duck.
 * @param {number} duration - Duração para restaurar
 */
export function unduckBGM(duration = 400) {
  if (!currentBGM || isMuted || isBGMMuted) return;
  const audio = currentBGM;
  const startVol = audio.volume;
  const targetVol = bgmVolume;
  const steps = 15;
  const increment = (targetVol - startVol) / steps;
  const interval = duration / steps;
  let step = 0;

  const fadeId = setInterval(() => {
    step++;
    audio.volume = Math.min(startVol + increment * step, targetVol);
    if (step >= steps) clearInterval(fadeId);
  }, interval);
  fadeIntervals.push(fadeId);
}

/**
 * Toca uma BGM de overlay (minigames) sem resetar a BGM da fase.
 * A BGM da fase é pausada mantendo seu currentTime e o volume é restaurado de onde parou ao sair.
 */
export function playOverlayBGM(key, options = {}) {
  const src = BGM_MAP[key];
  if (!src) return;

  // Pausa a BGM principal mantendo o currentTime intacto!
  if (currentBGM && currentBGM !== overlayBGM) {
    currentBGM.pause();
  }

  if (overlayBGM) {
    overlayBGM.pause();
    overlayBGM.currentTime = 0;
  }

  const audio = new Audio(src);
  audio.loop = options.loop !== undefined ? options.loop : true;
  audio.volume = 0;
  overlayBGM = audio;
  overlayBGMKey = key;

  if (isMuted || isBGMMuted) {
    audio.volume = 0;
    audio.play().catch(() => { });
    return;
  }

  audio.play().catch(() => { });

  const steps = 15;
  const increment = bgmVolume / steps;
  const interval = (options.fadeIn || 600) / steps;
  let step = 0;

  const fadeId = setInterval(() => {
    step++;
    audio.volume = Math.min(increment * step, bgmVolume);
    if (step >= steps) clearInterval(fadeId);
  }, interval);
  fadeIntervals.push(fadeId);
}

/**
 * Para a BGM de minigame e despausa a BGM da fase de onde ela parou.
 */
export function stopOverlayBGM(duration = 600) {
  if (!overlayBGM) {
    if (currentBGM && currentBGM.paused && !isMuted && !isBGMMuted) {
      currentBGM.play().catch(() => { });
    }
    return;
  }

  const audio = overlayBGM;
  const startVol = audio.volume;

  const finishStop = () => {
    audio.pause();
    audio.currentTime = 0;
    overlayBGM = null;
    overlayBGMKey = null;

    // Despausa a BGM da fase exatamente do segundo em que parou!
    if (currentBGM && !isMuted && !isBGMMuted) {
      currentBGM.volume = 0;
      currentBGM.play().catch(() => { });

      const steps = 15;
      const increment = bgmVolume / steps;
      const interval = duration / steps;
      let step = 0;

      const fadeId = setInterval(() => {
        step++;
        if (currentBGM) {
          currentBGM.volume = Math.min(increment * step, bgmVolume);
        }
        if (step >= steps) clearInterval(fadeId);
      }, interval);
      fadeIntervals.push(fadeId);
    }
  };

  if (duration <= 0 || isMuted || isBGMMuted) {
    finishStop();
    return;
  }

  const steps = 15;
  const decrement = startVol / steps;
  const interval = duration / steps;
  let step = 0;

  const fadeId = setInterval(() => {
    step++;
    audio.volume = Math.max(startVol - decrement * step, 0);
    if (step >= steps) {
      clearInterval(fadeId);
      finishStop();
    }
  }, interval);
  fadeIntervals.push(fadeId);
}

// ═══════════════════════════════════════════════════════════
// API PÚBLICA — SFX (Efeitos Sonoros)
// ═══════════════════════════════════════════════════════════

/**
 * Toca um efeito sonoro. Se tiver variações, sorteia uma aleatoriamente.
 * @param {string} key - Chave do SFX_MAP (ex: 'positivo', 'latido', 'ui_click')
 * @param {object} options - { volume: 0-1 (override), loop: bool }
 * @returns {HTMLAudioElement|null} - Referência ao elemento de áudio (útil para parar depois)
 */
export function playSFX(key, options = {}) {
  if (isMuted || isSFXMuted) return null;

  const entry = SFX_MAP[key];
  if (!entry) {
    console.warn(`[AudioManager] SFX "${key}" não encontrado no mapa.`);
    return null;
  }

  const src = pickVariation(entry);
  const vol = options.volume !== undefined ? options.volume : sfxVolume;

  const audio = new Audio(src);
  audio.volume = Math.min(vol, 1);
  audio.loop = options.loop || false;
  audio.play().catch(() => { });

  // Cleanup automático quando terminar
  audio.addEventListener('ended', () => {
    audio.src = '';
  }, { once: true });

  return audio;
}

/**
 * Toca um SFX e aplica fade out depois de um tempo.
 * Útil para alarmes como sfx_vazamento.
 * @param {string} key - Chave do SFX
 * @param {number} playDuration - Tempo em ms antes de começar o fade out
 * @param {number} fadeOutDuration - Duração do fade out em ms
 */
export function playSFXWithFadeOut(key, playDuration = 3000, fadeOutDuration = 500) {
  const audio = playSFX(key);
  if (!audio) return null;

  setTimeout(() => {
    const startVol = audio.volume;
    const steps = 15;
    const decrement = startVol / steps;
    const interval = fadeOutDuration / steps;
    let step = 0;

    const fadeId = setInterval(() => {
      step++;
      audio.volume = Math.max(startVol - decrement * step, 0);
      if (step >= steps) {
        clearInterval(fadeId);
        audio.pause();
        audio.src = '';
      }
    }, interval);
  }, playDuration);

  return audio;
}

/**
 * Para um SFX específico (retornado por playSFX).
 * @param {HTMLAudioElement} audio - Referência ao áudio
 */
export function stopSFX(audio) {
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
}

// ═══════════════════════════════════════════════════════════
// API PÚBLICA — Controle de Volume e Mute
// ═══════════════════════════════════════════════════════════

export function setBGMVolume(vol) {
  bgmVolume = Math.max(0, Math.min(1, vol));
  if (currentBGM && !isMuted && !isBGMMuted) {
    currentBGM.volume = bgmVolume;
  }
  if (overlayBGM && !isMuted && !isBGMMuted) {
    overlayBGM.volume = bgmVolume;
  }
  savePreferences();
}

export function setSFXVolume(vol) {
  sfxVolume = Math.max(0, Math.min(1, vol));
  savePreferences();
}

export function getBGMVolume() { return bgmVolume; }
export function getSFXVolume() { return sfxVolume; }

export function toggleMute() {
  isMuted = !isMuted;
  if (isMuted && currentBGM) {
    currentBGM.volume = 0;
  } else if (!isMuted && !isBGMMuted && currentBGM) {
    currentBGM.volume = bgmVolume;
  }
  savePreferences();
  return isMuted;
}

export function setMuted(mute) {
  isMuted = mute;
  if (isMuted && currentBGM) {
    currentBGM.volume = 0;
  } else if (!isMuted && !isBGMMuted && currentBGM) {
    currentBGM.volume = bgmVolume;
  }
  savePreferences();
}

export function getIsMuted() { return isMuted; }

// ── Mute independente BGM ─────────────────────────────────
export function setBGMMuted(mute) {
  isBGMMuted = mute;
  if (currentBGM) {
    if (mute || isMuted) {
      currentBGM.volume = 0;
    } else {
      currentBGM.volume = bgmVolume;
    }
  }
  savePreferences();
}

export function getIsBGMMuted() { return isBGMMuted; }

// ── Mute independente SFX ─────────────────────────────────
export function setSFXMuted(mute) {
  isSFXMuted = mute;
  savePreferences();
}

export function getIsSFXMuted() { return isSFXMuted; }

/**
 * Retorna a chave da BGM atualmente tocando.
 */
export function getCurrentBGMKey() { return currentBGMKey; }

/**
 * Cleanup geral — para tudo e libera recursos.
 */
export function cleanupAudio() {
  clearFadeIntervals();
  if (overlayBGM) {
    overlayBGM.pause();
    overlayBGM.currentTime = 0;
    overlayBGM = null;
    overlayBGMKey = null;
  }
  if (currentBGM) {
    currentBGM.pause();
    currentBGM.currentTime = 0;
    currentBGM = null;
    currentBGMKey = null;
  }
}

/**
 * Pré-carrega todos os arquivos de áudio (BGM e SFX) em background
 * para hospedagem na Vercel/Web sem atrasos.
 */
export function preloadAllAudio() {
  const bgmSources = Object.values(BGM_MAP);
  const sfxSources = Object.values(SFX_MAP).flat();
  const allSources = [...bgmSources, ...sfxSources];

  allSources.forEach(src => {
    if (!src) return;
    const a = new Audio();
    a.preload = 'auto';
    a.src = src;
  });
}

// Inicia o pré-carregamento dos áudios automaticamente
try {
  preloadAllAudio();
} catch (e) { }
