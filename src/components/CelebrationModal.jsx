import React, { useState, useEffect } from 'react';

import imgAvatar1Feliz from '../assets/player_masc_1_feliz.png';
import imgAvatar2Feliz from '../assets/player_fem_1_feliz.png';
import imgAvatar3Feliz from '../assets/player_masc_2_feliz.png';
import imgAvatar4Feliz from '../assets/player_fem_2_feliz.png';

import imgCodyFeliz from '../assets/cody_feliz.png';
import imgCatwareTriste from '../assets/catware_triste.png';

const EMOJIS_CELEBRACAO = [
    { char: '🛡️', top: '15%', left: '8%', factor: 0.5, size: '80px' },
    { char: '🔒', top: '22%', left: '86%', factor: -0.7, size: '70px' },
    { char: '🔑', top: '70%', left: '10%', factor: 0.9, size: '75px' },
    { char: '💻', top: '82%', left: '80%', factor: -0.6, size: '85px' },
    { char: '📶', top: '10%', left: '50%', factor: 0.4, size: '68px' },
    { char: '📧', top: '52%', left: '92%', factor: 0.8, size: '72px' },
    { char: '📱', top: '42%', left: '5%', factor: -0.5, size: '78px' },
    { char: '🛑', top: '85%', left: '35%', factor: 0.6, size: '70px' },
];

