import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import imgLogo from '../assets/logo.png';
import { bancoCasasVerdes, bancoCasasVermelhas } from '../game/gameData';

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
import imgPrimeiraArte from '../assets/primeira_arte_segurança_em_jogo.png';
import imgBomGaroto from '../assets/cody_catware_bom_garoto.png';
import imgBrincando from '../assets/cody_catware_brincando.png';

const AVATARES = [imgAvatar1, imgAvatar2, imgAvatar3, imgAvatar4];
const ARTES_FASES = [imgFase1, imgFase2, imgFase3, imgFase4];

const TABULEIROS = [
    { id: 1, nome: "Nível 1 - Acadêmico", tema: "Autenticação, Backup, Boatos, Celulares e Tablets, Privacidade, Redes Sociais", dificuldade: "Fácil", descricao: "Foco em compartilhamento básico de informações e os primeiros passos na vida digital acadêmica." },
    { id: 2, nome: "Nível 2 - Internet", tema: "Banco via Internet, Comércio via Internet, Redes, Furto de Celular, Golpes: Não se Deixe Enganar, Golpes: Evite Fraudes", dificuldade: "Médio", descricao: "Foco em entretenimento, compras online e armadilhas complexas nas redes sociais e aplicativos." },
    { id: 3, nome: "Nível 3 - Trabalho", tema: "Trabalho, Computadores, Códigos Maliciosos, Proteção de Dados, Vazamento de Dados, Golpes: Caiu? Veja o que Fazer", dificuldade: "Difícil", descricao: "Foco em responsabilidade corporativa, e-mails falsos, ataques direcionados e segurança no trabalho." },
    { id: 4, nome: "Nível 4 - O Desafio Final", tema: "Todos os Temas da Cartilha (Privacidade, Autenticação, Golpes, etc.)", dificuldade: "Muito Difícil", descricao: "Engloba todos os temas anteriores simultaneamente, exigindo alta complexidade e domínio das mecânicas." }
];

