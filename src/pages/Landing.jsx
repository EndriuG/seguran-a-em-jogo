import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { playBGM, crossfadeBGM, stopBGM, playSFX } from '../audio/audioManager';

import imgLogo from '../assets/logo.png';
import imgInicioCasas from '../assets/inicio_casas.png';
import imgInicioPersonagens from '../assets/inicio_personagens.png';
import PrologueIntroModal from '../components/PrologueIntroModal';
import VolumeControl from '../components/VolumeControl';

export default function Home() {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showIntroModal, setShowIntroModal] = useState(false);

  // Inicia a BGM da tela inicial (bgm_fase_4) ao montar
  useEffect(() => {
    playBGM('landing', { fadeIn: 1200 });
  }, []);

  const hasPlayedBefore = (() => {
    try {
      const history = JSON.parse(localStorage.getItem('historicoPartidas')) || [];
      if (history.length > 0) return true;
    } catch (e) {}
    return localStorage.getItem('hasPlayedBefore') === 'true';
  })();

  // Calcula a posição do mouse para o efeito Parallax 3D no menu principal
  const handleMouseMove = (e) => {
    if (showIntroModal) return; // Desativa se o modal de história estiver aberto
    const x = (e.clientX / window.innerWidth - 0.5) * 40;
    const y = (e.clientY / window.innerHeight - 0.5) * 40;
    setMousePos({ x, y });
  };

  const handleSkipIntro = () => {
    playSFX('ui_click');
    // Preenche dados default se não estiverem configurados
    if (!localStorage.getItem('savedNomeJogador') || localStorage.getItem('savedNomeJogador').trim() === '') {
      localStorage.setItem('savedNomeJogador', 'Jogador');
    }
    if (localStorage.getItem('savedAvatarJogador') === null) {
      localStorage.setItem('savedAvatarJogador', '0');
    }
    stopBGM(600);
    navigate('/preparacao');
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      style={{
        backgroundColor: '#0a0f32',
        height: '100vh', width: '100vw',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        position: 'relative', overflow: 'hidden', color: 'white', fontFamily: 'sans-serif'
      }}
    >
      {/* Controle de Volume Flutuante */}
      <VolumeControl />
      <style>{`
        @keyframes glowPulse {
          0% { box-shadow: 0 0 15px rgba(0, 200, 83, 0.4); transform: scale(1); }
          50% { box-shadow: 0 0 40px rgba(0, 200, 83, 0.8); transform: scale(1.05); }
          100% { box-shadow: 0 0 15px rgba(0, 200, 83, 0.4); transform: scale(1); }
        }
        @keyframes floatSlow {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(15deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        .btn-jogar {
          transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
        }
        .btn-jogar:hover {
          background-color: #00e676 !important;
          letter-spacing: 6px;
          text-shadow: 0 0 10px rgba(0,0,0,0.5);
        }
        .logo-interativa {
          transition: transform 0.2s ease-out, filter 0.3s;
        }
        .logo-interativa:hover {
          transform: scale(1.1) translateY(-15px) !important;
          filter: drop-shadow(0 20px 40px rgba(255, 179, 0, 0.7));
        }
        .btn-pular {
          background-color: rgba(10, 15, 50, 0.65);
          border: 2px solid rgba(255, 255, 255, 0.55);
          color: rgba(255, 255, 255, 0.9);
          font-size: 16px;
          font-weight: bold;
          padding: 12px 30px;
          border-radius: 12px;
          cursor: pointer;
          margin-top: 25px;
          text-transform: uppercase;
          transition: all 0.2s ease-out;
        }
        .btn-pular:hover {
          background-color: rgba(255, 255, 255, 0.2);
          color: #fff;
          border-color: rgba(255, 255, 255, 0.95);
        }
      `}</style>

      {/* Imagem de Fundo 1 - Casas (Parallax mais lento) */}
      <div style={{
        position: 'absolute', top: '-1%', left: '-1%', width: '105%', height: '105%', zIndex: 1, pointerEvents: 'none',
        backgroundImage: `url(${imgInicioCasas})`, backgroundSize: 'cover', backgroundPosition: 'center',
        transform: `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`, transition: 'transform 0.1s ease-out'
      }}></div>

      {/* Imagem de Fundo 2 - Personagens (Parallax mais rápido) */}
      <div style={{
        position: 'absolute', top: '-1%', left: '-1%', width: '105%', height: '105%', zIndex: 2, pointerEvents: 'none',
        backgroundImage: `url(${imgInicioPersonagens})`, backgroundSize: 'cover', backgroundPosition: 'center',
        transform: `translate(${mousePos.x * 0.7}px, ${mousePos.y * 0.7}px)`, transition: 'transform 0.1s ease-out'
      }}></div>

      {/* Camada de azul escuro com opacidade baixa por cima dos elementos em paralax */}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 3, pointerEvents: 'none',
        backgroundColor: '#0a0f32', opacity: 0.55
      }}></div>

      {/* Logo BEM NO MEIO da tela (com efeito parallax integrado) */}
      <div style={{
        position: 'absolute',
        top: '46%', // Centralizado verticalmente e ligeiramente empurrado para baixo
        left: '50%',
        transform: `translate(-50%, -50%) translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
        zIndex: 10,
        pointerEvents: 'auto',
        transition: 'transform 0.1s ease-out',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <img
          src={imgLogo}
          alt="Segurança em Jogo"
          className="logo-interativa"
          style={{
            width: '630px', maxWidth: '90vw', cursor: 'pointer'
          }}
        />
      </div>

      {/* Container de Botões no rodapé da tela */}
      <div style={{
        position: 'absolute',
        bottom: '8%',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '15px'
      }}>
        <button
          className="btn-jogar"
          onClick={() => { playSFX('ui_click'); crossfadeBGM('prologo', 1000); setShowIntroModal(true); }}
          style={{
            backgroundColor: '#00C853', color: '#1a1f4d', fontSize: '32px', fontWeight: '900',
            padding: '20px 80px', borderRadius: '20px', border: 'none', cursor: 'pointer',
            textTransform: 'uppercase', animation: 'glowPulse 2.5s infinite',
            boxShadow: '0 10px 0 #009624'
          }}
        >
          Iniciar Jogo
        </button>

        {/* Botão de Pular Introdução de forma discreta */}
        {hasPlayedBefore && (
          <button
            className="btn-pular"
            onClick={handleSkipIntro}
            style={{ margin: 0 }}
          >
            Pular Introdução ⏭️
          </button>
        )}
      </div>

      {/* Modal do Prólogo Interativo */}
      <PrologueIntroModal
        isOpen={showIntroModal}
        onComplete={() => {
          localStorage.setItem('hasPlayedBefore', 'true');
          setShowIntroModal(false);
          stopBGM(600);
          navigate('/preparacao');
        }}
        onSkip={handleSkipIntro}
        showSkipButton={hasPlayedBefore}
      />

      {/* Rodapé discreto com informações do desenvolvedor */}
      <div style={{
        position: 'absolute',
        bottom: '2%',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10,
        textAlign: 'center',
        opacity: 0.5,
        fontSize: '13px',
        color: 'rgba(255, 255, 255, 0.6)',
        pointerEvents: 'none',
        lineHeight: '1.4',
        fontFamily: 'sans-serif',
        letterSpacing: '0.5px'
      }}>
        <div style={{ textTransform: 'uppercase', fontSize: '11px', fontWeight: 'bold', letterSpacing: '1.5px', marginBottom: '2px' }}>Jogo ainda em desenvolvimento</div>
        <div style={{ fontWeight: '500' }}>Endriu Rodrigues Grefe dos Santos</div>
      </div>
    </div>
  );
}