export default function CelebrationModal({ isOpen, onClose, startWithDialogue = false }) {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [passoDialogo, setPassoDialogo] = useState(0);
    const [mostrarDialogo, setMostrarDialogo] = useState(startWithDialogue);

    // Reset states whenever modal is opened
    useEffect(() => {
        if (isOpen) {
            setPassoDialogo(0);
            setMostrarDialogo(startWithDialogue);
        }
    }, [isOpen, startWithDialogue]);

    if (!isOpen) return null;

    const handleMouseMove = (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 60;
        const y = (e.clientY / window.innerHeight - 0.5) * 60;
        setMousePos({ x, y });
    };

    // Obter dados salvos do jogador
    const jogadorNome = (localStorage.getItem('savedNomeJogador') || "JOGADOR").toUpperCase();
    const jogadorAvatarIndex = parseInt(localStorage.getItem('savedAvatarJogador') || '0', 10);

    // Mapeamento correto de nomes baseados no avatar e gênero para os bots
    const getAvatarName = (index) => {
        if (jogadorAvatarIndex === index) return jogadorNome;
        if (index === 0) return 'JOÃO';
        if (index === 1) return 'MARIA';
        if (index === 2) return 'CARLOS';
        return 'ANA';
    };

    // Renderização do Diálogo de Vitória de 3 Passos
    if (mostrarDialogo) {
        return (
            <div 
                onClick={() => {
                    if (passoDialogo < 2) {
                        setPassoDialogo(prev => prev + 1);
                    } else {
                        setMostrarDialogo(false);
                    }
                }}
                style={{ 
                    position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', 
                    backgroundColor: 'rgba(10, 15, 50, 0.98)', zIndex: 9000, 
                    display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', 
                    overflow: 'hidden', color: '#fff', fontFamily: 'sans-serif', cursor: 'pointer'
                }}
            >
                <style>{`
                    @keyframes pulseText {
                        0% { opacity: 0.5; }
                        100% { opacity: 1; }
                    }
                    .pulsing-click {
                        animation: pulseText 1s infinite alternate;
                    }
                `}</style>
                
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '60px', marginBottom: '40px', width: '90%', maxWidth: '1200px' }}>
                    {/* CODY (ESQUERDA) */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: passoDialogo === 1 ? 0.6 : 1, transform: passoDialogo === 1 ? 'scale(0.9)' : 'scale(1)', transition: 'all 0.3s ease' }}>
                        <div style={{ width: '280px', height: '280px', borderRadius: '50%', border: '8px solid #00A8FF', backgroundColor: '#1a1f4d', overflow: 'hidden', boxShadow: passoDialogo !== 1 ? '0 0 25px #00A8FF' : 'none' }}>
                            <img src={imgCodyFeliz} alt="Cody" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <span style={{ marginTop: '20px', backgroundColor: '#00A8FF', color: '#fff', padding: '8px 25px', borderRadius: '15px', fontWeight: '900', fontSize: '20px', letterSpacing: '0.5px' }}>CODY</span>
                    </div>

                    {/* CATWARE (DIREITA) */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: passoDialogo === 1 ? 1 : 0.6, transform: passoDialogo === 1 ? 'scale(1)' : 'scale(0.9)', transition: 'all 0.3s ease' }}>
                        <div style={{ width: '280px', height: '280px', borderRadius: '50%', border: '8px solid #F44336', backgroundColor: '#3b0000', overflow: 'hidden', boxShadow: passoDialogo === 1 ? '0 0 25px #F44336' : 'none' }}>
                            <img src={imgCatwareTriste} alt="CatWare" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <span style={{ marginTop: '20px', backgroundColor: '#F44336', color: '#fff', padding: '8px 25px', borderRadius: '15px', fontWeight: '900', fontSize: '20px', letterSpacing: '0.5px' }}>CATWARE</span>
                    </div>
                </div>

                <div style={{ width: '90%', maxWidth: '1000px', backgroundColor: 'rgba(26, 31, 77, 0.95)', border: `4px solid ${passoDialogo === 1 ? '#F44336' : '#00A8FF'}`, borderRadius: '20px', padding: '40px 50px', position: 'relative', boxShadow: '0 20px 50px rgba(0,0,0,0.6)' }}>
                    <h3 style={{ margin: '0 0 15px 0', fontSize: '30px', color: passoDialogo === 1 ? '#F44336' : '#00A8FF', textTransform: 'uppercase', fontStyle: 'italic' }}>
                        {passoDialogo === 1 ? 'CatWare' : 'Cody'}
                    </h3>
                    <p style={{ margin: 0, fontSize: '28px', color: '#fff', lineHeight: '1.6', minHeight: '90px' }}>
                        {passoDialogo === 0 && `"Parabéns, ${jogadorNome}! Você concluiu todos os níveis e provou ser um verdadeiro guardião digital! Agora você está muito bem informado sobre segurança digital!"`}
                        {passoDialogo === 1 && `"Grrr! Que raiva! Mas não pense que venceu para sempre! Eu sempre estarei encontrando novas formas de aplicar golpes na internet!"`}
                        {passoDialogo === 2 && `"Pode tentar, CatWare! Por isso é sempre importante continuarmos aprendendo sobre segurança. E eu sempre estarei aqui para isso!"`}
                    </p>
                    <div className="pulsing-click" style={{ position: 'absolute', bottom: '20px', right: '30px', color: '#aaa', fontSize: '18px' }}>Clique na tela para continuar ▶</div>
                </div>
            </div>
        );
    }

    // Lista de Personagens para a comemoração
    const listaPersonagens = [
        { img: imgAvatar1Feliz, border: '#00C853', name: getAvatarName(0), size: '160px' },
        { img: imgAvatar2Feliz, border: '#00C853', name: getAvatarName(1), size: '160px' },
        { img: imgCodyFeliz, border: '#00A8FF', name: 'CODY', size: '250px', glow: '#00A8FF' },
        { img: imgCatwareTriste, border: '#F44336', name: 'CATWARE', size: '250px', glow: '#F44336' },
        { img: imgAvatar3Feliz, border: '#00C853', name: getAvatarName(2), size: '160px' },
        { img: imgAvatar4Feliz, border: '#00C853', name: getAvatarName(3), size: '160px' }
    ];

    return (
        <div 
            onMouseMove={handleMouseMove}
            style={{ 
                position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', 
                backgroundColor: '#050716', zIndex: 9000, 
                display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', 
                overflow: 'hidden', color: '#fff', fontFamily: 'sans-serif'
            }}
        >
            <style>{`
                @keyframes pulseGlow {
                    0% { transform: scale(1); filter: drop-shadow(0 0 15px rgba(0, 200, 83, 0.4)); }
                    50% { transform: scale(1.03); filter: drop-shadow(0 0 35px rgba(0, 200, 83, 0.8)); }
                    100% { transform: scale(1); filter: drop-shadow(0 0 15px rgba(0, 200, 83, 0.4)); }
                }
                .btn-celebrar {
                    animation: pulseGlow 2.5s infinite;
                    transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
                }
                .btn-celebrar:hover {
                    background-color: #00e676 !important;
                    transform: scale(1.05) translateY(-2px);
                    box-shadow: 0 10px 20px rgba(0,230,118,0.4) !important;
                }
            `}</style>

            {/* Parallax Emojis */}
            {EMOJIS_CELEBRACAO.map((emoji, idx) => (
                <span 
                    key={idx}
                    style={{
                        position: 'absolute',
                        top: emoji.top,
                        left: emoji.left,
                        fontSize: emoji.size,
                        transform: `translate(${mousePos.x * emoji.factor}px, ${mousePos.y * emoji.factor}px)`,
                        transition: 'transform 0.1s ease-out',
                        userSelect: 'none',
                        filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.6))',
                        opacity: 0.5,
                        pointerEvents: 'none'
                    }}
                >
                    {emoji.char}
                </span>
            ))}

            <div style={{ zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px', width: '95%', maxWidth: '1400px', textAlign: 'center' }}>
                
                <h1 style={{ 
                    fontSize: '82px', 
                    fontWeight: '950', 
                    margin: 0, 
                    background: 'linear-gradient(to right, #FFB300, #00C853, #00A8FF)', 
                    WebkitBackgroundClip: 'text', 
                    WebkitTextFillColor: 'transparent', 
                    textShadow: '0 0 40px rgba(255,255,255,0.15)',
                    letterSpacing: '2px',
                    textTransform: 'uppercase'
                }}>
                    🎉 JORNADA COMPLETA! 🎉
                </h1>
                
                <h2 style={{ fontSize: '34px', color: '#ddd', margin: 0, fontWeight: 'bold', letterSpacing: '1px' }}>
                    Você derrotou o CatWare e protegeu a rede!
                </h2>

                {/* Personagens Row (Muito Maiores, Com Nomes Corretos) */}
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '30px', margin: '20px 0', flexWrap: 'wrap' }}>
                    {listaPersonagens.map((p, i) => (
                        <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                            <img 
                                src={p.img} 
                                alt={p.name} 
                                style={{ 
                                    width: p.size, 
                                    height: p.size, 
                                    borderRadius: '50%', 
                                    objectFit: 'cover', 
                                    backgroundColor: '#fff', 
                                    border: `8px solid ${p.border}`,
                                    boxShadow: p.glow ? `0 0 35px ${p.glow}` : '0 10px 25px rgba(0,0,0,0.4)',
                                    transition: 'transform 0.3s'
                                }} 
                                onMouseOver={(e) => {
                                    e.currentTarget.style.transform = 'scale(1.06)';
                                    if (p.glow) e.currentTarget.style.boxShadow = `0 0 45px ${p.glow}`;
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.transform = 'scale(1)';
                                    if (p.glow) e.currentTarget.style.boxShadow = `0 0 35px ${p.glow}`;
                                }}
                            />
                            <span style={{ fontSize: '15px', color: '#fff', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '0.5px', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                                {p.name}
                            </span>
                        </div>
                    ))}
                </div>

                <h2 style={{ fontSize: '58px', fontWeight: '950', color: '#00C853', margin: '10px 0 0 0', textShadow: '0 4px 15px rgba(0,200,83,0.4)', letterSpacing: '1px' }}>
                    MUITO OBRIGADO POR JOGAR!
                </h2>

                <button 
                    onClick={onClose}
                    className="btn-celebrar"
                    style={{ 
                        marginTop: '20px', backgroundColor: '#00C853', color: '#1a1f4d', 
                        fontSize: '28px', fontWeight: '900', border: 'none', borderRadius: '20px', 
                        padding: '22px 70px', cursor: 'pointer', boxShadow: '0 8px 0 #009624', 
                        textTransform: 'uppercase', letterSpacing: '1px'
                    }}
                >
                    Voltar ao Menu Principal 🚀
                </button>
            </div>
        </div>
    );
}
