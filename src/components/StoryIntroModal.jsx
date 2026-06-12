import React, { useState, useEffect, useRef } from 'react';
import imgCody from '../assets/cody.png'; 
import imgCodyFeliz from '../assets/cody_feliz.png';
import imgCodyTriste from '../assets/cody_triste.png';
import imgCatware from '../assets/catware.png';
import imgCatwareFeliz from '../assets/catware_feliz.png';
import imgCatwareTriste from '../assets/catware_triste.png';
 
export default function StoryIntroModal({ isOpen, onComplete, jogadorAvatar, jogadorAvatarObj, nomeJogador, botsAvatares, nomesBots, tabuleiroId }) {
    
    const [fase, setFase] = useState('dialogo'); 
    const [linhaAtual, setLinhaAtual] = useState(0);
    const [botsTransformados, setBotsTransformados] = useState([false, false, false]);

    const hasPlayedBefore = (() => {
        try {
            const history = JSON.parse(localStorage.getItem('historicoPartidas')) || [];
            if (history.length > 0) return true;
        } catch (e) {}
        return localStorage.getItem('hasPlayedBefore') === 'true';
    })();

    useEffect(() => {
        if (isOpen) {
            setFase('dialogo');
            setLinhaAtual(0);
            setBotsTransformados([false, false, false]);
        }
    }, [isOpen, tabuleiroId]);
 
    const getRoteiro = () => {
        if (tabuleiroId === 1) {
            return [
                { speaker: 'catware', texto: "Ora, ora... Um jogador novo querendo aprender sobre segurança com esse cachorro sabichão?", reacoes: { jogador: 'neutro', cody: 'triste', catware: 'feliz' } },
                { speaker: 'catware', texto: "Não vá achando que as coisas por aqui são tão fáceis. Vou ir te testando aos poucos...", reacoes: { jogador: 'triste', cody: 'neutro', catware: 'neutro' } },
                { speaker: 'catware', texto: "Por agora, coloquei 3 dos meus bots para competirem com você no tabuleiro.", reacoes: { jogador: 'neutro', cody: 'triste', catware: 'feliz' } },
                { speaker: 'cody', texto: "Ele sempre tenta trapacear. Mas por que usar bots, CatWare?", reacoes: { jogador: 'neutro', cody: 'neutro', catware: 'triste' } },
                { speaker: 'catware', texto: "Simples! Quero que o jogador pense que são pessoas reais. Afinal, eu tenho que ganhar a confiança de vocês para roubar os dados depois, hahaha!", reacoes: { jogador: 'triste', cody: 'triste', catware: 'feliz' } },
                { speaker: 'catware', texto: "Enfim, boa corrida. E tente não ficar para trás!", reacoes: { jogador: 'neutro', cody: 'neutro', catware: 'feliz' } }
            ];
        } else if (tabuleiroId === 2) {
            return [
                { speaker: 'catware', texto: "Bem-vindo ao Nível 2! As coisas estão ficando sérias. Agora você tem que cuidar da sua barra de segurança digital!", reacoes: { jogador: 'triste', cody: 'neutro', catware: 'feliz' } },
                { speaker: 'cody', texto: "Exatamente! Se a sua segurança digital chegar a 0/10, ocorrerá um vazamento de dados e você voltará muitas casas!", reacoes: { jogador: 'triste', cody: 'triste', catware: 'neutro' } },
                { speaker: 'cody', texto: "Para evitar isso, use o Dado Seguro (D4) 🛡️. Ele aumenta sua segurança digital ao ser jogado!", reacoes: { jogador: 'feliz', cody: 'feliz', catware: 'triste' } },
                { speaker: 'cody', texto: "E lembre-se: se tiver qualquer dúvida sobre como jogar, clique no botão 'Consultar Regras' no painel!", reacoes: { jogador: 'feliz', cody: 'feliz', catware: 'neutro' } }
            ];
        } else if (tabuleiroId === 3) {
            return [
                { speaker: 'catware', texto: "Nível 3! O bicho vai pegar. Quero ver você escapar das minhas armadilhas corporativas agora!", reacoes: { jogador: 'triste', cody: 'triste', catware: 'feliz' } },
                { speaker: 'cody', texto: "Não se preocupe, jogador! Agora você pode usar o Botão Cody 🐾 para pedir minha ajuda com escudo ou impulso!", reacoes: { jogador: 'feliz', cody: 'feliz', catware: 'triste' } },
                { speaker: 'cody', texto: "Mas cuidado com o Dado de Risco (D8) 🚀: ele te faz avançar mais rápido, mas drena 1 de segurança digital a cada uso!", reacoes: { jogador: 'neutro', cody: 'triste', catware: 'feliz' } },
                { speaker: 'cody', texto: "Pense bem nas suas decisões e consulte as Regras se precisar. Boa sorte!", reacoes: { jogador: 'feliz', cody: 'feliz', catware: 'neutro' } }
            ];
        } else {
            return [
                { speaker: 'catware', texto: "HA! O Nível Final! CatWare está estressado e vai colocar à prova todos os seus conhecimentos ciber-seguros!", reacoes: { jogador: 'triste', cody: 'triste', catware: 'feliz' } },
                { speaker: 'catware', texto: "Bots inteligentes, punições muito mais severas e minigames bem mais difíceis! Preparado para perder seus dados?", reacoes: { jogador: 'triste', cody: 'triste', catware: 'feliz' } },
                { speaker: 'cody', texto: "Não desista! Desta vez, eu preparei uma ajuda extra. O Cody Help poderá ser usado 2 vezes neste nível!", reacoes: { jogador: 'feliz', cody: 'feliz', catware: 'triste' } },
                { speaker: 'cody', texto: "É hora de provar que você é um mestre da segurança digital. Vamos nessa!", reacoes: { jogador: 'feliz', cody: 'feliz', catware: 'neutro' } }
            ];
        }
    };

    const roteiro = getRoteiro();
 
    useEffect(() => {
        if (isOpen && fase === 'animacao_bots') {
            const timer1 = setTimeout(() => setBotsTransformados([true, false, false]), 1000);
            const timer2 = setTimeout(() => setBotsTransformados([true, true, false]), 2000);
            const timer3 = setTimeout(() => setBotsTransformados([true, true, true]), 3000);
            const timerFim = setTimeout(() => onComplete(), 5000); 
            return () => { clearTimeout(timer1); clearTimeout(timer2); clearTimeout(timer3); clearTimeout(timerFim); };
        }
    }, [fase, isOpen, onComplete]);
 
    const [textoExibido, setTextoExibido] = useState("");
    const indexRef = useRef(0);
    const intervalRef = useRef(null);

    const avancarDialogo = () => {
        if (linhaAtual < roteiro.length - 1) {
            setLinhaAtual(prev => prev + 1);
        } else {
            setFase('animacao_bots');
        }
    };

    const linha = roteiro[linhaAtual];
    const isCatwareFala = linha.speaker === 'catware';

    useEffect(() => {
        if (!isOpen || fase !== 'dialogo') return;
        setTextoExibido("");
        indexRef.current = 0;
        if (intervalRef.current) clearInterval(intervalRef.current);
        
        intervalRef.current = setInterval(() => {
            setTextoExibido(prev => {
                const nextChar = linha.texto.charAt(indexRef.current);
                indexRef.current += 1;
                if (indexRef.current >= linha.texto.length) {
                    clearInterval(intervalRef.current);
                }
                return prev + nextChar;
            });
        }, 20); // 20ms per character
        
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [linha.texto, isOpen, fase]);

    const handleContainerClick = () => {
        if (textoExibido.length < linha.texto.length) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setTextoExibido(linha.texto);
        } else {
            avancarDialogo();
        }
    };

    const getJogadorImg = () => {
        const reacao = roteiro[linhaAtual]?.reacoes?.jogador || 'neutro';
        if (!jogadorAvatarObj) return jogadorAvatar;
        if (reacao === 'feliz') return jogadorAvatarObj.f;
        if (reacao === 'triste') return jogadorAvatarObj.t;
        return jogadorAvatarObj.n;
    };

    const getCodyImg = () => {
        const reacao = roteiro[linhaAtual]?.reacoes?.cody || 'neutro';
        if (reacao === 'feliz') return imgCodyFeliz;
        if (reacao === 'triste') return imgCodyTriste;
        return imgCody;
    };

    const getCatwareImg = () => {
        const reacao = roteiro[linhaAtual]?.reacoes?.catware || 'neutro';
        if (reacao === 'feliz') return imgCatwareFeliz;
        if (reacao === 'triste') return imgCatwareTriste;
        return imgCatware;
    };

    if (!isOpen) return null;
 
    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(10, 15, 50, 0.85)', zIndex: 6000, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
            <style>{`
                @keyframes pulseText { 0% { opacity: 1; transform: scale(1); } 100% { opacity: 0.5; transform: scale(1.05); } }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes floatSpeaker { 
                    0% { transform: translateY(0px); } 
                    50% { transform: translateY(-12px); } 
                    100% { transform: translateY(0px); } 
                }
            `}</style>
 
            {fase === 'dialogo' ? (
                <div onClick={handleContainerClick} style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', padding: '40px' }}>
                    {hasPlayedBefore && (
                        <button onClick={(e) => { e.stopPropagation(); onComplete(); }} style={{ position: 'absolute', top: '25px', right: '35px', backgroundColor: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.3)', color: 'rgba(255,255,255,0.7)', padding: '10px 20px', borderRadius: '10px', cursor: 'pointer', zIndex: 10, fontSize: '16px', transition: 'all 0.2s' }} onMouseOver={(e) => { e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'; e.target.style.color = '#fff'; }} onMouseOut={(e) => { e.target.style.backgroundColor = 'rgba(0,0,0,0.5)'; e.target.style.color = 'rgba(255,255,255,0.7)'; }}>Pular Introdução ⏭️</button>
                    )}
                    
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '60px', marginBottom: '40px', width: '100%', maxWidth: '1200px' }}>
                        
                        {/* JOGADOR (ESQUERDA) */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: isCatwareFala || linha.speaker === 'cody' ? 0.6 : 1, transform: isCatwareFala || linha.speaker === 'cody' ? 'scale(0.9)' : 'scale(1)', transition: 'all 0.3s ease', animation: 'floatSpeaker 4s ease-in-out infinite' }}>
                            <img src={getJogadorImg()} alt="Jogador" style={{ width: '280px', height: '280px', borderRadius: '50%', objectFit: 'cover', border: '8px solid #00C853', backgroundColor: '#fff', boxShadow: !(isCatwareFala || linha.speaker === 'cody') ? '0 0 25px #00C853' : 'none' }} />
                            <span style={{ marginTop: '20px', backgroundColor: '#00C853', color: '#1a1f4d', padding: '8px 25px', borderRadius: '15px', fontWeight: '900', fontSize: '20px', textTransform: 'uppercase' }}>{nomeJogador}</span>
                        </div>
 
                        {/* CODY (CENTRO) */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: linha.speaker === 'cody' ? 1 : 0.6, transform: linha.speaker === 'cody' ? 'scale(1)' : 'scale(0.9)', transition: 'all 0.3s ease', animation: 'floatSpeaker 4s ease-in-out infinite' }}>
                            <div style={{ width: '280px', height: '280px', borderRadius: '50%', border: '8px solid #00A8FF', backgroundColor: '#1a1f4d', overflow: 'hidden', boxShadow: linha.speaker === 'cody' ? '0 0 25px #00A8FF' : 'none' }}>
                                <img src={getCodyImg()} alt="Cody" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => e.target.style.display = 'none'} />
                            </div>
                            <span style={{ marginTop: '20px', backgroundColor: '#00A8FF', color: '#fff', padding: '8px 25px', borderRadius: '15px', fontWeight: '900', fontSize: '20px' }}>CODY</span>
                        </div>
 
                        {/* CATWARE (DIREITA) */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: isCatwareFala ? 1 : 0.6, transform: isCatwareFala ? 'scale(1)' : 'scale(0.9)', transition: 'all 0.3s ease', animation: 'floatSpeaker 4s ease-in-out infinite' }}>
                            <div style={{ width: '280px', height: '280px', borderRadius: '50%', border: '8px solid #F44336', backgroundColor: '#3b0000', overflow: 'hidden', boxShadow: isCatwareFala ? '0 0 25px #F44336' : 'none' }}>
                                <img src={getCatwareImg()} alt="CatWare" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => e.target.style.display = 'none'} />
                            </div>
                            <span style={{ marginTop: '20px', backgroundColor: '#F44336', color: '#fff', padding: '8px 25px', borderRadius: '15px', fontWeight: '900', fontSize: '20px' }}>CATWARE</span>
                        </div>
                    </div>
 
                    <div style={{ width: '100%', maxWidth: '1000px', backgroundColor: 'rgba(26, 31, 77, 0.95)', border: `4px solid ${isCatwareFala ? '#F44336' : '#00A8FF'}`, borderRadius: '20px', padding: '40px 50px', position: 'relative', boxShadow: '0 20px 50px rgba(0,0,0,0.6)' }}>
                        <h3 style={{ margin: '0 0 15px 0', fontSize: '30px', color: isCatwareFala ? '#F44336' : '#00A8FF', textTransform: 'uppercase', fontStyle: 'italic' }}>
                            {isCatwareFala ? 'CatWare' : 'Cody'}
                        </h3>
                        <p style={{ margin: 0, fontSize: '28px', color: '#fff', lineHeight: '1.6', minHeight: '90px' }}>"{textoExibido}"</p>
                        <div style={{ position: 'absolute', bottom: '20px', right: '30px', color: '#aaa', fontSize: '18px', animation: 'pulseText 1s infinite alternate' }}>Clique na tela para continuar ▶</div>
                    </div>
                </div>

            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'fadeIn 0.5s' }}>
                    <h2 style={{ color: '#F44336', fontSize: '46px', marginBottom: '80px', textTransform: 'uppercase', fontStyle: 'italic', textShadow: '0 0 20px rgba(244,67,54,0.5)' }}>
                        Infiltrando Bots no Sistema...
                    </h2>
                    <div style={{ display: 'flex', gap: '80px' }}>
                        {[0, 1, 2].map((botIndex) => {
                            const isRevealed = botsTransformados[botIndex];
                            return (
                                <div key={botIndex} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'all 0.5s' }}>
                                    <div style={{ width: '220px', height: '220px', borderRadius: '50%', backgroundColor: isRevealed ? '#fff' : '#1a1f4d', border: `8px solid ${isRevealed ? '#FFB300' : '#555'}`, display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', boxShadow: isRevealed ? '0 0 40px #FFB300' : '0 10px 20px rgba(0,0,0,0.5)', transition: 'all 0.5s', transform: isRevealed ? 'scale(1.1)' : 'scale(1)' }}>
                                        {isRevealed ? (
                                            <img src={botsAvatares[botIndex]} alt="Bot Disfarçado" style={{ width: '100%', height: '100%', objectFit: 'cover', animation: 'fadeIn 0.5s' }} />
                                        ) : (
                                            <span style={{ fontSize: '80px' }}>🤖</span>
                                        )}
                                    </div>
                                    <div style={{ marginTop: '25px', backgroundColor: isRevealed ? '#FFB300' : '#555', color: isRevealed ? '#1a1f4d' : '#aaa', padding: '10px 30px', borderRadius: '15px', fontWeight: '900', fontSize: '24px', letterSpacing: '2px', transition: 'all 0.5s' }}>
                                        {isRevealed ? nomesBots[botIndex] : `BOT ${botIndex + 1}`}
                                    </div>
                                    {isRevealed && (
                                        <span style={{ color: '#F44336', fontSize: '18px', marginTop: '15px', fontWeight: 'bold', fontStyle: 'italic', animation: 'fadeIn 0.5s' }}>Disfarce Ativado</span>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}