import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { playBGM, stopBGM, playSFX } from '../audio/audioManager';
import VolumeControl from '../components/VolumeControl';

import imgLogo from '../assets/logo.png';
import { bancoCasasVerdes, bancoCasasVermelhas } from '../game/gameData';
import { renderTextWithTooltips } from '../game/glossary';

import imgAvatar1 from '../assets/player_masc_1_neutro.png';
import imgAvatar2 from '../assets/player_fem_1_neutro.png';
import imgAvatar3 from '../assets/player_masc_2_neutro.png';
import imgAvatar4 from '../assets/player_fem_2_neutro.png';

import CelebrationModal from '../components/CelebrationModal';

import imgFase1 from '../assets/arte_fase_1.png';
import imgFase2 from '../assets/arte_fase_2.png';
import imgFase3 from '../assets/arte_fase_3.png';
import imgFase4 from '../assets/arte_fase_4.png';

// Importações Adicionais para Histórico e Segredos
import VictoryScreen from '../components/VictoryScreen';

const AVATARES = [imgAvatar1, imgAvatar2, imgAvatar3, imgAvatar4];
const ARTES_FASES = [imgFase1, imgFase2, imgFase3, imgFase4];

const TABULEIROS = [
    { id: 1, nome: "Nível 1 - Acadêmico", tema: "Acadêmico e Internet", dificuldade: "Fácil", descricao: "Foco em compartilhamento básico de informações e os primeiros passos na vida digital acadêmica." },
    { id: 2, nome: "Nível 2 - Internet", tema: "Internet, Acadêmico e Trabalho", dificuldade: "Médio", descricao: "Foco em entretenimento, compras online e armadilhas complexas nas redes sociais e aplicativos." },
    { id: 3, nome: "Nível 3 - Trabalho", tema: "Trabalho e Internet", dificuldade: "Difícil", descricao: "Foco em responsabilidade corporativa, e-mails falsos, ataques direcionados e segurança no trabalho." },
    { id: 4, nome: "Nível 4 - O Desafio Final", tema: "Internet, Acadêmico e Trabalho", dificuldade: "Muito Difícil", descricao: "Engloba todos os temas anteriores simultaneamente, exigindo alta complexidade e domínio das mecânicas." }
];



