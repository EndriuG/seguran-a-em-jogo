import React, { useState, useEffect, useRef } from 'react';
import imgCody from '../assets/cody.png';
import imgCatware from '../assets/catware.png';
import { renderTextWithTooltips } from '../game/glossary';
import { playSFX, playSFXWithFadeOut } from '../audio/audioManager';

// Eagerly import all assets in the assets folder to allow dynamic expressions loading without compile errors
const ASSETS = import.meta.glob('../assets/*', { eager: true });

// Static imports for player avatar expressions
import imgAvatar1Neutro from '../assets/player_masc_1_neutro.png';
import imgAvatar1Feliz from '../assets/player_masc_1_feliz.png';
import imgAvatar1Triste from '../assets/player_masc_1_triste.png';

import imgAvatar2Neutro from '../assets/player_fem_1_neutro.png';
import imgAvatar2Feliz from '../assets/player_fem_1_feliz.png';
import imgAvatar2Triste from '../assets/player_fem_1_triste.png';

import imgAvatar3Neutro from '../assets/player_masc_2_neutro.png';
import imgAvatar3Feliz from '../assets/player_masc_2_feliz.png';
import imgAvatar3Triste from '../assets/player_masc_2_triste.png';

import imgAvatar4Neutro from '../assets/player_fem_2_neutro.png';
import imgAvatar4Feliz from '../assets/player_fem_2_feliz.png';
import imgAvatar4Triste from '../assets/player_fem_2_triste.png';

import imgFundoFrente1 from '../assets/fundo_frente_1.png';
import imgFundoFrente2 from '../assets/fundo_frente_2.png';

const AVATARES_MENU = [imgAvatar1Neutro, imgAvatar2Neutro, imgAvatar3Neutro, imgAvatar4Neutro];
const AVATARES_EXPRESSOES = [
  { neutro: imgAvatar1Neutro, feliz: imgAvatar1Feliz, triste: imgAvatar1Triste },
  { neutro: imgAvatar2Neutro, feliz: imgAvatar2Feliz, triste: imgAvatar2Triste },
  { neutro: imgAvatar3Neutro, feliz: imgAvatar3Feliz, triste: imgAvatar3Triste },
  { neutro: imgAvatar4Neutro, feliz: imgAvatar4Feliz, triste: imgAvatar4Triste }
];

// Helper functions to get expressions for Cody and CatWare dynamically with compile fallbacks
const getCodyImg = (expression) => {
  if (!expression || expression === 'neutro') return imgCody;
  const path = `../assets/cody_${expression}.png`;
  return ASSETS[path] ? ASSETS[path].default : imgCody;
};

const getCatwareImg = (expression) => {
  if (!expression || expression === 'neutro') return imgCatware;
  const path = `../assets/catware_${expression}.png`;
  return ASSETS[path] ? ASSETS[path].default : imgCatware;
};

