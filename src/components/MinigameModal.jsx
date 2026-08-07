import React from 'react';
import { renderTextWithTooltips } from '../game/glossary';

export default function MinigameModal({
    minigameAberto, estiloModal, corTema, imagemAvatar, jogadorAtivo, faseMinigame,
    tipoMinigameAtual, probabilidadeBot, cartasSorteadas, cartaAtivaIndex, clicarCartaJogador,
    perguntaAtual, tempoRestante, textoResultado, opcoesEmbaralhadas, responderQuiz,
    estadoResposta, clicarContinuarJogador,
    tentativasMemoria, cartasMemoria, indicesVirados, paresEncontrados, cartasReveladas, handleClickCartaMemoria,
    anguloPonteiro,
    perguntasVF, indicePerguntaVF, respostasJogadorVF, responderVF, metaVF, totalVF,
    getNomeJogadorOuBot, contagemVF,
    categoriaAtual, dificuldadeAtual
}) {
    if (!minigameAberto) return null;

    let tituloIntro = ""; let descIntro = ""; let iconesFlutuantes = [];
    if (tipoMinigameAtual === 'quiz') {
        tituloIntro = "QUIZ CIBERNÉTICO"; descIntro = "Teste seus conhecimentos em múltipla escolha."; iconesFlutuantes = ['📝', '🛡️', '🧠', '❓'];
    } else if (tipoMinigameAtual === 'memoria') {
        tituloIntro = "JOGO DE ASSOCIAÇÃO"; descIntro = "Ligue a ameaça à sua respectiva solução."; iconesFlutuantes = ['🔗', '🧩', '⚠️', '💡'];
    } else {
        tituloIntro = "VERDADEIRO OU FALSO"; descIntro = "Leia rápido e decida sob pressão!"; iconesFlutuantes = ['✅', '❌', '⏱️', '⚡'];
    }

    const isApresentacao = faseMinigame === 'apresentacao';

    return (
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(10, 15, 50, 0.95)',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',
            animation: 'fadeInMinigame 0.4s ease-out forwards'
        }}>
            <style>{`
        @keyframes fadeInMinigame {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .carta-recompensa-minigame {
            transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1) !important;
        }
        .carta-recompensa-minigame:hover:not(.disabled) {
            transform: translateY(-10px) scale(1.04) !important;
            border-color: #00C853 !important;
            box-shadow: 0 15px 35px rgba(0, 200, 83, 0.6) !important;
        }
        .carta-recompensa-minigame:hover:not(.disabled) .carta-icone-mini {
            transform: scale(1.15) rotate(4deg) !important;
        }
      `}</style>
            {/* TELA DE APRESENTAÇÃO */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: isApresentacao ? 1 : 0,
                pointerEvents: isApresentacao ? 'auto' : 'none',
                transition: 'opacity 0.6s ease-in-out',
                zIndex: isApresentacao ? 2 : 1
            }}>
                <div style={{ position: 'absolute', top: '15%', left: '20%', fontSize: '80px', animation: 'floatIcon 3s infinite alternate', filter: 'blur(2px)' }}>{iconesFlutuantes[0]}</div>
                <div style={{ position: 'absolute', bottom: '20%', right: '15%', fontSize: '90px', animation: 'floatIcon 4s infinite alternate-reverse', filter: 'blur(1px)' }}>{iconesFlutuantes[1]}</div>
                <div style={{ position: 'absolute', top: '25%', right: '10%', fontSize: '70px', animation: 'floatIcon 3.5s infinite alternate' }}>{iconesFlutuantes[2]}</div>
                <div style={{ position: 'absolute', bottom: '25%', left: '15%', fontSize: '85px', animation: 'floatIcon 2.5s infinite alternate-reverse' }}>{iconesFlutuantes[3]}</div>

                <h1 style={{ color: '#FFB300', fontSize: '80px', textShadow: '0 0 40px rgba(255, 179, 0, 0.8)', fontStyle: 'italic', textAlign: 'center', margin: '0 0 20px 0', zIndex: 2, letterSpacing: '2px' }}>{tituloIntro}</h1>
                <p style={{ color: '#fff', fontSize: '32px', textAlign: 'center', zIndex: 2, margin: 0 }}>{descIntro}</p>
                <div style={{ display: 'flex', gap: '20px', marginTop: '30px', zIndex: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
                    <div style={{ backgroundColor: 'rgba(0, 200, 83, 0.12)', border: '2px solid rgba(0, 200, 83, 0.6)', padding: '10px 25px', borderRadius: '30px', backdropFilter: 'blur(5px)' }}>
                        <span style={{ color: '#69F0AE', fontSize: '20px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            📂 {categoriaAtual === 'academico' ? 'Acadêmico' : categoriaAtual === 'internet' ? 'Internet' : 'Trabalho'}
                        </span>
                    </div>
                    <div style={{ backgroundColor: dificuldadeAtual === 'facil' ? 'rgba(0, 200, 83, 0.12)' : dificuldadeAtual === 'medio' ? 'rgba(255, 179, 0, 0.12)' : 'rgba(244, 67, 54, 0.12)', border: `2px solid ${dificuldadeAtual === 'facil' ? 'rgba(0, 200, 83, 0.6)' : dificuldadeAtual === 'medio' ? 'rgba(255, 179, 0, 0.6)' : 'rgba(244, 67, 54, 0.6)'}`, padding: '10px 25px', borderRadius: '30px', backdropFilter: 'blur(5px)' }}>
                        <span style={{ color: dificuldadeAtual === 'facil' ? '#69F0AE' : dificuldadeAtual === 'medio' ? '#FFD54F' : '#FF8A80', fontSize: '20px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            ⚡ {dificuldadeAtual === 'facil' ? 'Fácil' : dificuldadeAtual === 'medio' ? 'Médio' : 'Difícil'}
                        </span>
                    </div>
                </div>
            </div>

            {/* CONTEÚDO PRINCIPAL DO MINIGAME */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '30px',
                maxWidth: '1300px',
                width: '95%',
                opacity: isApresentacao ? 0 : estiloModal.opacity,
                transform: isApresentacao ? 'scale(0.95)' : estiloModal.transform,
                pointerEvents: isApresentacao ? 'none' : 'auto',
                transition: 'opacity 0.6s ease-in-out, transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
                zIndex: isApresentacao ? 1 : 2
            }}>
                {faseMinigame === 'escolha_carta' ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                        <h2 style={{ color: '#00C853', marginBottom: '40px', fontSize: '40px', textShadow: '0 4px 15px rgba(0, 200, 83, 0.6)', textTransform: 'uppercase', fontStyle: 'italic' }}>
                            {jogadorAtivo === 0 ? 'ESCOLHA SUA RECOMPENSA' : `🤖 ${getNomeJogadorOuBot(jogadorAtivo)} esta ESCOLHENDO...`}
                        </h2>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'center' }}>
                            {cartasSorteadas.map((carta, index) => {
                                const estaAtiva = cartaAtivaIndex === index;

                                // Adapta o texto caso o bot ganhe a carta
                                const textoEfeitoExibicao = carta.efeitoTexto;

                                return (
                                    <div
                                        key={index}
                                        onClick={() => clicarCartaJogador(index, carta)}
                                        className={`carta-recompensa-minigame ${(jogadorAtivo === 0 && cartaAtivaIndex === null) ? '' : 'disabled'}`}
                                        style={{
                                            width: '460px',
                                            minHeight: '440px',
                                            background: estaAtiva
                                                ? 'linear-gradient(135deg, rgba(0, 200, 83, 0.15) 0%, rgba(10, 12, 45, 0.95) 100%)'
                                                : 'linear-gradient(135deg, rgba(255, 179, 0, 0.15) 0%, rgba(10, 12, 45, 0.95) 100%)',
                                            border: estaAtiva ? '4px solid #00C853' : '3px solid #FFB300',
                                            borderRadius: '20px',
                                            padding: '30px',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
                                            boxShadow: estaAtiva ? '0 0 40px rgba(0, 200, 83, 0.6)' : '0 12px 25px rgba(0,0,0,0.6)',
                                            transform: estaAtiva ? 'scale(1.05) translateY(-10px)' : 'scale(1)',
                                            cursor: (jogadorAtivo === 0 && cartaAtivaIndex === null) ? 'pointer' : 'default',
                                            opacity: (cartaAtivaIndex !== null && !estaAtiva) ? 0.3 : 1
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px', width: '100%', justifyContent: 'center' }}>
                                            <div className="carta-icone-mini" style={{ fontSize: '55px', filter: 'drop-shadow(0 5px 5px rgba(0,0,0,0.5))', transition: 'transform 0.3s' }}>{carta.icone}</div>
                                            <h3 style={{ color: estaAtiva ? '#00C853' : '#FFB300', margin: 0, fontSize: '28px', fontWeight: '900', textTransform: 'uppercase' }}>{carta.titulo}</h3>
                                        </div>
                                        <p style={{ color: '#b8c4f0', textAlign: 'center', fontSize: '24px', marginBottom: '30px', flexGrow: 1, lineHeight: '1.5' }}>{renderTextWithTooltips(carta.texto)}</p>
                                        <div style={{
                                            backgroundColor: estaAtiva ? 'rgba(0, 200, 83, 0.15)' : 'rgba(244, 67, 54, 0.15)',
                                            border: estaAtiva ? '2px solid #00C853' : '2px solid #F44336',
                                            color: 'white',
                                            padding: '18px',
                                            borderRadius: '20px',
                                            width: '100%',
                                            textAlign: 'center',
                                            fontWeight: 'bold',
                                            fontSize: '22px',
                                            whiteSpace: 'pre-line',
                                            boxShadow: 'none'
                                        }}>{textoEfeitoExibicao}</div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                ) : jogadorAtivo !== 0 ? (
                    <div style={{ display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'center', gap: '80px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                            <img src={imagemAvatar} alt="Bot Avatar" style={{ width: '250px', height: '250px', borderRadius: '50%', objectFit: 'cover', backgroundColor: '#fff', border: `10px solid ${corTema}`, boxShadow: `0 0 50px ${corTema}` }} />
                            <h3 style={{ marginTop: '25px', color: '#fff', fontWeight: 'bold', fontSize: '28px', letterSpacing: '1px', textShadow: '2px 2px 6px rgba(0,0,0,0.8)' }}>{getNomeJogadorOuBot(jogadorAtivo)}</h3>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                            <h2 style={{ color: corTema, marginBottom: '30px', fontSize: '46px', textShadow: '0 4px 15px rgba(0,0,0,0.8)', textAlign: 'center' }}>
                                {faseMinigame === 'roleta_bot' ? '🤖 ENFRENTANDO O DESAFIO...' : textoResultado}
                            </h2>
                            {faseMinigame === 'roleta_bot' ? (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <p style={{ fontSize: '26px', marginBottom: '30px', color: '#ddd', textShadow: '2px 2px 4px #000' }}>
                                        Probabilidade de Acerto: <strong>{probabilidadeBot}%</strong>
                                    </p>
                                    <div style={{ width: '320px', height: '320px', borderRadius: '50%', background: `conic-gradient(#00C853 0deg ${probabilidadeBot * 3.6}deg, #F44336 ${probabilidadeBot * 3.6}deg 360deg)`, position: 'relative', border: '10px solid white', boxShadow: '0 0 50px rgba(0,0,0,0.8)' }}>
                                        <div style={{ position: 'absolute', top: '50%', left: '50%', width: '8px', height: '160px', backgroundColor: 'white', transformOrigin: 'bottom center', transform: `translate(-50%, -100%) rotate(${anguloPonteiro}deg)`, transition: 'transform 3s cubic-bezier(0.25, 1, 0.5, 1)', zIndex: 10 }}>
                                            <div style={{ position: 'absolute', top: '-15px', left: '-11px', width: 0, height: 0, borderLeft: '15px solid transparent', borderRight: '15px solid transparent', borderBottom: '20px solid white' }} />
                                        </div>
                                        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '35px', height: '35px', backgroundColor: 'white', borderRadius: '50%', zIndex: 11, boxShadow: '0 0 10px rgba(0,0,0,0.5)' }} />
                                    </div>
                                    <div style={{ display: 'flex', gap: '60px', marginTop: '40px', justifyContent: 'center' }}>
                                        <span style={{ color: '#00C853', fontSize: '28px', fontWeight: 'bold', textShadow: '0 2px 10px rgba(0,200,83,0.5)' }}>🟩 Acerto</span>
                                        <span style={{ color: '#F44336', fontSize: '28px', fontWeight: 'bold', textShadow: '0 2px 10px rgba(244,67,54,0.5)' }}>🟥 Erro</span>
                                    </div>
                                </div>
                            ) : (
                                <div style={{ marginTop: '50px', textAlign: 'center' }}>
                                    <p style={{ fontSize: '32px', color: '#ccc', textShadow: '2px 2px 5px #000' }}>Avançando na partida...</p>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <>
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                            <img src={imagemAvatar} alt="Avatar" style={{ width: '220px', height: '220px', borderRadius: '50%', objectFit: 'cover', backgroundColor: '#fff', border: `8px solid ${corTema}`, boxShadow: `0 0 30px ${corTema}`, transition: '0.3s' }} />
                            <h3 style={{ marginTop: '20px', color: '#fff', fontWeight: 'bold', fontSize: '22px', letterSpacing: '1px', textShadow: '2px 2px 6px rgba(0,0,0,0.8)' }}>{getNomeJogadorOuBot(0)}</h3>
                        </div>

                        <div style={{ flex: 1, backgroundColor: '#1a1f4d', borderRadius: '15px', border: `5px solid ${corTema}`, minHeight: '450px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 8px 25px rgba(0,0,0,0.6)' }}>
                            <div style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', position: 'relative', justifyContent: 'center' }}>
                                {(faseMinigame === 'ativo' || faseMinigame === 'animando') && (
                                    <div style={{
                                        position: 'absolute', top: '25px', right: '30px',
                                        fontSize: tipoMinigameAtual === 'vf' ? '36px' : '28px',
                                        fontWeight: '900',
                                        color: tempoRestante <= 8 ? '#F44336' : '#FFF',
                                        textShadow: tempoRestante <= 8 ? '0 0 15px rgba(244, 67, 54, 0.8)' : 'none',
                                        animation: tempoRestante <= 8 ? 'pulseRed 0.5s infinite alternate' : 'none',
                                        backgroundColor: 'rgba(0, 0, 0, 0.4)',
                                        padding: '10px 20px',
                                        borderRadius: '12px',
                                        border: `2px solid ${tempoRestante <= 8 ? '#F44336' : 'rgba(255,255,255,0.2)'}`,
                                        zIndex: 100
                                    }}>
                                        ⏱️ 00:{tempoRestante < 10 ? `0${tempoRestante}` : tempoRestante}
                                    </div>
                                )}
                                <h2 style={{ color: corTema, marginBottom: '25px', fontSize: '34px', maxWidth: '85%', lineHeight: '1.2' }}>{textoResultado}</h2>

                                {tipoMinigameAtual === 'quiz' ? (
                                    <>
                                        <p style={{ fontSize: '26px', marginBottom: '30px', lineHeight: '1.5', fontWeight: '500' }}>{perguntaAtual?.pergunta}</p>
                                        {faseMinigame !== 'resultado' ? (
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                                {opcoesEmbaralhadas.map((opcaoObj, index) => (
                                                    <button key={index} onClick={() => responderQuiz(opcaoObj)} disabled={faseMinigame !== 'ativo'} style={{ padding: '15px 25px', fontSize: '23px', borderRadius: '10px', cursor: faseMinigame === 'ativo' ? 'pointer' : 'default', backgroundColor: '#2e377f', color: 'white', border: '2px solid white', textAlign: 'left', opacity: faseMinigame === 'ativo' ? 1 : 0.6, transition: '0.2s', boxShadow: '0 4px 8px rgba(0,0,0,0.3)' }}>{opcaoObj.texto}</button>
                                                ))}
                                            </div>
                                        ) : (
                                            <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '25px', borderRadius: '15px', marginTop: '10px' }}>
                                                {estadoResposta !== 'correto' && <h4 style={{ color: '#FFB300', fontSize: '22px', marginBottom: '10px' }}>A resposta correta era: <span style={{ color: '#FFF' }}>{perguntaAtual.opcoes[perguntaAtual.respostaCorreta]}</span></h4>}
                                                <h4 style={{ color: corTema, fontSize: '24px', marginBottom: '10px' }}>Explicação:</h4>
                                                <p style={{ fontSize: '22px', lineHeight: '1.5', marginBottom: '30px' }}>{perguntaAtual?.explicacao}</p>
                                                <button onClick={clicarContinuarJogador} style={{ padding: '15px 30px', backgroundColor: corTema, color: '#1a1f4d', fontSize: '20px', fontWeight: '900', borderRadius: '10px', border: 'none', cursor: 'pointer', width: '100%', boxShadow: '0 5px 0 rgba(0,0,0,0.3)' }}>{estadoResposta === 'correto' ? 'RESGATAR RECOMPENSA 🎁' : 'CONTINUAR CORRIDA'}</button>
                                            </div>
                                        )}
                                    </>
                                ) : tipoMinigameAtual === 'memoria' ? (
                                    <>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                                            <p style={{ fontSize: '26px', margin: 0, fontWeight: 'bold' }}>Escolha uma ameaça e depois escolha como se proteger contra ela!</p>
                                            <span style={{ fontSize: '26px', fontWeight: 'bold', color: '#F44336' }}>Vidas: {"❤️".repeat(tentativasMemoria)}</span>
                                        </div>
                                        {faseMinigame !== 'resultado' ? (
                                            <div style={{ display: 'flex', gap: '30px', width: '100%', justifyContent: 'center' }}>
                                                {/* Coluna Esquerda: Ameaças */}
                                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                                    <h4 style={{ color: '#F44336', fontSize: '24px', fontWeight: 'bold', textAlign: 'center', margin: '0 0 10px 0', textTransform: 'uppercase', borderBottom: '2px solid #F44336', paddingBottom: '8px' }}>⚠️ Ameaças</h4>
                                                    {cartasMemoria.map((c, i) => ({ ...c, originalIndex: i })).slice(0, cartasMemoria.length / 2).map((c) => {
                                                        const i = c.originalIndex;
                                                        const isSelected = indicesVirados.includes(i);
                                                        const isMatched = paresEncontrados.includes(i);
                                                        const isRevealed = cartasReveladas.includes(i);
                                                        const showContent = isSelected || isMatched || isRevealed;

                                                        let bgColor = '#1a1f4d';
                                                        let borderColor = '#F44336';
                                                        if (isMatched) {
                                                            bgColor = '#00C853';
                                                            borderColor = '#00C853';
                                                        } else if (isSelected) {
                                                            bgColor = '#3d49a1';
                                                            borderColor = '#FFB300';
                                                        }

                                                        return (
                                                            <div key={i} onClick={() => handleClickCartaMemoria(i)} style={{
                                                                backgroundColor: bgColor,
                                                                color: isMatched ? '#1a1f4d' : '#fff',
                                                                border: `3px solid ${borderColor}`,
                                                                minHeight: '110px',
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                alignItems: 'center',
                                                                borderRadius: '12px',
                                                                cursor: (isSelected || isMatched || faseMinigame !== 'ativo') ? 'default' : 'pointer',
                                                                padding: '15px 25px',
                                                                textAlign: 'center',
                                                                transition: 'all 0.3s',
                                                                boxShadow: '0 5px 12px rgba(0,0,0,0.4)'
                                                            }}>
                                                                {showContent ? (
                                                                    <div style={{ fontSize: '24px', fontWeight: 'bold', lineHeight: '1.3' }}>{c.texto}</div>
                                                                ) : (
                                                                    <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#F44336', opacity: 0.5 }}>❓</div>
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>

                                                {/* Coluna Direita: Prevenções */}
                                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                                    <h4 style={{ color: '#00C853', fontSize: '24px', fontWeight: 'bold', textAlign: 'center', margin: '0 0 10px 0', textTransform: 'uppercase', borderBottom: '2px solid #00C853', paddingBottom: '8px' }}>🛡️ Prevenções</h4>
                                                    {cartasMemoria.map((c, i) => ({ ...c, originalIndex: i })).slice(cartasMemoria.length / 2).map((c) => {
                                                        const i = c.originalIndex;
                                                        const isSelected = indicesVirados.includes(i);
                                                        const isMatched = paresEncontrados.includes(i);
                                                        const isRevealed = cartasReveladas.includes(i);
                                                        const showContent = isSelected || isMatched || isRevealed;

                                                        let bgColor = '#1a1f4d';
                                                        let borderColor = '#00C853';
                                                        if (isMatched) {
                                                            bgColor = '#00C853';
                                                            borderColor = '#00C853';
                                                        } else if (isSelected) {
                                                            bgColor = '#3d49a1';
                                                            borderColor = '#FFB300';
                                                        }

                                                        return (
                                                            <div key={i} onClick={() => handleClickCartaMemoria(i)} style={{
                                                                backgroundColor: bgColor,
                                                                color: isMatched ? '#1a1f4d' : '#fff',
                                                                border: `3px solid ${borderColor}`,
                                                                minHeight: '110px',
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                alignItems: 'center',
                                                                borderRadius: '12px',
                                                                cursor: (isSelected || isMatched || faseMinigame !== 'ativo') ? 'default' : 'pointer',
                                                                padding: '15px 25px',
                                                                textAlign: 'center',
                                                                transition: 'all 0.3s',
                                                                boxShadow: '0 5px 12px rgba(0,0,0,0.4)'
                                                            }}>
                                                                {showContent ? (
                                                                    <div style={{ fontSize: '24px', fontWeight: 'bold', lineHeight: '1.3' }}>{c.texto}</div>
                                                                ) : (
                                                                    <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#00C853', opacity: 0.5 }}>❓</div>
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        ) : (
                                            <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '25px', borderRadius: '15px', marginTop: '10px' }}>
                                                <h4 style={{ color: corTema, fontSize: '26px', marginBottom: '15px' }}>{estadoResposta === 'correto' ? 'Excelente memória e associação!' : 'As suas chances acabaram!'}</h4>
                                                <p style={{ fontSize: '22px', lineHeight: '1.5', marginBottom: '40px' }}>A chave da segurança é ligar a ameaça cibernética à atitude preventiva correta.</p>
                                                <button onClick={clicarContinuarJogador} style={{ padding: '15px 30px', backgroundColor: corTema, color: '#1a1f4d', fontSize: '20px', fontWeight: '900', borderRadius: '10px', border: 'none', cursor: 'pointer', width: '100%', boxShadow: '0 5px 0 rgba(0,0,0,0.3)' }}>{estadoResposta === 'correto' ? 'RESGATAR RECOMPENSA 🎁' : 'CONTINUAR CORRIDA'}</button>
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        {contagemVF > 0 ? (
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
                                                <style>{`
                                      @keyframes pulseCountdown {
                                          0% { transform: scale(0.6); opacity: 0.3; }
                                          50% { transform: scale(1.15); opacity: 1; text-shadow: 0 0 50px #FFB300; }
                                          100% { transform: scale(1); opacity: 0.9; }
                                      }
                                  `}</style>
                                                <h3 style={{ color: '#FFB300', fontSize: '36px', textTransform: 'uppercase', letterSpacing: '6px', margin: '0 0 20px 0', textAlign: 'center', fontWeight: 'bold' }}>PREPARE-SE!</h3>
                                                <div style={{
                                                    fontSize: '160px', fontWeight: '900', color: '#fff',
                                                    animation: 'pulseCountdown 1s infinite ease-in-out'
                                                }}>
                                                    {contagemVF}
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                                                    <p style={{ fontSize: '24px', margin: 0, color: '#aaa', fontWeight: 'bold' }}>Responda rápido! (Acerte no mínimo {metaVF} de {totalVF})</p>
                                                    <span style={{ fontSize: '32px', fontWeight: '900', color: '#FFB300', border: '2px solid #FFB300', padding: '8px 20px', borderRadius: '12px', backgroundColor: 'rgba(255, 179, 0, 0.15)' }}>{faseMinigame !== 'resultado' ? `PERGUNTA ${indicePerguntaVF + 1}/${totalVF}` : ''}</span>
                                                </div>

                                                {faseMinigame !== 'resultado' ? (
                                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0' }}>
                                                        <p style={{ fontSize: '32px', marginBottom: '40px', lineHeight: '1.5', textAlign: 'center', fontWeight: 'bold', color: '#fff' }}>"{perguntasVF?.[indicePerguntaVF]?.afirmacao}"</p>
                                                        <div style={{ display: 'flex', gap: '30px', width: '100%' }}>
                                                            <button onClick={() => responderVF(true)} disabled={faseMinigame !== 'ativo'} style={{ flex: 1, padding: '25px', backgroundColor: '#00C853', color: 'white', border: 'none', borderRadius: '12px', fontSize: '28px', fontWeight: 'bold', cursor: faseMinigame === 'ativo' ? 'pointer' : 'default', boxShadow: '0 6px 0 #009624', transition: 'transform 0.1s' }}>VERDADEIRO</button>
                                                            <button onClick={() => responderVF(false)} disabled={faseMinigame !== 'ativo'} style={{ flex: 1, padding: '25px', backgroundColor: '#F44336', color: 'white', border: 'none', borderRadius: '12px', fontSize: '28px', fontWeight: 'bold', cursor: faseMinigame === 'ativo' ? 'pointer' : 'default', boxShadow: '0 6px 0 #b71c1c', transition: 'transform 0.1s' }}>FALSO</button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '25px', borderRadius: '15px', marginTop: '10px' }}>
                                                        <h4 style={{ color: corTema, fontSize: '26px', marginBottom: '20px', textAlign: 'center' }}>{estadoResposta === 'correto' ? 'Desafio Superado! Você tem um olho afiado.' : 'Você falhou no desafio...'}</h4>
                                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px' }}>
                                                            {perguntasVF?.map((p, i) => {
                                                                const respondeu = respostasJogadorVF[i];
                                                                const acertou = respondeu === p.respostaCorreta;
                                                                const nRespondeu = respondeu === undefined;
                                                                return (
                                                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '15px 20px', backgroundColor: acertou ? 'rgba(0,200,83,0.1)' : 'rgba(244,67,54,0.1)', borderRadius: '10px', borderLeft: `5px solid ${acertou ? '#00C853' : '#F44336'}` }}>
                                                                        <span style={{ fontSize: '26px' }}>{acertou ? '✅' : '❌'}</span>
                                                                        <div style={{ flex: 1 }}>
                                                                            <p style={{ margin: 0, fontSize: '18px', lineHeight: '1.4', fontWeight: 'bold' }}>{p.afirmacao}</p>
                                                                            <p style={{ margin: '8px 0 0 0', fontSize: '15px', color: '#ccc' }}>{nRespondeu ? 'Não respondeu a tempo' : `Sua reposta: ${respondeu ? 'Verdadeiro' : 'Falso'}`} | Correto: <strong>{p.respostaCorreta ? 'Verdadeiro' : 'Falso'}</strong></p>
                                                                        </div>
                                                                    </div>
                                                                )
                                                            })}
                                                        </div>
                                                        <button onClick={clicarContinuarJogador} style={{ padding: '20px 40px', backgroundColor: corTema, color: '#1a1f4d', fontSize: '24px', fontWeight: '900', borderRadius: '10px', border: 'none', cursor: 'pointer', width: '100%', boxShadow: '0 5px 0 rgba(0,0,0,0.3)' }}>{estadoResposta === 'correto' ? 'RESGATAR RECOMPENSA 🎁' : 'CONTINUAR CORRIDA'}</button>
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}