export default function Preparacao() {
    const navigate = useNavigate();

    const [abaAtiva, setAbaAtiva] = useState('partida');
    const [tabuleiroSelecionado, setTabuleiroSelecionado] = useState(() => {
        const savedFase = localStorage.getItem('faseSelecionadaPadrao');
        if (savedFase) {
            localStorage.removeItem('faseSelecionadaPadrao');
            const idx = parseInt(savedFase, 10);
            if (idx >= 0 && idx < TABULEIROS.length) return idx;
        }
        return 0;
    });
    const [cartasDescobertas] = useState(() => {
        return JSON.parse(localStorage.getItem('descobertas_seguranca')) || [];
    });
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [modalDescoberta, setModalDescoberta] = useState(null);
    const [animKey, setAnimKey] = useState(0); // Chave para forçar a animação ao trocar de fase

    const [isModalPerfilAberto, setModalPerfilAberto] = useState(false);
    const [mostrarConfirmacaoSair, setMostrarConfirmacaoSair] = useState(false);

    const [nomeJogador, setNomeJogador] = useState(() => localStorage.getItem('savedNomeJogador') || "");
    const [avatarSelecionado, setAvatarSelecionado] = useState(() => {
        const saved = localStorage.getItem('savedAvatarJogador');
        return saved !== null ? parseInt(saved, 10) : null;
    });

    // Estados dinâmicos para Fases Liberadas, Debug e Segredos
    const [fasesLiberadas, setFasesLiberadas] = useState(() => {
        const saved = localStorage.getItem('fasesLiberadas');
        return saved ? JSON.parse(saved) : [1];
    });

    const [debugHabilitado, setDebugHabilitado] = useState(() => {
        return localStorage.getItem('debugHabilitado') === 'true';
    });

    // Modal Códigos
    const [isModalSegredosAberto, setModalSegredosAberto] = useState(false);
    const [segredoCodigo, setSegredoCodigo] = useState('');
    const [segredoMensagem, setSegredoMensagem] = useState({ texto: '', tipo: '' }); // tipo: 'sucesso', 'erro', 'info'

    // Histórico de Partidas
    const [historicoPartidas, setHistoricoPartidas] = useState(() => {
        return JSON.parse(localStorage.getItem('historicoPartidas')) || [];
    });
    const [selectedMatch, setSelectedMatch] = useState(null);

    // Celebração final após fase 4
    const [mostrarCelebracao, setMostrarCelebracao] = useState(false);
    const [celebrationStartWithDialogue, setCelebrationStartWithDialogue] = useState(false);
    const hasCompletedGame = (() => {
        try {
            const history = JSON.parse(localStorage.getItem('historicoPartidas')) || [];
            const wonLevel4 = history.some(partida => {
                const rank = (partida.placarPodio || []).find(p => p.id === 0)?.rank || 4;
                return partida.tabuleiroId === 4 && rank <= 2;
            });
            if (wonLevel4) return true;
        } catch (e) { }
        return false;
    })();

    useEffect(() => {
        if (localStorage.getItem('mostrarFimJogo') === 'true') {
            localStorage.removeItem('mostrarFimJogo');
            setCelebrationStartWithDialogue(true);
            setMostrarCelebracao(true);
        }
    }, []);

    // BGM da tela de preparação
    useEffect(() => {
        playBGM('preparacao', { fadeIn: 1000 });
        return () => { stopBGM(0); };
    }, []);

    useEffect(() => { localStorage.setItem('savedNomeJogador', nomeJogador); }, [nomeJogador]);
    useEffect(() => { if (avatarSelecionado !== null) localStorage.setItem('savedAvatarJogador', avatarSelecionado.toString()); }, [avatarSelecionado]);

    const todasAsCartas = [
        ...bancoCasasVerdes.map(c => ({ ...c, tipo: 'verde' })),
        ...bancoCasasVermelhas.map(c => ({ ...c, tipo: 'vermelho' }))
    ];

    const currentTab = TABULEIROS[tabuleiroSelecionado];
    const isSelectedFaseLocked = !fasesLiberadas.includes(currentTab.id);

    const iniciarPartida = () => {
        if (isSelectedFaseLocked) {
            alert("Aviso: Esta fase está bloqueada no momento.");
            return;
        }
        if (nomeJogador.trim() === '') {
            alert("Aviso: Por favor, digite seu nome de usuário antes de iniciar!");
            return;
        }
        if (avatarSelecionado === null) {
            alert("Aviso: Por favor, selecione um avatar antes de iniciar!");
            return;
        }
        playSFX('ui_click');
        setIsTransitioning(true);
        stopBGM(1500);
        setTimeout(() => {
            navigate('/game', {
                state: {
                    tabuleiro: { ...currentTab, bloqueado: isSelectedFaseLocked },
                    jogadorNome: nomeJogador,
                    jogadorAvatar: avatarSelecionado
                }
            });
        }, 2500);
    };

    const mudarFase = (direcao) => {
        let novaFase = tabuleiroSelecionado + direcao;
        if (novaFase < 0) novaFase = TABULEIROS.length - 1;
        if (novaFase >= TABULEIROS.length) novaFase = 0;

        setTabuleiroSelecionado(novaFase);
        setAnimKey(prev => prev + 1);
        playSFX('ui_click');
    };

    const handleVerificarCodigo = (e) => {
        e.preventDefault();
        const codigoNormalizado = segredoCodigo.trim().toLowerCase();

        if (codigoNormalizado === 'debug') {
            const novoDebug = !debugHabilitado;
            localStorage.setItem('debugHabilitado', novoDebug.toString());
            setDebugHabilitado(novoDebug);
            setSegredoMensagem({
                texto: novoDebug ? '✅ MODO DEBUG DE MINIGAMES ATIVADO NAS FASES!' : '❌ MODO DEBUG DESATIVADO!',
                tipo: 'sucesso'
            });
        } else if (codigoNormalizado === 'liberarfases') {
            localStorage.setItem('fasesLiberadas', JSON.stringify([1, 2, 3, 4]));
            setFasesLiberadas([1, 2, 3, 4]);
            setSegredoMensagem({
                texto: '✅ TODAS AS FASES FORAM LIBERADAS COM SUCESSO!',
                tipo: 'sucesso'
            });
        } else if (codigoNormalizado === 'liberardescobertas') {
            const todasAsCartasNomes = [
                ...bancoCasasVerdes.map(c => c.titulo),
                ...bancoCasasVermelhas.map(c => c.titulo)
            ];
            localStorage.setItem('descobertas_seguranca', JSON.stringify(todasAsCartasNomes));
            setSegredoMensagem({
                texto: '✅ TODAS AS DESCOBERTAS DO GUIA FORAM LIBERADAS!',
                tipo: 'sucesso'
            });
        } else {
            setSegredoMensagem({
                texto: '❌ CÓDIGO INVÁLIDO. TENTE NOVAMENTE!',
                tipo: 'erro'
            });
        }
        setSegredoCodigo('');
    };

    // Dados auxiliares
    const emojisFase = ['🎒', '🌐', '💼', '⚔️'];
    const coresDificuldade = { 'Fácil': '#00C853', 'Médio': '#FFB300', 'Difícil': '#FF6D00', 'Muito Difícil': '#F44336' };

    // Definição dos botões do navbar
    const navButtons = [
        { id: 'partida', icon: '▶️', bg: 'linear-gradient(135deg, #3B82F6, #2563EB)', shadow: 'rgba(59,130,246,0.4)', title: 'Nova Partida', subtitle: 'Comece uma aventura', color: '#3B82F6' },
        { id: 'descobertas', icon: '📖', bg: 'linear-gradient(135deg, #00C853, #009624)', shadow: 'rgba(0,200,83,0.3)', title: 'Guia', subtitle: 'Aprenda e descubra', color: '#00C853' },
        { id: 'historico', icon: '📊', bg: 'linear-gradient(135deg, #9B59B6, #7D3C98)', shadow: 'rgba(155,89,182,0.3)', title: 'Histórico', subtitle: 'Veja seu progresso', color: '#9B59B6' },
        { id: 'codigos', icon: '🔑', bg: 'linear-gradient(135deg, #FF9800, #E65100)', shadow: 'rgba(255,152,0,0.3)', title: 'Códigos', subtitle: 'Códigos especiais', color: '#FF9800' },
    ];

    return (
        <div style={{ backgroundColor: '#0d1137', height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', color: '#fff', fontFamily: "'Segoe UI', sans-serif", overflow: 'hidden', position: 'relative' }}>

            {/* Controle de Volume Flutuante */}
            <VolumeControl />

            <style>{`
                @keyframes fadeInOverlay { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slideFadeIn { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes scaleUp { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
                @keyframes pulseGlow { 0%, 100% { box-shadow: 0 0 15px rgba(255,179,0,0.25); } 50% { box-shadow: 0 0 30px rgba(255,179,0,0.55); } }

                .nav-btn {
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    padding: 14px 24px;
                    border-radius: 20px;
                    border: 2px solid transparent;
                    background: rgba(255,255,255,0.03);
                    cursor: pointer;
                    transition: all 0.25s cubic-bezier(0.25, 1, 0.5, 1);
                    color: #fff;
                    font-family: inherit;
                    outline: none;
                    white-space: nowrap;
                    flex-shrink: 0;
                }
                .nav-btn:hover {
                    background: rgba(255,255,255,0.08);
                    border-color: rgba(255,255,255,0.15);
                    transform: translateY(-2px);
                }
                .nav-btn:active {
                    transform: translateY(0) scale(0.97);
                }
                .nav-btn.active {
                    border-color: var(--nav-color);
                    background: linear-gradient(135deg, color-mix(in srgb, var(--nav-color) 18%, transparent), color-mix(in srgb, var(--nav-color) 5%, transparent));
                    box-shadow: 0 0 18px color-mix(in srgb, var(--nav-color) 20%, transparent);
                }

                .phase-icon-wrap {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    cursor: pointer;
                    transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
                    user-select: none;
                }
                .phase-icon-wrap:hover {
                    transform: translateY(-5px) scale(1.05);
                }

                .input-codigos::placeholder {
                    color: rgba(255,255,255,0.4);
                }

                .iniciar-btn {
                    transition: all 0.2s !important;
                }
                .iniciar-btn:hover:not(:disabled) {
                    transform: translateY(-3px) !important;
                    box-shadow: 0 12px 0 #009624, 0 15px 30px rgba(0,200,83,0.3) !important;
                }
                .iniciar-btn:active:not(:disabled) {
                    transform: translateY(2px) !important;
                    box-shadow: 0 4px 0 #009624 !important;
                }

                .profile-nav-btn {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    padding: 8px 20px 8px 8px;
                    border-radius: 18px;
                    border: 2px solid rgba(0,200,83,0.25);
                    background: rgba(0,200,83,0.06);
                    cursor: pointer;
                    transition: all 0.25s;
                    color: #fff;
                    font-family: inherit;
                    outline: none;
                    flex-shrink: 0;
                }
                .profile-nav-btn:hover {
                    background: rgba(0,200,83,0.15);
                    border-color: #00C853;
                    transform: translateY(-2px);
                    box-shadow: 0 0 15px rgba(0,200,83,0.2);
                }
            `}</style>

            {/* TRANSIÇÃO DE ENTRADA DO JOGO */}
            {isTransitioning && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
                    backgroundImage: `linear-gradient(to top, rgba(10, 15, 50, 0.9) 0%, rgba(10, 15, 50, 0.6) 100%), url('${ARTES_FASES[tabuleiroSelecionado]}')`,
                    backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 9999,
                    display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                    animation: 'fadeInOverlay 0.5s forwards',
                    fontFamily: 'sans-serif'
                }}>
                    <div style={{
                        backgroundColor: 'rgba(10, 15, 50, 0.85)',
                        border: '3px solid #FFB300',
                        borderRadius: '24px',
                        padding: '40px 50px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        maxWidth: '800px',
                        width: '90%',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
                        gap: '20px',
                        animation: 'scaleUp 0.4s ease-out'
                    }}>
                        <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#FFB300', textTransform: 'uppercase', letterSpacing: '2px' }}>
                            PREPARANDO PARTIDA...
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', textAlign: 'center' }}>
                            <h2 style={{ color: '#fff', fontSize: '32px', margin: 0, fontWeight: 'bold' }}>
                                <span style={{ color: '#FFB300' }}>Nível:</span> {currentTab.id}
                            </h2>
                            <h1 style={{ color: '#fff', fontSize: '42px', margin: 0, fontWeight: '900', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                {currentTab.nome.split(" - ")[1] || currentTab.nome}
                            </h1>
                            <h3 style={{ color: '#fff', fontSize: '24px', margin: 0, fontWeight: 'bold', lineHeight: '1.4' }}>
                                <span style={{ color: '#FFB300' }}>Categorias:</span> {currentTab.tema}
                            </h3>
                        </div>
                        <div style={{ backgroundColor: 'rgba(0, 200, 83, 0.15)', border: '2px solid #00C853', padding: '10px 30px', borderRadius: '20px', marginTop: '10px', boxShadow: '0 0 15px rgba(0,200,83,0.3)' }}>
                            <span style={{ color: '#00C853', fontSize: '20px', fontWeight: 'bold', textTransform: 'uppercase' }}>Dificuldade: {currentTab.dificuldade}</span>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL FULLSCREEN DO GUIA DE SOBREVIVÊNCIA */}
            {modalDescoberta && (
                <div onClick={() => { playSFX('ui_fechar_modal'); setModalDescoberta(null); }} style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 5000, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}>
                    <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', alignItems: 'center', gap: '40px', maxWidth: modalDescoberta.tipo === 'vermelho' ? '1400px' : '1200px', width: '95%', animation: 'scaleUp 0.3s cubic-bezier(0.25, 1, 0.5, 1)' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                            <img src={avatarSelecionado !== null ? AVATARES[avatarSelecionado] : AVATARES[0]} alt="Avatar" style={{ width: '220px', height: '220px', borderRadius: '50%', objectFit: 'cover', backgroundColor: '#fff', border: `8px solid ${modalDescoberta.tipo === 'verde' ? '#00C853' : '#F44336'}`, boxShadow: `0 0 40px ${modalDescoberta.tipo === 'verde' ? '#00C853' : '#F44336'}` }} />
                            <h3 style={{ marginTop: '20px', color: '#fff', fontWeight: 'bold', fontSize: '20px', letterSpacing: '0.5px', textShadow: '2px 2px 5px rgba(0,0,0,0.8)' }}>SEU AVATAR</h3>
                        </div>
                        <div style={{ display: 'flex', flex: 1, backgroundColor: '#1a1f4d', borderRadius: '15px', border: `4px solid ${modalDescoberta.tipo === 'verde' ? '#00C853' : '#F44336'}`, overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}>
                            <div style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', position: 'relative', alignItems: 'center' }}>
                                <div style={{ backgroundColor: '#FFB300', color: '#1a1f4d', padding: '5px 15px', borderRadius: '20px', fontWeight: '900', fontSize: '14px', marginBottom: '20px', textTransform: 'uppercase' }}>DESCOBERTA DO GUIA</div>
                                <h2 style={{ color: modalDescoberta.tipo === 'verde' ? '#00C853' : '#F44336', marginBottom: '20px', fontSize: '28px', textTransform: 'uppercase', textAlign: 'center', letterSpacing: '1px' }}>{modalDescoberta.titulo}</h2>
                                {(modalDescoberta.tipo === 'verde' || modalDescoberta.tipo === 'vermelho') ? (
                                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '20px 0', userSelect: 'none' }}>
                                        <span style={{ fontSize: '110px', letterSpacing: '12px', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.3))' }}>
                                            {modalDescoberta.emojis || (modalDescoberta.tipo === 'verde' ? '🛡️✅' : '⚠️🚨')}
                                        </span>
                                    </div>
                                ) : (
                                    <div style={{ width: '100%', height: '200px', backgroundColor: 'rgba(255,255,255,0.05)', border: '2px dashed rgba(255,255,255,0.2)', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '20px' }}>
                                        <span style={{ color: '#ccc', fontSize: '18px' }}>🖼️ IMAGEM DA CENA</span>
                                    </div>
                                )}
                                <p style={{ fontSize: '20px', lineHeight: '1.5', marginBottom: '30px', textAlign: 'center', padding: '0 20px' }}>{renderTextWithTooltips(modalDescoberta.texto)}</p>
                                <div style={{ backgroundColor: modalDescoberta.tipo === 'verde' ? '#00C853' : '#F44336', color: 'white', padding: '15px 30px', borderRadius: '10px', fontSize: '22px', fontWeight: 'bold', textAlign: 'center', textTransform: 'uppercase', width: '80%', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
                                    {modalDescoberta.efeitoTexto}
                                </div>
                            </div>
                        </div>
                        {modalDescoberta.tipo === 'vermelho' && (
                            <div style={{ width: '280px', backgroundColor: 'rgba(30, 25, 60, 0.95)', border: '2px solid #F44336', borderRadius: '15px', padding: '25px', display: 'flex', flexDirection: 'column', boxShadow: '0 10px 20px rgba(0,0,0,0.5)', flexShrink: 0 }}>
                                <h3 style={{ color: '#FFB300', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px', textTransform: 'uppercase' }}><span style={{ fontSize: '20px' }}>💡</span> CONSELHO:</h3>
                                <p style={{ color: '#e0e0e0', fontSize: '15px', lineHeight: '1.6', flex: 1 }}>{renderTextWithTooltips(modalDescoberta.conselho)}</p>
                            </div>
                        )}
                    </div>
                    <button onClick={() => { playSFX('ui_fechar_modal'); setModalDescoberta(null); }} style={{ marginTop: '40px', padding: '15px 40px', fontSize: '18px', fontWeight: 'bold', borderRadius: '10px', border: '2px solid #fff', backgroundColor: 'transparent', color: '#fff', cursor: 'pointer' }}>FECHAR (X)</button>
                </div>
            )}


            {/* ===================== NAVBAR SUPERIOR - SEMPRE VISÍVEL ===================== */}
            <div style={{
                backgroundColor: 'rgba(8,12,45,0.95)',
                backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                padding: '20px 40px',
                display: 'flex', alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid rgba(255,179,0,0.2)',
                flexShrink: 0, zIndex: 10
            }}>
                {/* LOGO (sempre visível, canto esquerdo) */}
                <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }}>
                    <img
                        src={imgLogo} alt="Segurança em Jogo"
                        onClick={() => setMostrarConfirmacaoSair(true)}
                        style={{
                            height: '75px', objectFit: 'contain', cursor: 'pointer',
                            transition: 'all 0.3s',
                            filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.5))'
                        }}
                        onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.07)'; e.currentTarget.style.filter = 'drop-shadow(0 0 15px rgba(255,179,0,0.5))'; }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'drop-shadow(0 3px 6px rgba(0,0,0,0.5))'; }}
                    />
                </div>

                {/* BOTÕES DE NAVEGAÇÃO */}
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', alignItems: 'center' }}>
                    {navButtons.map(btn => {
                        const isActive = (btn.id === 'codigos') ? false : abaAtiva === btn.id;
                        return (
                            <button
                                key={btn.id}
                                className={`nav-btn${isActive ? ' active' : ''}`}
                                style={{ '--nav-color': btn.color }}
                                onClick={() => {
                                    if (btn.id === 'codigos') {
                                        setModalSegredosAberto(true);
                                    } else if (btn.id === 'historico') {
                                        playSFX('ui_click');
                                        setAbaAtiva('historico');
                                        setHistoricoPartidas(JSON.parse(localStorage.getItem('historicoPartidas')) || []);
                                    } else {
                                        playSFX('ui_click');
                                        setAbaAtiva(btn.id);
                                    }
                                }}
                            >
                                <div style={{
                                    width: '56px', height: '56px', borderRadius: '16px', flexShrink: 0,
                                    background: btn.bg,
                                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                                    fontSize: '28px', boxShadow: `0 3px 10px ${btn.shadow}`
                                }}>{btn.icon}</div>
                                <div style={{ textAlign: 'left' }}>
                                    <div style={{ fontWeight: 900, fontSize: '18px', textTransform: 'uppercase', letterSpacing: '0.4px', lineHeight: '1.2' }}>{btn.title}</div>
                                    <div style={{ fontSize: '13px', color: isActive ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.35)', marginTop: '2px', fontWeight: '500' }}>{btn.subtitle}</div>
                                </div>
                            </button>
                        );
                    })}

                    {/* BOTÃO CONCLUSÃO (só se completou) */}
                    {hasCompletedGame && (
                        <button
                            className="nav-btn"
                            style={{ '--nav-color': '#00C853', borderColor: 'rgba(0,200,83,0.25)', background: 'rgba(0,200,83,0.06)' }}
                            onClick={() => { setCelebrationStartWithDialogue(false); setMostrarCelebracao(true); }}
                        >
                            <div style={{
                                width: '56px', height: '56px', borderRadius: '16px', flexShrink: 0,
                                background: 'linear-gradient(135deg, #FFD700, #FFA000)',
                                display: 'flex', justifyContent: 'center', alignItems: 'center',
                                fontSize: '28px', boxShadow: '0 3px 10px rgba(255,215,0,0.4)'
                            }}>🏆</div>
                            <div style={{ textAlign: 'left' }}>
                                <div style={{ fontWeight: 900, fontSize: '18px', textTransform: 'uppercase', letterSpacing: '0.4px', lineHeight: '1.2', color: '#00C853' }}>Conclusão</div>
                                <div style={{ fontSize: '13px', color: '#69F0AE', marginTop: '2px', fontWeight: '500' }}>Sua conquista final</div>
                            </div>
                        </button>
                    )}
                </div>

                {/* BOTÃO PERFIL / AVATAR (direita) */}
                <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                    <button className="profile-nav-btn" onClick={() => { playSFX('ui_abrir_modal'); setModalPerfilAberto(true); }}>
                        <img
                            src={avatarSelecionado !== null ? AVATARES[avatarSelecionado] : AVATARES[0]}
                            alt="Avatar"
                            style={{
                                width: '54px', height: '54px', borderRadius: '50%',
                                objectFit: 'cover', backgroundColor: '#2e377f',
                                border: '2px solid #00C853'
                            }}
                        />
                        <div style={{ textAlign: 'left' }}>
                            <div style={{ fontWeight: 900, fontSize: '18px', textTransform: 'uppercase', letterSpacing: '0.3px', lineHeight: '1.2' }}>
                                {nomeJogador || 'Perfil'}
                            </div>
                            <div style={{ fontSize: '13px', color: 'rgba(0,200,83,0.7)', marginTop: '2px', fontWeight: '500' }}>
                                Editar avatar
                            </div>
                        </div>
                    </button>
                </div>
            </div>


            {/* ===================== ÁREA DE CONTEÚDO ===================== */}

            {/* ABA: NOVA PARTIDA */}
            {abaAtiva === 'partida' && (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>

                    {/* ARTE DE FUNDO - com overlay mais leve */}
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0,
                        backgroundImage: `linear-gradient(to top, rgba(13,17,55,0.85) 0%, rgba(13,17,55,0.3) 35%, rgba(13,17,55,0.25) 55%, rgba(13,17,55,0.45) 100%), url('${ARTES_FASES[tabuleiroSelecionado]}')`,
                        backgroundSize: 'cover', backgroundPosition: 'center', transition: 'background-image 0.5s ease-in-out'
                    }}></div>

                    {/* CONTEÚDO CENTRAL */}
                    <div style={{
                        flex: 1, zIndex: 5,
                        display: 'flex', flexDirection: 'column',
                        alignItems: 'center', justifyContent: 'center',
                        padding: '20px 20px 35px 20px',
                        gap: '22px'
                    }}>
                        {/* Título "Selecione a Fase" */}
                        <div style={{
                            background: 'rgba(10,15,50,0.6)',
                            backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                            border: '1.5px solid rgba(255,255,255,0.1)',
                            borderRadius: '14px',
                            padding: '10px 32px'
                        }}>
                            <span style={{ fontSize: '16px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '3px', color: 'rgba(255,255,255,0.5)' }}>
                                Selecione a Fase
                            </span>
                        </div>

                        {/* ÍCONES DAS 4 FASES */}
                        <div style={{
                            display: 'flex', alignItems: 'center',
                            background: 'rgba(10,15,50,0.55)',
                            backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                            border: '1.5px solid rgba(255,255,255,0.08)',
                            borderRadius: '24px',
                            padding: '28px 40px'
                        }}>
                            {TABULEIROS.map((tab, idx) => {
                                const isSelected = tabuleiroSelecionado === idx;
                                const isLocked = !fasesLiberadas.includes(tab.id);

                                return (
                                    <React.Fragment key={tab.id}>
                                        <div
                                            className="phase-icon-wrap"
                                            onClick={() => { setTabuleiroSelecionado(idx); setAnimKey(prev => prev + 1); }}
                                            style={{ opacity: isLocked ? 0.5 : 1 }}
                                        >
                                            <div style={{
                                                width: isSelected ? '105px' : '88px',
                                                height: isSelected ? '105px' : '88px',
                                                borderRadius: '50%',
                                                display: 'flex', justifyContent: 'center', alignItems: 'center',
                                                fontSize: isSelected ? '44px' : '36px',
                                                background: isSelected
                                                    ? 'linear-gradient(145deg, #FFB300, #FF8F00)'
                                                    : 'rgba(26,31,77,0.8)',
                                                border: isSelected
                                                    ? '4px solid #fff'
                                                    : '3px solid rgba(255,255,255,0.15)',
                                                boxShadow: isSelected
                                                    ? '0 0 25px rgba(255,179,0,0.5), 0 0 50px rgba(255,179,0,0.15)'
                                                    : '0 4px 12px rgba(0,0,0,0.3)',
                                                transition: 'all 0.35s cubic-bezier(0.25, 1, 0.5, 1)',
                                                animation: isSelected ? 'pulseGlow 2.5s ease-in-out infinite' : 'none'
                                            }}>
                                                {isLocked ? '🔒' : emojisFase[idx]}
                                            </div>
                                            <span style={{
                                                marginTop: '12px',
                                                fontSize: isSelected ? '16px' : '13px',
                                                fontWeight: isSelected ? 900 : 700,
                                                color: isSelected ? '#FFB300' : 'rgba(255,255,255,0.5)',
                                                textTransform: 'uppercase',
                                                letterSpacing: '1px',
                                                transition: 'all 0.3s'
                                            }}>
                                                Fase {idx + 1}
                                            </span>
                                        </div>

                                        {/* Linha conectora entre fases */}
                                        {idx < TABULEIROS.length - 1 && (
                                            <div style={{
                                                width: '60px', height: '4px',
                                                background: idx < tabuleiroSelecionado
                                                    ? 'linear-gradient(90deg, #FFB300, #FF8F00)'
                                                    : 'rgba(255,255,255,0.08)',
                                                borderRadius: '2px',
                                                margin: '0 10px',
                                                transform: 'translateY(-14px)',
                                                transition: 'background 0.4s'
                                            }}></div>
                                        )}
                                    </React.Fragment>
                                );
                            })}
                        </div>

                        {/* CARD DE INFORMAÇÃO DA FASE */}
                        <div key={animKey} style={{
                            background: 'rgba(10,15,50,0.7)',
                            backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
                            border: '1.5px solid rgba(255,255,255,0.1)',
                            borderRadius: '22px',
                            padding: '28px 40px',
                            width: '580px', maxWidth: '92%',
                            display: 'flex', flexDirection: 'column',
                            alignItems: 'center', gap: '8px',
                            animation: 'slideFadeIn 0.35s ease-out',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.4)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ fontSize: '22px', fontWeight: 900, color: '#FFB300', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                    Nível {currentTab.id}:
                                </span>
                                <span style={{ fontSize: '24px', fontWeight: 900, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                    {currentTab.nome.split(" - ")[1] || currentTab.nome}
                                </span>
                            </div>

                            <p style={{
                                fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.6',
                                textAlign: 'center', margin: '6px 0 10px 0', maxWidth: '500px'
                            }}>
                                {currentTab.descricao}
                            </p>

                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                                <div style={{
                                    background: `${coresDificuldade[currentTab.dificuldade]}18`,
                                    border: `1.5px solid ${coresDificuldade[currentTab.dificuldade]}`,
                                    padding: '6px 16px', borderRadius: '20px',
                                    fontSize: '13px', fontWeight: 800, textTransform: 'uppercase',
                                    color: coresDificuldade[currentTab.dificuldade],
                                    letterSpacing: '0.5px'
                                }}>
                                    {currentTab.dificuldade}
                                </div>
                                <div style={{
                                    background: 'rgba(255,179,0,0.1)',
                                    border: '1.5px solid rgba(255,179,0,0.3)',
                                    padding: '6px 16px', borderRadius: '20px',
                                    fontSize: '13px', fontWeight: 700, color: '#FFB300',
                                    letterSpacing: '0.3px'
                                }}>
                                    {currentTab.tema}
                                </div>
                            </div>

                            {isSelectedFaseLocked && (
                                <div style={{
                                    background: 'rgba(244,67,54,0.1)',
                                    border: '1.5px solid rgba(244,67,54,0.3)',
                                    borderRadius: '12px',
                                    padding: '8px 16px',
                                    fontSize: '12px', color: '#FF8A80',
                                    fontWeight: 700, textAlign: 'center', marginTop: '4px'
                                }}>
                                    🔒 Complete as fases anteriores para desbloquear
                                </div>
                            )}
                        </div>

                        {/* BOTÃO INICIAR */}
                        <button
                            className="iniciar-btn"
                            onClick={iniciarPartida}
                            disabled={isSelectedFaseLocked}
                            style={{
                                backgroundColor: isSelectedFaseLocked ? '#444' : '#00C853',
                                color: isSelectedFaseLocked ? '#888' : '#0d1137',
                                fontSize: '26px', fontWeight: '900',
                                border: 'none', borderRadius: '18px',
                                padding: '20px 70px',
                                cursor: isSelectedFaseLocked ? 'not-allowed' : 'pointer',
                                boxShadow: isSelectedFaseLocked ? '0 7px 0 #333' : '0 7px 0 #009624, 0 12px 30px rgba(0,200,83,0.3)',
                                textTransform: 'uppercase',
                                letterSpacing: '1px'
                            }}
                        >
                            {isSelectedFaseLocked ? '🔒 FASE BLOQUEADA' : '🚀 INICIAR JORNADA'}
                        </button>
                    </div>
                </div>
            )}

            {/* ABA: GUIA DE DESCOBERTAS */}
            {abaAtiva === 'descobertas' && (
                <div style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', overflowY: 'auto' }}>
                    <div style={{ width: '100%', maxWidth: '1200px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '2px solid rgba(255,255,255,0.2)', paddingBottom: '20px', marginBottom: '40px' }}>
                        <div>
                            <h2 style={{ fontSize: '38px', color: '#00C853', margin: '0 0 10px 0', fontStyle: 'italic', textTransform: 'uppercase' }}>Guia de Descobertas</h2>
                            <p style={{ margin: 0, color: '#aaa', fontSize: '18px' }}>Colecione as ameaças e boas práticas que você encontrou no tabuleiro.</p>
                        </div>
                        <div style={{ backgroundColor: '#1a1f4d', padding: '15px 25px', borderRadius: '10px', border: '2px solid #00C853' }}>
                            <span style={{ fontSize: '16px', color: '#aaa', textTransform: 'uppercase', marginRight: '10px' }}>Progresso:</span>
                            <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#00C853' }}>{cartasDescobertas.length}</span>
                            <span style={{ fontSize: '20px', color: '#fff' }}> / {todasAsCartas.length}</span>
                        </div>
                    </div>
                    <div style={{ width: '100%', maxWidth: '1200px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px', paddingBottom: '50px' }}>
                        {todasAsCartas.map((carta, index) => {
                            const foiDescoberta = cartasDescobertas.includes(carta.titulo);
                            const isVerde = carta.tipo === 'verde';
                            const corBorda = isVerde ? '#00C853' : '#F44336';
                            if (foiDescoberta) {
                                return (
                                    <div key={index} onClick={() => { playSFX('ui_abrir_modal'); setModalDescoberta(carta); }} style={{ backgroundColor: '#1a1f4d', border: `3px solid ${corBorda}`, borderRadius: '15px', padding: '25px', display: 'flex', flexDirection: 'column', boxShadow: `0 10px 20px rgba(0,0,0,0.4)`, cursor: 'pointer', transition: 'transform 0.2s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                                            <span style={{ fontSize: '30px' }}>{isVerde ? '🛡️' : '⚠️'}</span>
                                            <span style={{ backgroundColor: isVerde ? 'rgba(0, 200, 83, 0.2)' : 'rgba(244, 67, 54, 0.2)', color: corBorda, padding: '5px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>{isVerde ? 'Boa Prática' : 'Ameaça'}</span>
                                        </div>
                                        <h3 style={{ color: '#fff', fontSize: '18px', marginBottom: '15px', lineHeight: '1.3' }}>{carta.titulo}</h3>
                                        <p style={{ color: '#aaa', fontSize: '14px', lineHeight: '1.5', flex: 1 }}>{renderTextWithTooltips(carta.texto.substring(0, 80) + '...')}</p>
                                        <span style={{ color: '#FFB300', fontSize: '12px', marginTop: '15px', fontWeight: 'bold', textTransform: 'uppercase', textAlign: 'center' }}>Clique para Expandir</span>
                                    </div>
                                );
                            } else {
                                return (
                                    <div key={index} style={{ backgroundColor: 'rgba(26, 31, 77, 0.4)', border: '3px dashed rgba(255,255,255,0.2)', borderRadius: '15px', padding: '25px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '220px' }}>
                                        <span style={{ fontSize: '40px', color: 'rgba(255,255,255,0.1)', marginBottom: '15px' }}>❓</span>
                                        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '16px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Não Descoberta</span>
                                    </div>
                                );
                            }
                        })}
                    </div>
                </div>
            )}

            {/* ABA: HISTÓRICO DE PARTIDAS */}
            {abaAtiva === 'historico' && (
                <div style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', overflowY: 'auto' }}>
                    <div style={{ width: '100%', maxWidth: '1200px', borderBottom: '2px solid rgba(255,255,255,0.2)', paddingBottom: '20px', marginBottom: '40px' }}>
                        <h2 style={{ fontSize: '38px', color: '#9B59B6', margin: '0 0 10px 0', fontStyle: 'italic', textTransform: 'uppercase' }}>Histórico de Partidas</h2>
                        <p style={{ margin: 0, color: '#aaa', fontSize: '18px' }}>Reveja os dados das partidas que você finalizou e alcance o pódio.</p>
                    </div>

                    {historicoPartidas.length === 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '2px dashed rgba(255,255,255,0.1)', maxWidth: '600px', width: '100%', textAlign: 'center', marginTop: '30px' }}>
                            <span style={{ fontSize: '70px', marginBottom: '20px' }}>🏆</span>
                            <h3 style={{ fontSize: '22px', color: '#fff', margin: '0 0 10px 0' }}>Sem histórico registrado</h3>
                            <p style={{ color: '#888', fontSize: '16px', margin: 0 }}>Nenhuma partida concluída foi encontrada. Complete uma partida inteira contra os robôs para ver seus resultados aqui!</p>
                        </div>
                    ) : (
                        <div style={{ width: '100%', maxWidth: '1200px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px', paddingBottom: '50px' }}>
                            {historicoPartidas.map((partida) => {
                                const playerPodio = partida.placarPodio || [];
                                const humanPlayer = playerPodio.find(p => p.id === 0);
                                const playerRank = humanPlayer?.rank || 4;

                                let rankColor = '#aaa';
                                let rankLabel = '🎮 Sem Posição';
                                if (playerRank === 1) { rankColor = '#FFD700'; rankLabel = '👑 1º Lugar'; }
                                else if (playerRank === 2) { rankColor = '#C0C0C0'; rankLabel = '🥈 2º Lugar'; }
                                else if (playerRank === 3) { rankColor = '#CD7F32'; rankLabel = '🥉 3º Lugar'; }
                                else { rankColor = '#9B59B6'; rankLabel = '👾 4º Lugar'; }

                                return (
                                    <div
                                        key={partida.id}
                                        onClick={() => { playSFX('ui_abrir_modal'); setSelectedMatch(partida); }}
                                        style={{
                                            backgroundColor: '#1a1f4d',
                                            border: `3px solid ${rankColor}`,
                                            borderRadius: '16px',
                                            padding: '25px',
                                            cursor: 'pointer',
                                            boxShadow: '0 10px 20px rgba(0,0,0,0.4)',
                                            transition: 'transform 0.2s, box-shadow 0.2s',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: '15px'
                                        }}
                                        onMouseOver={e => {
                                            e.currentTarget.style.transform = 'scale(1.03)';
                                            e.currentTarget.style.boxShadow = `0 10px 25px ${rankColor}44`;
                                        }}
                                        onMouseOut={e => {
                                            e.currentTarget.style.transform = 'scale(1)';
                                            e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.4)';
                                        }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ fontSize: '13px', color: '#aaa', fontWeight: 'bold' }}>{partida.dataHora}</span>
                                            <span style={{ backgroundColor: `${rankColor}22`, color: rankColor, padding: '6px 12px', borderRadius: '10px', fontSize: '13px', fontWeight: '900' }}>
                                                {rankLabel}
                                            </span>
                                        </div>

                                        <h3 style={{ margin: 0, color: '#fff', fontSize: '20px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{partida.tabuleiroNome}</h3>

                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px', fontSize: '14px' }}>
                                            <div><span style={{ color: '#aaa' }}>Rodadas:</span> <strong style={{ color: '#fff' }}>{partida.rodadaAtual || 0}</strong></div>
                                            <div><span style={{ color: '#aaa' }}>Casas Verdes:</span> <strong style={{ color: '#00C853' }}>{partida.estatisticas?.verdes || 0}</strong></div>
                                            <div><span style={{ color: '#aaa' }}>Casas Vermelhas:</span> <strong style={{ color: '#F44336' }}>{partida.estatisticas?.vermelhas || 0}</strong></div>
                                            <div><span style={{ color: '#aaa' }}>Minigames:</span> <strong style={{ color: '#FFB300' }}>{partida.estatisticas?.laranjaAcertos || 0}/{(partida.estatisticas?.laranjaAcertos || 0) + (partida.estatisticas?.laranjaErros || 0)}</strong></div>
                                        </div>
                                        <span style={{ alignSelf: 'center', fontSize: '12px', color: '#FFB300', fontWeight: 'bold', textTransform: 'uppercase', marginTop: '10px', letterSpacing: '0.5px' }}>Clique para Abrir o Pódio 🏆</span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}


            {/* ===================== MODAIS (INALTERADOS) ===================== */}

            {/* MODAL DO DETALHE DO HISTÓRICO */}
            {selectedMatch && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9999 }}>
                    <VictoryScreen
                        faseVitoria="podio"
                        placarPodio={selectedMatch.placarPodio}
                        estatisticas={selectedMatch.estatisticas}
                        rodadaAtual={selectedMatch.rodadaAtual}
                        estiloModal={{ opacity: 1, transform: 'scale(1)' }}
                        onClose={() => { playSFX('ui_fechar_modal'); setSelectedMatch(null); }}
                    />
                </div>
            )}

            {/* MODAL DE CÓDIGOS */}
            {isModalSegredosAberto && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 7000, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{ backgroundColor: '#1a1f4d', borderRadius: '20px', border: '4px solid #FFB300', padding: '40px', width: '550px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 15px 40px rgba(255, 179, 0, 0.2)', animation: 'scaleUp 0.3s cubic-bezier(0.25, 1, 0.5, 1)', overflowY: 'auto' }}>
                        <h2 style={{ fontSize: '32px', color: '#FFB300', margin: '0 0 10px 0', textTransform: 'uppercase', fontWeight: '900', letterSpacing: '1px' }}>Digitar Códigos</h2>
                        <p style={{ color: '#ccc', fontSize: '15px', textAlign: 'center', marginBottom: '25px', maxWidth: '400px' }}>Digite códigos para acessar ferramentas, atalhos e outras funções especiais.</p>

                        <form onSubmit={handleVerificarCodigo} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', width: '80%', marginBottom: '30px' }}>
                            <input
                                type="text"
                                value={segredoCodigo}
                                className="input-codigos"
                                onChange={(e) => setSegredoCodigo(e.target.value)}
                                placeholder="Digite o código..."
                                style={{
                                    width: '100%',
                                    backgroundColor: 'rgba(255,255,255,0.05)',
                                    border: '2px solid rgba(255,255,255,0.2)',
                                    borderRadius: '12px',
                                    padding: '15px 20px',
                                    color: '#fff',
                                    fontSize: '18px',
                                    fontWeight: 'bold',
                                    outline: 'none',
                                    textAlign: 'center',
                                    transition: 'border 0.3s'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#FFB300'}
                                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.2)'}
                            />
                            <button
                                type="submit"
                                style={{
                                    backgroundColor: '#FFB300',
                                    color: '#1a1f4d',
                                    border: 'none',
                                    borderRadius: '12px',
                                    padding: '14px 40px',
                                    fontSize: '18px',
                                    fontWeight: '900',
                                    cursor: 'pointer',
                                    textTransform: 'uppercase',
                                    transition: 'transform 0.1s, background-color 0.2s',
                                    width: '60%',
                                    textAlign: 'center',
                                    transform: 'scale(1) translateZ(0)',
                                    backfaceVisibility: 'hidden'
                                }}
                                onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95) translateZ(0)'}
                                onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1) translateZ(0)'}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.transform = 'scale(1.05) translateZ(0)';
                                    e.currentTarget.style.backgroundColor = '#FFC107';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.transform = 'scale(1) translateZ(0)';
                                    e.currentTarget.style.backgroundColor = '#FFB300';
                                }}
                            >
                                Confirmar
                            </button>
                        </form>

                        {segredoMensagem.texto && (
                            <div style={{
                                backgroundColor: segredoMensagem.tipo === 'erro' ? 'rgba(244,67,54,0.15)' : 'rgba(0,200,83,0.15)',
                                border: `2px solid ${segredoMensagem.tipo === 'erro' ? '#F44336' : '#00C853'}`,
                                color: segredoMensagem.tipo === 'erro' ? '#FF8A80' : '#69F0AE',
                                padding: '12px 20px',
                                borderRadius: '10px',
                                fontWeight: 'bold',
                                fontSize: '15px',
                                textAlign: 'center',
                                marginBottom: '30px',
                                width: '90%'
                            }}>
                                {segredoMensagem.texto}
                            </div>
                        )}

                        <button
                            onClick={() => {
                                setModalSegredosAberto(false);
                                setSegredoMensagem({ texto: '', tipo: '' });
                            }}
                            style={{
                                backgroundColor: 'transparent',
                                border: '2px solid #fff',
                                color: '#fff',
                                fontSize: '18px',
                                fontWeight: 'bold',
                                borderRadius: '12px',
                                padding: '12px 40px',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                width: '100%',
                                textTransform: 'uppercase'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.backgroundColor = '#fff';
                                e.currentTarget.style.color = '#1a1f4d';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                                e.currentTarget.style.color = '#fff';
                            }}
                        >
                            Fechar
                        </button>
                    </div>
                </div>
            )}



            {isModalPerfilAberto && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 6000, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{ backgroundColor: '#1a1f4d', borderRadius: '20px', border: '4px solid #00C853', padding: '50px', width: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 15px 40px rgba(0,0,0,0.8)', animation: 'scaleUp 0.3s cubic-bezier(0.25, 1, 0.5, 1)' }}>
                        <h2 style={{ fontSize: '36px', color: '#00C853', margin: '0 0 35px 0', textTransform: 'uppercase' }}>Editar Perfil</h2>

                        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '10px', marginBottom: '35px', alignItems: 'center' }}>
                            <label style={{ fontSize: '18px', fontWeight: 'bold', color: '#aaa', textTransform: 'uppercase', textAlign: 'center' }}>Nome do Usuário</label>
                            <input type="text" value={nomeJogador} placeholder="Digite seu nome" onChange={(e) => setNomeJogador(e.target.value)} maxLength={12} style={{ width: '80%', backgroundColor: 'rgba(255,255,255,0.05)', border: '2px solid rgba(255,255,255,0.2)', borderRadius: '12px', padding: '18px', color: '#fff', fontSize: '22px', fontWeight: 'bold', outline: 'none', textAlign: 'center', transition: 'border 0.3s' }} onFocus={(e) => e.target.style.borderColor = '#00C853'} onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.2)'} />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '15px', marginBottom: '45px' }}>
                            <label style={{ fontSize: '18px', fontWeight: 'bold', color: '#aaa', textTransform: 'uppercase', textAlign: 'center' }}>Selecione seu Avatar</label>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '25px' }}>
                                {AVATARES.map((avatar, index) => {
                                    const isSelected = avatarSelecionado === index;
                                    return (
                                        <div key={index} onClick={() => setAvatarSelecionado(index)} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}>
                                            <img src={avatar} alt={`Avatar ${index + 1}`} style={{ width: '90px', height: '90px', objectFit: 'cover', borderRadius: '50%', backgroundColor: '#2e377f', border: isSelected ? '5px solid #00C853' : '3px solid transparent', boxShadow: isSelected ? '0 0 15px rgba(0, 200, 83, 0.6)' : 'none', transform: isSelected ? 'scale(1.15)' : 'scale(1)', transition: 'all 0.2s cubic-bezier(0.25, 1, 0.5, 1)' }} />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <button onClick={() => { playSFX('ui_fechar_modal'); setModalPerfilAberto(false); }} style={{ backgroundColor: '#00C853', color: '#1a1f4d', fontSize: '22px', fontWeight: '900', border: 'none', borderRadius: '12px', padding: '18px 40px', cursor: 'pointer', boxShadow: '0 6px 0 #009624', transition: 'all 0.2s', textTransform: 'uppercase', width: '100%' }}>
                            SALVAR E FECHAR
                        </button>
                    </div>
                </div>
            )}

            {/* MODAL CONFIRMAR SAIR */}
            {mostrarConfirmacaoSair && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{ backgroundColor: '#1a1f4d', padding: '40px', borderRadius: '20px', border: '4px solid #F44336', textAlign: 'center', maxWidth: '500px', boxShadow: '0 10px 30px rgba(0,0,0,0.8)', animation: 'scaleUp 0.3s cubic-bezier(0.25, 1, 0.5, 1)' }}>
                        <h2 style={{ color: '#F44336', fontSize: '32px', marginBottom: '20px', textTransform: 'uppercase', fontStyle: 'italic' }}>Sair do Jogo?</h2>
                        <p style={{ color: '#fff', fontSize: '20px', marginBottom: '40px' }}>Tem certeza que deseja voltar para o Menu Principal?</p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
                            <button onClick={() => setMostrarConfirmacaoSair(false)} style={{ backgroundColor: '#555', color: '#fff', border: 'none', padding: '15px 30px', fontSize: '18px', fontWeight: 'bold', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s' }}>CANCELAR</button>
                            <button onClick={() => navigate('/')} style={{ backgroundColor: '#F44336', color: '#fff', border: 'none', padding: '15px 30px', fontSize: '18px', fontWeight: 'bold', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s' }}>SIM, SAIR</button>
                        </div>
                    </div>
                </div>
            )}

            {/* TELA DE CELEBRACAO FINAL */}
            <CelebrationModal
                isOpen={mostrarCelebracao}
                startWithDialogue={celebrationStartWithDialogue}
                onClose={() => setMostrarCelebracao(false)}
            />

        </div>
    );
}