// Roteiro do prólogo — formato padronizado com StoryIntroModal:
// Se o personagem tem chave em 'reacoes', ele está visível. Sem chave = não aparece na cena.
const SCRIPT_PROLOGO = [
  { speaker: 'cody', texto: "Olá! Que incrível ver você por aqui! Eu sou o Cody, o seu Mentor digital.", reacoes: { cody: 'feliz' } },
  { speaker: 'cody', texto: "Fico muito feliz que você tenha decidido embarcar nessa jornada. Aprender sobre segurança na internet nunca foi tão importante.", reacoes: { cody: 'feliz' } },
  //CADASTRO
  { fase: 'cadastro', speaker: 'cody', texto: "Mas antes de começarmos a nossa exploração, eu preciso saber quem é você!", reacoes: { cody: 'neutro', jogador: 'neutro' } },
  { speaker: 'cody', texto: (nome) => `Prazer em te conhecer ${nome}!`, reacoes: { cody: 'feliz', jogador: 'feliz' } },
  { speaker: 'cody', texto: "A internet é um lugar maravilhoso, cheio de oportunidades e diversão. Mas ultimamente, os perigos virtuais cresceram de forma alarmante.", reacoes: { cody: 'neutro', jogador: 'feliz' } },
  { speaker: 'cody', texto: "Pessoas perdendo contas, golpes digitais, roubos de informações... É fundamental aprendermos a nos proteger e identificar esses perigos e-...", reacoes: { cody: 'triste', jogador: 'neutro' } },
  // Entrada do CatWare (glitch)
  { speaker: 'catware', glitch: true, texto: "Hahaha! 'Identificar o que é golpe'? Conta outra, cachorrinho!", reacoes: { catware: 'feliz', cody: 'triste', jogador: 'triste' } },
  { speaker: 'catware', texto: "A internet é o meu território, e eu sou o dono das regras!", reacoes: { catware: 'feliz', cody: 'triste', jogador: 'triste' } },
  { speaker: 'cody', texto: (nome) => `Ah, não... lá vem ele. ${nome}, esse é o CatWare.`, reacoes: { cody: 'triste', catware: 'neutro', jogador: 'triste' } },
  { speaker: 'catware', texto: "O único e incomparável! Muito prazer... ou não!", reacoes: { catware: 'feliz', cody: 'triste', jogador: 'triste' } },
  { speaker: 'catware', texto: "Eu sou a personificação de todas as ameaças que vocês tanto temem.", reacoes: { catware: 'neutro', cody: 'triste', jogador: 'triste' } },
  { speaker: 'catware', texto: "Phishing, roubo de senhas, engenharia social? Fui eu!", reacoes: { catware: 'feliz', cody: 'triste', jogador: 'triste' } },
  { speaker: 'catware', texto: "Boa sorte tentando chegar ao final. Eu vou sabotar cada passo seu!", reacoes: { catware: 'feliz', cody: 'triste', jogador: 'triste' } },
  { speaker: 'cody', texto: "Nós não temos medo de você, CatWare. Nós estamos preparados!", reacoes: { cody: 'feliz', catware: 'triste', jogador: 'triste' } },
  { speaker: 'catware', texto: "Veremos, Cody. Veremos... A brincadeira mal começou! Hahaha!", reacoes: { catware: 'feliz', cody: 'triste', jogador: 'triste' } },
  // CatWare sai de cena
  { speaker: 'cody', texto: "Ufa... Ele adora fazer uma cena.", reacoes: { cody: 'triste', jogador: 'neutro' } },
  { speaker: 'cody', texto: "Olha, eu sei que o CatWare vai fazer de tudo para dificultar nossa vida.", reacoes: { cody: 'neutro', jogador: 'neutro' } },
  { speaker: 'cody', texto: "Mas, com ele por perto, nós vamos poder testar seus conhecimentos!", reacoes: { cody: 'feliz', jogador: 'feliz' } },
  { speaker: 'cody', texto: "Cada golpe que ele tentar será uma lição aprendida na prática.", reacoes: { cody: 'feliz', jogador: 'feliz' } },
  { speaker: 'cody', texto: "E não se preocupe, eu estarei ao seu lado para te ajudar a desviar das ameaças.", reacoes: { cody: 'feliz', jogador: 'feliz' } },
  { speaker: 'cody', texto: "Prepare-se para rolar os dados, administrar sua vida digital...", reacoes: { cody: 'feliz', jogador: 'feliz' } },
  { speaker: 'cody', texto: "E provar que ninguém consegue te enganar na web.", reacoes: { cody: 'feliz', jogador: 'feliz' } },
  { speaker: 'cody', texto: "Então, respire fundo... Quero que você seja bem-vindo(a) ao Segurança em Jogo!", reacoes: { cody: 'feliz', jogador: 'feliz' } }
];