const ARTES_SECRETAS = [
    { key: 'hero', nome: 'Primeira Arte do Jogo', img: imgPrimeiraArte, descricao: 'A primeira arte conceitual criada para o jogo Segurança em Jogo!', faseLiberacao: 2 },
    { key: 'catware', nome: 'Cody e CatWare - Brincando', img: imgBrincando, descricao: 'Cody e CatWare brincando juntos em harmonia cibernética!', faseLiberacao: 3 },
    { key: 'cody', nome: 'Cody e CatWare - Bom Garoto', img: imgBomGaroto, descricao: 'Cody e CatWare mostrando que, no fundo, podem ser bons parceiros!', faseLiberacao: 4 }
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

    const [artesDesbloqueadas, setArtesDesbloqueadas] = useState(() => {
        const saved = localStorage.getItem('segredos_artes');
        return saved ? JSON.parse(saved) : [];
    });

    // Modal Segredos
    const [isModalSegredosAberto, setModalSegredosAberto] = useState(false);
    const [segredoCodigo, setSegredoCodigo] = useState('');
    const [segredoMensagem, setSegredoMensagem] = useState({ texto: '', tipo: '' }); // tipo: 'sucesso', 'erro', 'info'

    // Modal Zoom de Arte Secreta
    const [activeArtZoom, setActiveArtZoom] = useState(null);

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
        } catch (e) {}
        const arts = JSON.parse(localStorage.getItem('segredos_artes')) || [];
        return arts.includes('cody'); // 'cody' matches level 4 completed
    })();

    useEffect(() => {
        if (localStorage.getItem('mostrarFimJogo') === 'true') {
            localStorage.removeItem('mostrarFimJogo');
            setCelebrationStartWithDialogue(true);
            setMostrarCelebracao(true);
        }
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
        setIsTransitioning(true);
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
        } else if (codigoNormalizado === 'arte1' || codigoNormalizado === 'arte2' || codigoNormalizado === 'arte3') {
            let keyToUnlock = '';
            if (codigoNormalizado === 'arte1') keyToUnlock = 'hero';
            else if (codigoNormalizado === 'arte2') keyToUnlock = 'catware';
            else if (codigoNormalizado === 'arte3') keyToUnlock = 'cody';

            if (artesDesbloqueadas.includes(keyToUnlock)) {
                setSegredoMensagem({
                    texto: 'ℹ️ ESTA ARTE JÁ ESTÁ DESBLOQUEADA!',
                    tipo: 'info'
                });
            } else {
                const novasArtes = [...artesDesbloqueadas, keyToUnlock];
                localStorage.setItem('segredos_artes', JSON.stringify(novasArtes));
                setArtesDesbloqueadas(novasArtes);
                setSegredoMensagem({
                    texto: `✅ ARTE CONCEITUAL DESBLOQUEADA!`,
                    tipo: 'sucesso'
                });
            }
        } else {
            setSegredoMensagem({
                texto: '❌ CÓDIGO INVÁLIDO. TENTE NOVAMENTE!',
                tipo: 'erro'
            });
        }
        setSegredoCodigo('');
    };

    return (
        <div style={{ backgroundColor: '#1a1f4d', height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', color: '#fff', fontFamily: 'sans-serif', overflow: 'hidden', position: 'relative' }}>

            <style>{`
         @keyframes fadeInOverlay { from { opacity: 0; } to { opacity: 1; } }
         @keyframes slideFadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
         @keyframes scaleUp { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
         
         .seta-nav {
             background: rgba(0,0,0,0.5); border: 2px solid #FFB300; color: #FFB300; font-size: 40px; 
             width: 60px; height: 60px; border-radius: 50%; display: flex; justify-content: center; alignItems: center;
             cursor: pointer; transition: all 0.2s; z-index: 20;
         }
         .seta-nav:hover { background: #FFB300; color: #1a1f4d; transform: scale(1.1); }
         
         .timeline-item { cursor: pointer; transition: all 0.3s; }
         .timeline-item:hover { transform: scale(1.1); }

         .input-segredos::placeholder {
             color: rgba(255,255,255,0.4);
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
                                <span style={{ color: '#FFB300' }}>Tema:</span> {currentTab.tema}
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
                <div onClick={() => setModalDescoberta(null)} style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 5000, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}>
                    <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', alignItems: 'center', gap: '40px', maxWidth: '1200px', width: '95%', animation: 'scaleUp 0.3s cubic-bezier(0.25, 1, 0.5, 1)' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                            <img src={avatarSelecionado !== null ? AVATARES[avatarSelecionado] : AVATARES[0]} alt="Avatar" style={{ width: '220px', height: '220px', borderRadius: '50%', objectFit: 'cover', backgroundColor: '#fff', border: `8px solid ${modalDescoberta.tipo === 'verde' ? '#00C853' : '#F44336'}`, boxShadow: `0 0 40px ${modalDescoberta.tipo === 'verde' ? '#00C853' : '#F44336'}` }} />
                            <h3 style={{ marginTop: '20px', color: '#fff', fontWeight: 'bold', fontSize: '20px', letterSpacing: '0.5px', textShadow: '2px 2px 5px rgba(0,0,0,0.8)' }}>SEU AVATAR</h3>
                        </div>
                        <div style={{ display: 'flex', flex: 1, backgroundColor: '#1a1f4d', borderRadius: '15px', border: `4px solid ${modalDescoberta.tipo === 'verde' ? '#00C853' : '#F44336'}`, overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}>
                            <div style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', position: 'relative', alignItems: 'center' }}>
                                <div style={{ backgroundColor: '#FFB300', color: '#1a1f4d', padding: '5px 15px', borderRadius: '20px', fontWeight: '900', fontSize: '14px', marginBottom: '20px', textTransform: 'uppercase' }}>DESCOBERTA DO GUIA</div>
                                <h2 style={{ color: modalDescoberta.tipo === 'verde' ? '#00C853' : '#F44336', marginBottom: '20px', fontSize: '28px', textTransform: 'uppercase', textAlign: 'center', letterSpacing: '1px' }}>{modalDescoberta.titulo}</h2>
                                { (modalDescoberta.tipo === 'verde' || modalDescoberta.tipo === 'vermelho') ? (
                                    <div style={{
                                        width: '100%',
                                        height: '200px',
                                        background: 'linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0.08))',
                                        border: '2px solid rgba(255,255,255,0.15)',
                                        borderRadius: '16px',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        marginBottom: '20px',
                                        boxShadow: 'inset 0 0 20px rgba(255,255,255,0.05)',
                                        userSelect: 'none'
                                    }}>
                                        <span style={{
                                            fontSize: '90px',
                                            filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.3))'
                                        }}>
                                            {modalDescoberta.emojis || (modalDescoberta.tipo === 'verde' ? '🛡️✅' : '⚠️🚨')}
                                        </span>
                                    </div>
                                ) : (
                                    <div style={{ width: '100%', height: '200px', backgroundColor: 'rgba(255,255,255,0.05)', border: '2px dashed rgba(255,255,255,0.2)', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '20px' }}>
                                        <span style={{ color: '#ccc', fontSize: '18px' }}>🖼️ IMAGEM DA CENA</span>
                                    </div>
                                )}
                                <p style={{ fontSize: '20px', lineHeight: '1.5', marginBottom: '30px', textAlign: 'center', padding: '0 20px' }}>{modalDescoberta.texto}</p>
                                <div style={{ backgroundColor: modalDescoberta.tipo === 'verde' ? '#00C853' : '#F44336', color: 'white', padding: '15px 30px', borderRadius: '10px', fontSize: '22px', fontWeight: 'bold', textAlign: 'center', textTransform: 'uppercase', width: '80%', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }}>
                                    {modalDescoberta.efeitoTexto}
                                </div>
                            </div>
                        </div>
                        {modalDescoberta.tipo === 'vermelho' && (
                            <div style={{ width: '280px', backgroundColor: 'rgba(30, 25, 60, 0.95)', border: '2px solid #F44336', borderRadius: '15px', padding: '25px', display: 'flex', flexDirection: 'column', boxShadow: '0 10px 20px rgba(0,0,0,0.5)', flexShrink: 0 }}>
                                <h3 style={{ color: '#FFB300', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px', textTransform: 'uppercase' }}><span style={{ fontSize: '20px' }}>💡</span> CONSELHO:</h3>
                                <p style={{ color: '#e0e0e0', fontSize: '15px', lineHeight: '1.6', flex: 1 }}>{modalDescoberta.conselho}</p>
                            </div>
                        )}
                    </div>
                    <button onClick={() => setModalDescoberta(null)} style={{ marginTop: '40px', padding: '15px 40px', fontSize: '18px', fontWeight: 'bold', borderRadius: '10px', border: '2px solid #fff', backgroundColor: 'transparent', color: '#fff', cursor: 'pointer' }}>FECHAR (X)</button>
                </div>
            )}

            {/* CABEÇALHO CENTRALIZADO */}
            <div style={{ backgroundColor: '#0a0f32', padding: '15px 30px', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottom: '4px solid #FFB300', flexShrink: 0, zIndex: 10 }}>

                {/* LOGO E PERFIL DO USUÁRIO (ESQUERDA) */}
                <div style={{ width: '320px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <img
                        src={imgLogo} alt="Segurança em Jogo" onClick={() => setMostrarConfirmacaoSair(true)}
                        style={{ height: '50px', objectFit: 'contain', cursor: 'pointer', transition: 'all 0.3s', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.5))' }}
                        onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.filter = 'drop-shadow(0 0 15px rgba(255, 179, 0, 0.6))'; }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.filter = 'drop-shadow(0 4px 6px rgba(0,0,0,0.5))'; }}
                    />
                    <div onClick={() => setModalPerfilAberto(true)} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.03)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}>
                        <img src={avatarSelecionado !== null ? AVATARES[avatarSelecionado] : AVATARES[0]} alt="Perfil" style={{ width: '50px', height: '50px', borderRadius: '50%', border: '3px solid #00C853', objectFit: 'cover', backgroundColor: '#fff', boxShadow: '0 0 10px rgba(0, 200, 83, 0.5)' }} />
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                            <span style={{ fontSize: '9px', color: '#aaa', textTransform: 'uppercase', fontWeight: 'bold' }}>JOGADOR</span>
                            <span style={{ fontSize: '14px', color: '#fff', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{nomeJogador || 'Definir Perfil'}</span>
                        </div>
                    </div>
                </div>

                {/* NAVEGAÇÃO (CENTRO) */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <button onClick={() => setAbaAtiva('partida')} style={{
                        backgroundColor: abaAtiva === 'partida' ? '#FFB300' : 'rgba(255, 255, 255, 0.05)',
                        color: abaAtiva === 'partida' ? '#1a1f4d' : '#fff',
                        border: abaAtiva === 'partida' ? '3px solid #fff' : '2px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '12px', padding: '10px 22px', fontSize: '16px', fontWeight: '900',
                        cursor: 'pointer', textTransform: 'uppercase', transition: 'all 0.2s ease-in-out',
                        boxShadow: abaAtiva === 'partida' ? '0 0 15px rgba(255,179,0,0.5)' : 'none',
                        transform: abaAtiva === 'partida' ? 'scale(1.05)' : 'scale(1)'
                    }}
                        onMouseOver={(e) => {
                            if (abaAtiva !== 'partida') {
                                e.currentTarget.style.backgroundColor = 'rgba(255, 179, 0, 0.1)';
                                e.currentTarget.style.borderColor = '#FFB300';
                                e.currentTarget.style.color = '#FFB300';
                            }
                        }}
                        onMouseOut={(e) => {
                            if (abaAtiva !== 'partida') {
                                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                                e.currentTarget.style.color = '#fff';
                            }
                        }}
                    >Nova Partida</button>

                    <button onClick={() => setAbaAtiva('descobertas')} style={{
                        backgroundColor: abaAtiva === 'descobertas' ? '#00C853' : 'rgba(255, 255, 255, 0.05)',
                        color: abaAtiva === 'descobertas' ? '#1a1f4d' : '#fff',
                        border: abaAtiva === 'descobertas' ? '3px solid #fff' : '2px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '12px', padding: '10px 22px', fontSize: '16px', fontWeight: '900',
                        cursor: 'pointer', textTransform: 'uppercase', transition: 'all 0.2s ease-in-out',
                        boxShadow: abaAtiva === 'descobertas' ? '0 0 15px rgba(0,200,83,0.5)' : 'none',
                        transform: abaAtiva === 'descobertas' ? 'scale(1.05)' : 'scale(1)'
                    }}
                        onMouseOver={(e) => {
                            if (abaAtiva !== 'descobertas') {
                                e.currentTarget.style.backgroundColor = 'rgba(0, 200, 83, 0.1)';
                                e.currentTarget.style.borderColor = '#00C853';
                                e.currentTarget.style.color = '#00C853';
                            }
                        }}
                        onMouseOut={(e) => {
                            if (abaAtiva !== 'descobertas') {
                                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                                e.currentTarget.style.color = '#fff';
                            }
                        }}
                    >Guia de Descobertas</button>

                    <button onClick={() => {
                        setAbaAtiva('historico');
                        setHistoricoPartidas(JSON.parse(localStorage.getItem('historicoPartidas')) || []);
                    }} style={{
                        backgroundColor: abaAtiva === 'historico' ? '#9B59B6' : 'rgba(255, 255, 255, 0.05)',
                        color: abaAtiva === 'historico' ? '#1a1f4d' : '#fff',
                        border: abaAtiva === 'historico' ? '3px solid #fff' : '2px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '12px', padding: '10px 22px', fontSize: '16px', fontWeight: '900',
                        cursor: 'pointer', textTransform: 'uppercase', transition: 'all 0.2s ease-in-out',
                        boxShadow: abaAtiva === 'historico' ? '0 0 15px rgba(155,89,182,0.5)' : 'none',
                        transform: abaAtiva === 'historico' ? 'scale(1.05)' : 'scale(1)'
                    }}
                        onMouseOver={(e) => {
                            if (abaAtiva !== 'historico') {
                                e.currentTarget.style.backgroundColor = 'rgba(155, 89, 182, 0.1)';
                                e.currentTarget.style.borderColor = '#9B59B6';
                                e.currentTarget.style.color = '#9B59B6';
                            }
                        }}
                        onMouseOut={(e) => {
                            if (abaAtiva !== 'historico') {
                                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                                e.currentTarget.style.color = '#fff';
                            }
                        }}
                    >Histórico</button>

                    <button onClick={() => setModalSegredosAberto(true)} style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        color: '#FFB300',
                        border: '2px solid #FFB300',
                        borderRadius: '12px', padding: '10px 22px', fontSize: '16px', fontWeight: '900',
                        cursor: 'pointer', textTransform: 'uppercase', transition: 'all 0.2s ease-in-out',
                        boxShadow: '0 0 10px rgba(255,179,0,0.2)'
                    }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.backgroundColor = '#FFB300';
                            e.currentTarget.style.color = '#1a1f4d';
                            e.currentTarget.style.boxShadow = '0 0 20px rgba(255,179,0,0.6)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                            e.currentTarget.style.color = '#FFB300';
                            e.currentTarget.style.boxShadow = '0 0 10px rgba(255,179,0,0.2)';
                        }}
                    >Segredos 🔐</button>

                    {hasCompletedGame && (
                        <button onClick={() => {
                            setCelebrationStartWithDialogue(false);
                            setMostrarCelebracao(true);
                        }} style={{
                            backgroundColor: 'rgba(0, 200, 83, 0.15)',
                            color: '#00C853',
                            border: '2px solid #00C853',
                            borderRadius: '12px', padding: '10px 22px', fontSize: '16px', fontWeight: '900',
                            cursor: 'pointer', textTransform: 'uppercase', transition: 'all 0.2s ease-in-out',
                            boxShadow: '0 0 10px rgba(0,200,83,0.3)',
                            transform: 'scale(1)'
                        }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.backgroundColor = '#00C853';
                                e.currentTarget.style.color = '#1a1f4d';
                                e.currentTarget.style.boxShadow = '0 0 20px rgba(0,200,83,0.6)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.backgroundColor = 'rgba(0, 200, 83, 0.15)';
                                e.currentTarget.style.color = '#00C853';
                                e.currentTarget.style.boxShadow = '0 0 10px rgba(0,200,83,0.3)';
                            }}
                        >Conclusão 🏆</button>
                    )}
                </div>

                {/* ESPAÇO PARA EQUILÍBRIO (DIREITA) */}
                <div style={{ width: '320px' }}></div>
            </div>

            {abaAtiva === 'partida' && (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
                    {/* Arte de Fundo Fullscreen */}
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1,
                        backgroundImage: `linear-gradient(to top, rgba(10, 15, 50, 0.85) 0%, rgba(10, 15, 50, 0.2) 40%, rgba(10, 15, 50, 0.4) 100%), url('${ARTES_FASES[tabuleiroSelecionado]}')`,
                        backgroundSize: 'cover', backgroundPosition: 'center', transition: 'background-image 0.5s ease-in-out'
                    }}></div>

                    <button className="seta-nav" style={{ position: 'absolute', left: '40px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }} onClick={() => mudarFase(-1)}>◀</button>

                    <div key={animKey} style={{ zIndex: 5, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', animation: 'slideFadeIn 0.4s ease-out', padding: '20px' }}>
                        <div style={{
                            backgroundColor: 'rgba(10, 15, 50, 0.75)',
                            border: '2px solid rgba(255,255,255,0.15)',
                            backdropFilter: 'blur(10px)',
                            borderRadius: '24px',
                            padding: '30px 40px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            width: '420px',
                            maxWidth: '90%',
                            boxShadow: '0 15px 40px rgba(0,0,0,0.6)',
                            gap: '12px'
                        }}>
                            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#aaa' }}>
                                Dificuldade: <span style={{ color: currentTab.dificuldade === 'Fácil' ? '#00C853' : currentTab.dificuldade === 'Médio' ? '#FFB300' : '#F44336' }}>{currentTab.dificuldade.toLowerCase()}</span>
                            </div>
                            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#FFB300', marginTop: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                Nível: {currentTab.id}
                            </div>
                            <h1 style={{ fontSize: '32px', margin: '0', color: '#fff', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '1px', textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>
                                {currentTab.nome.split(" - ")[1] || currentTab.nome}
                            </h1>
                            <h3 style={{ fontSize: '18px', color: '#FFB300', margin: '10px 0 0 0', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                Tema: {currentTab.tema}
                            </h3>
                        </div>
                    </div>

                    <button className="seta-nav" style={{ position: 'absolute', right: '40px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }} onClick={() => mudarFase(1)}>▶</button>

                    <div style={{ zIndex: 10, display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
                        <button
                            onClick={iniciarPartida}
                            disabled={isSelectedFaseLocked}
                            style={{
                                backgroundColor: isSelectedFaseLocked ? '#555' : '#00C853',
                                color: isSelectedFaseLocked ? '#aaa' : '#1a1f4d',
                                fontSize: '26px', fontWeight: '900', border: 'none', borderRadius: '15px', padding: '20px 60px',
                                cursor: isSelectedFaseLocked ? 'not-allowed' : 'pointer',
                                boxShadow: isSelectedFaseLocked ? '0 8px 0 #333' : '0 8px 0 #009624',
                                transition: 'all 0.2s', textTransform: 'uppercase'
                            }}>
                            {isSelectedFaseLocked ? 'FASE BLOQUEADA 🔒' : 'INICIAR JORNADA 🚀'}
                        </button>
                    </div>

                    {/* TIMELINE DE FASES (RODAPÉ) - FICOU MAIOR E MAIS DESTACADA */}
                    <div style={{ backgroundColor: 'rgba(10, 15, 50, 0.85)', backdropFilter: 'blur(10px)', borderTop: '3px solid rgba(255,179,0,0.5)', zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px 40px', flexShrink: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', width: '100%', maxWidth: '1000px', justifyContent: 'space-between' }}>
                            {TABULEIROS.map((tab, idx) => {
                                const isSelected = tabuleiroSelecionado === idx;
                                const isLocked = !fasesLiberadas.includes(tab.id);
                                const emojisFase = ['🎒', '🌐', '💼', '⚔️'];
                                return (
                                    <React.Fragment key={tab.id}>
                                        <div className="timeline-item" onClick={() => { setTabuleiroSelecionado(idx); setAnimKey(prev => prev + 1); }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer', opacity: isLocked ? 0.65 : 1 }}>
                                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: isSelected ? '#FFB300' : 'rgba(26,31,77,0.6)', border: `4px solid ${isSelected ? '#fff' : 'rgba(255,255,255,0.2)'}`, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '36px', boxShadow: isSelected ? '0 0 30px #FFB300' : 'none', transition: 'all 0.3s' }}>
                                                {isLocked ? '🔒' : emojisFase[idx]}
                                            </div>
                                            <span style={{ marginTop: '15px', fontSize: '18px', fontWeight: 'bold', color: isSelected ? '#FFB300' : '#aaa', textTransform: 'uppercase' }}>Nível {idx + 1}</span>
                                        </div>
                                        {idx < TABULEIROS.length - 1 && (
                                            <div style={{ flex: 1, height: '6px', backgroundColor: idx < tabuleiroSelecionado ? '#FFB300' : 'rgba(255,255,255,0.1)', margin: '0 20px', borderRadius: '4px', transform: 'translateY(-18px)', transition: 'background-color 0.4s' }}></div>
                                        )}
                                    </React.Fragment>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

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
                                    <div key={index} onClick={() => setModalDescoberta(carta)} style={{ backgroundColor: '#1a1f4d', border: `3px solid ${corBorda}`, borderRadius: '15px', padding: '25px', display: 'flex', flexDirection: 'column', boxShadow: `0 10px 20px rgba(0,0,0,0.4)`, cursor: 'pointer', transition: 'transform 0.2s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                                            <span style={{ fontSize: '30px' }}>{isVerde ? '🛡️' : '⚠️'}</span>
                                            <span style={{ backgroundColor: isVerde ? 'rgba(0, 200, 83, 0.2)' : 'rgba(244, 67, 54, 0.2)', color: corBorda, padding: '5px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>{isVerde ? 'Boa Prática' : 'Ameaça'}</span>
                                        </div>
                                        <h3 style={{ color: '#fff', fontSize: '18px', marginBottom: '15px', lineHeight: '1.3' }}>{carta.titulo}</h3>
                                        <p style={{ color: '#aaa', fontSize: '14px', lineHeight: '1.5', flex: 1 }}>{carta.texto.substring(0, 80)}...</p>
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

            {/* NOVO ABA DE HISTÓRICO DE PARTIDAS */}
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
                                        onClick={() => setSelectedMatch(partida)}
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

            {/* MODAL DO DETALHE DO HISTÓRICO (VICTORY SCREEN ADAPTADO) */}
            {selectedMatch && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9999 }}>
                    <VictoryScreen
                        faseVitoria="podio"
                        placarPodio={selectedMatch.placarPodio}
                        estatisticas={selectedMatch.estatisticas}
                        rodadaAtual={selectedMatch.rodadaAtual}
                        estiloModal={{ opacity: 1, transform: 'scale(1)' }}
                        onClose={() => setSelectedMatch(null)}
                    />
                </div>
            )}

            {/* MODAL DE SEGREDOS */}
            {isModalSegredosAberto && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 7000, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{ backgroundColor: '#1a1f4d', borderRadius: '20px', border: '4px solid #FFB300', padding: '40px', width: '750px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 15px 40px rgba(255, 179, 0, 0.2)', animation: 'scaleUp 0.3s cubic-bezier(0.25, 1, 0.5, 1)', overflowY: 'auto' }}>
                        <h2 style={{ fontSize: '32px', color: '#FFB300', margin: '0 0 10px 0', textTransform: 'uppercase', fontWeight: '900', letterSpacing: '1px' }}>🔐 Área Secreta: Segredos</h2>
                        <p style={{ color: '#ccc', fontSize: '15px', textAlign: 'center', marginBottom: '25px', maxWidth: '600px' }}>Digite códigos secretos para liberar fases ou habilitar ferramentas de desenvolvimento. As artes exclusivas abaixo são desbloqueadas automaticamente ao concluir os níveis correspondentes.</p>

                        {/* Form de Input */}
                        <form onSubmit={handleVerificarCodigo} style={{ display: 'flex', gap: '15px', width: '90%', marginBottom: '20px' }}>
                            <input
                                type="text"
                                value={segredoCodigo}
                                className="input-segredos"
                                onChange={(e) => setSegredoCodigo(e.target.value)}
                                placeholder="Digite o código secreto..."
                                style={{
                                    flex: 1,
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
                                    padding: '0 30px',
                                    fontSize: '18px',
                                    fontWeight: '900',
                                    cursor: 'pointer',
                                    textTransform: 'uppercase',
                                    transition: 'transform 0.1s'
                                }}
                                onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
                                onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                Confirmar
                            </button>
                        </form>

                        {/* Mensagem de Feedback */}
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

                        {/* Galeria de Artes */}
                        <h3 style={{ alignSelf: 'flex-start', color: '#fff', fontSize: '20px', fontWeight: '900', borderBottom: '2px solid rgba(255,255,255,0.1)', width: '100%', paddingBottom: '8px', marginBottom: '20px', textTransform: 'uppercase' }}>
                            🎨 Galeria de Artes Secretas
                        </h3>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', width: '100%', marginBottom: '40px' }}>
                            {ARTES_SECRETAS.map((art) => {
                                const isUnlocked = artesDesbloqueadas.includes(art.key);
                                return (
                                    <div
                                        key={art.key}
                                        onClick={isUnlocked ? () => setActiveArtZoom(art) : undefined}
                                        style={{
                                            backgroundColor: 'rgba(26,31,77,0.5)',
                                            border: `2px solid ${isUnlocked ? '#00C853' : 'rgba(255,255,255,0.1)'}`,
                                            borderRadius: '12px',
                                            padding: '15px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            cursor: isUnlocked ? 'pointer' : 'default',
                                            opacity: isUnlocked ? 1 : 0.5,
                                            minHeight: '180px',
                                            textAlign: 'center',
                                            transition: 'transform 0.2s'
                                        }}
                                        onMouseOver={e => { if (isUnlocked) e.currentTarget.style.transform = 'scale(1.05)'; }}
                                        onMouseOut={e => { if (isUnlocked) e.currentTarget.style.transform = 'scale(1)'; }}
                                    >
                                        {isUnlocked ? (
                                            <>
                                                <img src={art.img} alt={art.nome} style={{ width: '90px', height: '90px', objectFit: 'contain', marginBottom: '10px', filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))' }} />
                                                <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#fff' }}>{art.nome}</span>
                                                <span style={{ fontSize: '10px', color: '#00C853', fontWeight: 'bold', textTransform: 'uppercase', marginTop: '5px' }}>Ampliar 🔍</span>
                                            </>
                                        ) : (
                                            <>
                                                <span style={{ fontSize: '36px', marginBottom: '10px' }}>🔒</span>
                                                <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#aaa', marginBottom: '5px' }}>Arte Secreta</span>
                                                <span style={{ fontSize: '11px', color: '#888' }}>Complete a Fase {art.faseLiberacao} para liberar</span>
                                            </>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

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
                            Fechar Área Secreta
                        </button>
                    </div>
                </div>
            )}

            {/* MODAL ZOOM DE ARTE SECRETA */}
            {activeArtZoom && (
                <div onClick={() => setActiveArtZoom(null)} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.92)', zIndex: 8000, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}>
                    <div onClick={(e) => e.stopPropagation()} style={{ backgroundColor: '#1a1f4d', border: '4px solid #00C853', borderRadius: '20px', padding: '35px', maxWidth: '1400px', width: '95%', display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'scaleUp 0.3s cubic-bezier(0.25, 1, 0.5, 1)', cursor: 'default', boxShadow: '0 20px 50px rgba(0,200,83,0.3)' }}>
                        <h2 style={{ color: '#00C853', fontSize: '32px', margin: '0 0 20px 0', textTransform: 'uppercase', fontWeight: '950', letterSpacing: '1.5px' }}>{activeArtZoom.nome}</h2>
                        <img src={activeArtZoom.img} alt={activeArtZoom.nome} style={{ width: '100%', maxHeight: '78vh', objectFit: 'contain', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '16px', padding: '10px', marginBottom: '25px', border: '2px solid rgba(255,255,255,0.1)' }} />
                        <p style={{ color: '#eee', fontSize: '20px', lineHeight: '1.6', textAlign: 'center', margin: '0 0 30px 0', maxWidth: '1000px' }}>{activeArtZoom.descricao}</p>
                        <button onClick={() => setActiveArtZoom(null)} style={{ padding: '16px 60px', backgroundColor: '#00C853', color: '#1a1f4d', fontSize: '18px', fontWeight: '900', border: 'none', borderRadius: '12px', cursor: 'pointer', boxShadow: '0 5px 0 #009624', textTransform: 'uppercase', letterSpacing: '1px' }}>Fechar Visualização</button>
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

                        <button onClick={() => setModalPerfilAberto(false)} style={{ backgroundColor: '#00C853', color: '#1a1f4d', fontSize: '22px', fontWeight: '900', border: 'none', borderRadius: '12px', padding: '18px 40px', cursor: 'pointer', boxShadow: '0 6px 0 #009624', transition: 'all 0.2s', textTransform: 'uppercase', width: '100%' }}>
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

            {/* TELA DE CELEBRACAO FINAL (COMPONENTIZADA) */}
            <CelebrationModal 
                isOpen={mostrarCelebracao} 
                startWithDialogue={celebrationStartWithDialogue}
                onClose={() => setMostrarCelebracao(false)} 
            />

        </div>
    );
}