export default function PrologueIntroModal({ isOpen, onComplete, onSkip, showSkipButton }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [stepIndex, setStepIndex] = useState(0);
  const [nomeInput, setNomeInput] = useState(() => localStorage.getItem('savedNomeJogador') || '');
  const [avatarInput, setAvatarInput] = useState(() => {
    const saved = localStorage.getItem('savedAvatarJogador');
    return saved !== null ? parseInt(saved, 10) : null;
  });
  const [textoDigitado, setTextoDigitado] = useState('');
  const [shakeScreen, setShakeScreen] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);
  const intervalRef = useRef(null);

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 40;
    const y = (e.clientY / window.innerHeight - 0.5) * 40;
    setMousePos({ x, y });
  };

  useEffect(() => {
    // Sempre reseta os efeitos visuais de tremer/glitch no início de cada passo do diálogo
    setShakeScreen(false);
    setIsGlitching(false);

    if (!isOpen || stepIndex >= SCRIPT_PROLOGO.length) return;

    const step = SCRIPT_PROLOGO[stepIndex];
    let fullText = typeof step.texto === 'function' ? step.texto(nomeInput || 'Jogador') : step.texto;

    setTextoDigitado('');
    let index = 0;

    let shakeTimer = null;
    // Ativa glitch se o step marca glitch: true (entrada do CatWare)
    if (step.glitch) {
      setShakeScreen(true);
      setIsGlitching(true);
      playSFX('glitch');
      shakeTimer = setTimeout(() => {
        setShakeScreen(false);
        setIsGlitching(false);
      }, 700);
    }

    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setTextoDigitado((prev) => {
        const nextChar = fullText.charAt(index);
        index++;
        if (index >= fullText.length) {
          clearInterval(intervalRef.current);
        }
        return prev + nextChar;
      });
    }, 15);

    // SFX de personagem no início de cada fala — SEMPRE toca (100%), combinando com StoryIntroModal
    if (!step.glitch) {
      const reacoes = step.reacoes || {};
      if (step.speaker === 'cody') {
        if (reacoes.cody === 'triste') {
          playSFXWithFadeOut('choro_cachorro', 700, 300);
        } else {
          playSFX('latido');
        }
      } else if (step.speaker === 'catware') {
        if (reacoes.catware === 'triste') {
          playSFX('rosnado_gato');
        } else {
          playSFX('miado');
        }
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (shakeTimer) clearTimeout(shakeTimer);
    };
  }, [stepIndex, isOpen]);

  if (!isOpen) return null;

  const currentStep = SCRIPT_PROLOGO[stepIndex] || SCRIPT_PROLOGO[SCRIPT_PROLOGO.length - 1];
  const reacoes = currentStep.reacoes || {};
  const isCodyFala = currentStep.speaker === 'cody';
  const isCatwareFala = currentStep.speaker === 'catware';

  // Visibilidade derivada de reacoes: se tem chave, está visível
  const showForm = currentStep.fase === 'cadastro';
  const showPlayer = 'jogador' in reacoes;
  const showCatware = 'catware' in reacoes;
  const showCody = 'cody' in reacoes;

  const handleNextStep = () => {
    if (stepIndex >= SCRIPT_PROLOGO.length) return;

    const step = SCRIPT_PROLOGO[stepIndex];
    let fullText = typeof step.texto === 'function' ? step.texto(nomeInput || 'Jogador') : step.texto;

    if (textoDigitado.length < fullText.length) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setTextoDigitado(fullText);
      return;
    }

    if (step.fase === 'cadastro') return; // Exige clique em Confirmar

    if (stepIndex < SCRIPT_PROLOGO.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      onComplete();
    }
  };

  const handleConfirmRegistration = () => {
    if (nomeInput.trim() === '') {
      alert("Por favor, digite seu nome!");
      return;
    }
    if (avatarInput === null) {
      alert("Por favor, selecione um avatar!");
      return;
    }
    playSFX('ui_click');
    localStorage.setItem('savedNomeJogador', nomeInput);
    localStorage.setItem('savedAvatarJogador', avatarInput.toString());
    setStepIndex(SCRIPT_PROLOGO.findIndex(s => s.texto && typeof s.texto === 'function'));
  };

  return (
    <div
      onClick={handleNextStep}
      onMouseMove={handleMouseMove}
      style={{
        width: '100vw', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: 5000,
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        backgroundColor: '#07091e', cursor: 'pointer', overflow: 'hidden',
        padding: '40px', boxSizing: 'border-box', gap: '30px'
      }}
      className={shakeScreen ? 'shake-effect' : ''}
    >
      <style>{`
        @keyframes floatSpeaker {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
        @keyframes glitchFlash {
          0% { background-color: rgba(244, 67, 54, 0); }
          25% { background-color: rgba(244, 67, 54, 0.25); }
          50% { background-color: rgba(255, 109, 0, 0.15); }
          75% { background-color: rgba(255, 214, 0, 0.1); }
          100% { background-color: rgba(244, 67, 54, 0); }
        }
        @keyframes shake {
          0% { transform: translate(1px, 1px) rotate(0deg); }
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
        @keyframes pulseText {
          0% { opacity: 0.3; }
          100% { opacity: 1; }
        }
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.85); }
          to { opacity: 1; transform: scale(1); }
        }
        .shake-effect { animation: shake 0.5s infinite; }
        .glitch-overlay { animation: glitchFlash 0.5s ease-out forwards; }
        .speaker-floating { animation: floatSpeaker 4s infinite ease-in-out; }
        .pulse-continue { animation: pulseText 0.8s infinite alternate; }
        .speaker-entry {
          animation: fadeInScale 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          display: flex; flex-direction: column; align-items: center;
        }
      `}</style>

      {/* Parallax Background */}
      <div style={{
        position: 'absolute', width: '110vw', height: '110vh', left: '-5vw', top: '-5vh',
        backgroundImage: `url(${imgFundoFrente2})`, backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: 0.25, transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`, transition: 'transform 0.1s', zIndex: 1,
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', width: '110vw', height: '110vh', left: '-5vw', top: '-5vh',
        backgroundImage: `url(${imgFundoFrente1})`, backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: 0.5, transform: `translate(${mousePos.x * 1.5}px, ${mousePos.y * 1.5}px)`, transition: 'transform 0.1s', zIndex: 2,
        pointerEvents: 'none'
      }} />

      {/* Efeito de Glitch Visual */}
      {isGlitching && (
        <div className="glitch-overlay" style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 80, pointerEvents: 'none' }} />
      )}

      {/* Botão de Pular */}
      {showSkipButton && (
        <button
          onClick={(e) => { e.stopPropagation(); onSkip(); }}
          style={{
            position: 'absolute', top: '30px', right: '40px', zIndex: 1000,
            backgroundColor: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.3)',
            color: 'rgba(255,255,255,0.7)', padding: '12px 24px', borderRadius: '10px',
            cursor: 'pointer', fontSize: '18px', fontWeight: 'bold', textTransform: 'uppercase',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => { e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'; e.target.style.color = '#fff'; }}
          onMouseOut={(e) => { e.target.style.backgroundColor = 'rgba(0,0,0,0.5)'; e.target.style.color = 'rgba(255,255,255,0.7)'; }}
        >
          Pular Introdução ⏭️
        </button>
      )}

      {/* ================= PALCO DOS PERSONAGENS ================= */}
      <div style={{
        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '60px',
        width: '100%', maxWidth: '1200px', height: '510px', position: 'relative', zIndex: 10
      }}>

        {/* JOGADOR (Esquerda) */}
        {showPlayer && (
          <div className="speaker-entry">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }} className="speaker-floating">
              <div style={{
                width: '280px', height: '280px', borderRadius: '50%', border: '8px solid #00C853',
                backgroundColor: '#fff', overflow: 'hidden',
                transform: 'scale(0.9)', opacity: 0.85, transition: 'all 0.3s ease'
              }}>
                <img
                  src={avatarInput !== null ? AVATARES_EXPRESSOES[avatarInput][reacoes.jogador || 'neutro'] : AVATARES_EXPRESSOES[0][reacoes.jogador || 'neutro']}
                  alt="Jogador"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <span style={{
                marginTop: '15px', backgroundColor: '#00C853', color: '#1a1f4d',
                padding: '6px 20px', borderRadius: '12px', fontWeight: '900',
                fontSize: '20px', textTransform: 'uppercase', letterSpacing: '1px',
                whiteSpace: 'nowrap'
              }}>
                {nomeInput || 'Jogador'}
              </span>
            </div>
          </div>
        )}

        {/* CARD DE CADASTRO (Fase: cadastro) */}
        {showForm && (
          <div className="speaker-entry" style={{ zIndex: 11 }}>
            <div style={{
              width: '420px', height: '480px',
              backgroundColor: 'rgba(10, 12, 35, 0.95)', border: '3px solid #00C853', borderRadius: '24px',
              padding: '30px',
              display: 'flex', flexDirection: 'column', boxSizing: 'border-box'
            }}>
              <h2 style={{ fontSize: '24px', color: '#00C853', margin: '0 0 20px 0', textAlign: 'center', textTransform: 'uppercase', fontWeight: 'bold' }}>Identificação</h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#aaa', textTransform: 'uppercase' }}>NOME DO JOGADOR:</label>
                <input
                  type="text"
                  value={nomeInput}
                  placeholder="Nome do Jogador"
                  onChange={(e) => setNomeInput(e.target.value)}
                  maxLength={12}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.05)', border: '2px solid rgba(255,255,255,0.15)',
                    borderRadius: '12px', padding: '12px 15px', color: '#fff', fontSize: '18px',
                    fontWeight: 'bold', outline: 'none', transition: 'border 0.3s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#00C853'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '25px' }}>
                <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#aaa', textTransform: 'uppercase', marginBottom: '5px' }}>ESCOLHA SEU AVATAR:</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  {AVATARES_MENU.map((avatar, index) => {
                    const isSelected = avatarInput === index;
                    return (
                      <div
                        key={index}
                        onClick={() => setAvatarInput(index)}
                        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}
                      >
                        <img
                          src={avatar}
                          alt={`Avatar ${index + 1}`}
                          style={{
                            width: '80px', height: '80px', objectFit: 'cover', borderRadius: '50%',
                            backgroundColor: '#1c2250',
                            border: isSelected ? '5px solid #00C853' : '3px solid transparent',
                            transform: isSelected ? 'scale(1.08)' : 'scale(1)',
                            transition: 'all 0.2s ease-out'
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={handleConfirmRegistration}
                disabled={nomeInput.trim() === '' || avatarInput === null}
                style={{
                  width: '100%', backgroundColor: '#00C853', color: '#1a1f4d',
                  fontSize: '18px', fontWeight: '900', border: 'none', borderRadius: '12px',
                  padding: '15px', cursor: (nomeInput.trim() === '' || avatarInput === null) ? 'not-allowed' : 'pointer',
                  boxShadow: '0 6px 0 #009624', transition: 'all 0.2s', textTransform: 'uppercase',
                  opacity: (nomeInput.trim() === '' || avatarInput === null) ? 0.6 : 1
                }}
              >
                Confirmar Dados 👍
              </button>
            </div>
          </div>
        )}

        {/* CATWARE (Centro, quando visível) */}
        {showCatware && (
          <div className="speaker-entry">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }} className="speaker-floating">
              <div style={{
                width: '280px', height: '280px', borderRadius: '50%', border: '8px solid #F44336',
                backgroundColor: '#3b0000', overflow: 'hidden',
                transform: 'scale(0.9)', opacity: isCatwareFala ? 1 : 0.6, transition: 'all 0.3s ease'
              }}>
                <img
                  src={getCatwareImg(reacoes.catware || 'neutro')}
                  alt="CatWare"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <span style={{
                marginTop: '15px', backgroundColor: '#F44336', color: '#fff',
                padding: '6px 20px', borderRadius: '12px', fontWeight: '900',
                fontSize: '20px', textTransform: 'uppercase', letterSpacing: '1px',
                whiteSpace: 'nowrap'
              }}>
                CatWare
              </span>
            </div>
          </div>
        )}

        {/* CODY (Direita) */}
        {showCody && (
          <div className="speaker-entry">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }} className="speaker-floating">
              <div style={{
                width: '280px', height: '280px', borderRadius: '50%', border: '8px solid #00A8FF',
                backgroundColor: '#1a1f4d', overflow: 'hidden',
                transform: 'scale(0.9)', opacity: isCodyFala ? 1 : 0.6, transition: 'all 0.3s ease'
              }}>
                <img
                  src={getCodyImg(reacoes.cody || 'neutro')}
                  alt="Cody"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <span style={{
                marginTop: '15px', backgroundColor: '#00A8FF', color: '#fff',
                padding: '6px 20px', borderRadius: '12px', fontWeight: '900',
                fontSize: '20px', textTransform: 'uppercase', letterSpacing: '1px',
                whiteSpace: 'nowrap'
              }}>
                Cody
              </span>
            </div>
          </div>
        )}

      </div>

      {/* ================= CAIXA DE DIÁLOGO INFERIOR ================= */}
      <div
        style={{
          width: '100%', maxWidth: '1000px', backgroundColor: 'rgba(26, 31, 77, 0.95)', backdropFilter: 'blur(15px)',
          border: `4px solid ${isCatwareFala ? '#F44336' : '#00A8FF'}`, borderRadius: '20px',
          padding: '30px 45px', position: 'relative', boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
          zIndex: 100, boxSizing: 'border-box', minHeight: '200px',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transition: 'border 0.5s ease'
        }}
      >
        <h3 style={{
          margin: '0 0 12px 0', fontSize: '30px', color: isCatwareFala ? '#F44336' : '#00A8FF',
          textTransform: 'uppercase', fontStyle: 'italic', fontWeight: '900', letterSpacing: '1px'
        }}>
          {isCatwareFala ? 'CatWare' : 'Cody'}
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'center' }}>
          <p style={{ fontSize: '28px', lineHeight: '1.5', color: '#fff', margin: 0, fontFamily: 'sans-serif', minHeight: '80px' }}>
            "{renderTextWithTooltips(textoDigitado)}"
          </p>
        </div>

        {/* Indicador de Continuar */}
        {currentStep && currentStep.fase !== 'cadastro' && (
          <div
            style={{
              alignSelf: 'flex-end', color: isCatwareFala ? '#FF5722' : '#FFB300', fontSize: '16px',
              fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1.5px', marginTop: '10px', userSelect: 'none'
            }}
            className="pulse-continue"
          >
            Clique na tela para continuar ↵
          </div>
        )}
      </div>

    </div>
  );
}
