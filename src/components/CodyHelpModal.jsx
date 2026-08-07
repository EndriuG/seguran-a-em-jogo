import React, { useState } from 'react';
import imgCody from '../assets/cody.png';
import { playSFX } from '../audio/audioManager';

export default function CodyHelpModal({ isOpen, onClose, onSelect, usosRestantes, usedCards = [] }) {
    const [cartaSelecionada, setCartaSelecionada] = useState(null); // 'escudo' | 'impulso' | null

    if (!isOpen) return null;

    // SFX ao abrir não precisa aqui pois é chamado de Game.jsx — mas podemos tocar no card click

    const handleCardClick = (tipo) => {
        if (cartaSelecionada !== null || usedCards.includes(tipo)) return; // Bloqueia cliques múltiplos ou se já foi usada
        playSFX('escolha_carta');
        setCartaSelecionada(tipo);
        
        // Espera 2 segundos de animação antes de enviar a escolha para o fluxo principal
        setTimeout(() => {
            onSelect(tipo);
            setCartaSelecionada(null); // Limpa para a próxima abertura
        }, 2000);
    };

    const isEscudoUsed = usedCards.includes('escudo');
    const isImpulsoUsed = usedCards.includes('impulso');

    return (
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(6, 6, 12, 0.7)', /* Fundo mais claro/translúcido (como nos dados e minigames) */
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
            zIndex: 8500,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            animation: 'fadeIn 0.3s ease-out'
        }}>
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes floatCody {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-12px); }
                    100% { transform: translateY(0px); }
                }
                .cody-help-card {
                    background: transparent; /* Contêiner preto completamente transparente */
                    border: none; /* Sem bordas azuis */
                    box-shadow: none; /* Sem sombras externas azuis */
                    width: 95vw;
                    max-width: 1200px;
                    min-height: 550px;
                    padding: 30px;
                    display: flex;
                    flex-direction: row; /* Alinhamento Lado a Lado */
                    align-items: center;
                    gap: 50px;
                    position: relative;
                    animation: scaleUp 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                @keyframes scaleUp {
                    from { transform: scale(0.92); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                
                /* COLUNA DA ESQUERDA: CARTAS (SEMELHANTE A RECOMPENSA DE MINIGAME) */
                .cody-col-esquerda {
                    flex: 1.8;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 35px;
                }
                .cody-titulo-esquerda {
                    color: #00C853;
                    font-size: 38px;
                    font-weight: 900;
                    text-transform: uppercase;
                    font-style: italic;
                    margin: 0;
                    text-shadow: 0 0 15px rgba(0, 200, 83, 0.4);
                    letter-spacing: 1.5px;
                }
                .cartas-recompensa-cody {
                    display: flex;
                    gap: 30px;
                    width: 100%;
                    justify-content: center;
                }
                .carta-opcao-cody {
                    width: 300px; /* Aumentado para 300px */
                    min-height: 350px; /* Aumentado para 350px */
                    border-radius: 20px;
                    cursor: pointer;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: space-between;
                    padding: 30px 20px;
                    transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
                    text-align: center;
                    box-shadow: 0 12px 25px rgba(0,0,0,0.6);
                    position: relative;
                }
                /* Estilos normais da Carta de Escudo */
                .carta-escudo-cody {
                    background: linear-gradient(135deg, rgba(0, 168, 255, 0.15) 0%, rgba(10, 12, 45, 0.95) 100%);
                    border: 3px solid #00A8FF;
                }
                .carta-escudo-cody:hover:not(.disabled):not(.used) {
                    transform: translateY(-10px) scale(1.04);
                    border-color: #33beff;
                    box-shadow: 0 15px 35px rgba(0, 168, 255, 0.6);
                }
                /* Estilos normais da Carta de Impulso */
                .carta-impulso-cody {
                    background: linear-gradient(135deg, rgba(0, 200, 83, 0.15) 0%, rgba(10, 12, 45, 0.95) 100%);
                    border: 3px solid #00C853;
                }
                .carta-impulso-cody:hover:not(.disabled):not(.used) {
                    transform: translateY(-10px) scale(1.04);
                    border-color: #33ff7a;
                    box-shadow: 0 15px 35px rgba(0, 200, 83, 0.6);
                }
                /* Cartas já utilizadas (Tratamento Tabuleiro 4) */
                .carta-opcao-cody.used {
                    opacity: 0.25 !important;
                    filter: grayscale(0.9) blur(0.5px);
                    border-color: rgba(255, 255, 255, 0.2) !important;
                    cursor: not-allowed !important;
                    transform: none !important;
                    box-shadow: none !important;
                }
                .used-badge {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%) rotate(-12deg);
                    background-color: #F44336;
                    color: #fff;
                    font-size: 14px;
                    font-weight: 900;
                    padding: 8px 16px;
                    border-radius: 8px;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.5);
                    border: 2px solid #fff;
                    letter-spacing: 0.5px;
                    white-space: nowrap;
                    z-index: 10;
                }
                /* Efeitos visuais na carta selecionada */
                .carta-opcao-cody.active-card {
                    transform: scale(1.08) translateY(-15px) !important;
                    border-color: #00C853 !important;
                    box-shadow: 0 0 50px #00C853 !important;
                    pointer-events: none;
                }
                .carta-opcao-cody.fade-card {
                    opacity: 0.25 !important;
                    transform: scale(0.92) !important;
                    pointer-events: none;
                }
                .carta-icone-cody {
                    font-size: 70px; /* Aumentado para 70px */
                    margin-top: 5px;
                    filter: drop-shadow(0 4px 6px rgba(0,0,0,0.4));
                    transition: transform 0.3s;
                }
                .carta-opcao-cody:hover:not(.disabled):not(.used) .carta-icone-cody {
                    transform: scale(1.15) rotate(4deg);
                }
                .carta-titulo-cody {
                    font-size: 24px; /* Aumentado de 20px para 24px */
                    font-weight: 900;
                    text-transform: uppercase;
                    margin: 10px 0;
                }
                .carta-escudo-cody .carta-titulo-cody { color: #00A8FF; }
                .carta-impulso-cody .carta-titulo-cody { color: #00C853; }
                
                .carta-efeito-cody {
                    font-size: 26px; /* Aumentado para 26px */
                    font-weight: 900;
                    color: #fff;
                    margin-bottom: 10px;
                }
                .carta-desc-cody {
                    font-size: 15px; /* Aumentado para 15px */
                    color: #b8c4f0;
                    line-height: 1.4;
                    margin: 0;
                }
                
                /* COLUNA DA DIREITA: CODY SEM RETÂNGULO AZUL */
                .cody-col-direita {
                    flex: 1.2;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 25px;
                    padding-left: 20px;
                }
                .cody-avatar-float {
                    width: 280px; /* Aumentado para 280px */
                    height: 280px;
                    overflow: hidden;
                    display: flex;
                    justifyContent: center;
                    align-items: center;
                    animation: floatCody 3s infinite ease-in-out;
                    filter: drop-shadow(0 15px 30px rgba(0, 168, 255, 0.4));
                }
                .cody-avatar-float img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: 50%; /* Mantém o corte redondo do Cody */
                }
                .cody-speech-balloon {
                    background-color: rgba(255, 255, 255, 0.05);
                    border: 2px solid rgba(255, 255, 255, 0.2);
                    border-radius: 18px;
                    padding: 22px;
                    position: relative;
                    color: #e0e6ff;
                    line-height: 1.5;
                    font-size: 18px; /* Aumentado para 18px */
                    text-align: center;
                    box-shadow: 0 10px 20px rgba(0,0,0,0.4);
                }
                .cody-speech-balloon::before {
                    content: '';
                    position: absolute;
                    top: -12px;
                    left: 50%;
                    transform: translateX(-50%);
                    border-width: 0 12px 12px;
                    border-style: solid;
                    border-color: rgba(255, 255, 255, 0.2) transparent;
                    display: block;
                    width: 0;
                }
                .cody-speech-balloon::after {
                    content: '';
                    position: absolute;
                    top: -10px;
                    left: 50%;
                    transform: translateX(-50%);
                    border-width: 0 11px 11px;
                    border-style: solid;
                    border-color: #0b0c16 transparent;
                    display: block;
                    width: 0;
                }
                
                .btn-cancel-cody {
                    background: transparent;
                    border: 2px solid rgba(255, 255, 255, 0.2);
                    color: #ccc;
                    padding: 12px 35px;
                    font-size: 15px;
                    font-weight: 800;
                    border-radius: 10px;
                    cursor: pointer;
                    transition: all 0.2s;
                    text-transform: uppercase;
                    margin-top: 15px;
                }
                .btn-cancel-cody:hover {
                    border-color: #fff;
                    color: #fff;
                    background-color: rgba(255, 255, 255, 0.05);
                }
                .usos-badge {
                    position: absolute;
                    top: 25px;
                    left: 40px;
                    background-color: rgba(255, 255, 255, 0.05);
                    border: 1.5px solid rgba(255, 255, 255, 0.2);
                    color: #ccc;
                    padding: 8px 18px;
                    border-radius: 20px;
                    font-weight: 900;
                    font-size: 13px;
                    letter-spacing: 0.5px;
                }
            `}</style>

            <div className="cody-help-card">

                {/* COLUNA ESQUERDA: CARTAS (SEMELHANTE A RECOMPENSA DE MINIGAME) */}
                <div className="cody-col-esquerda">
                    <h3 className="cody-titulo-esquerda">
                        {cartaSelecionada !== null ? "AJUDA SELECIONADA!" : "ESCOLHA SUA AJUDA"}
                    </h3>

                    <div className="cartas-recompensa-cody">
                        {/* CARTA DE ESCUDO */}
                        <div 
                            className={`carta-opcao-cody carta-escudo-cody ${
                                isEscudoUsed ? 'used' :
                                cartaSelecionada === 'escudo' ? 'active-card' : 
                                cartaSelecionada !== null ? 'fade-card' : ''
                            }`}
                            onClick={() => !isEscudoUsed && handleCardClick('escudo')}
                        >
                            {isEscudoUsed && <div className="used-badge">CARTA UTILIZADA</div>}
                            <div>
                                <span className="carta-icone-cody">🛡️</span>
                                <h4 className="carta-titulo-cody">Carta de Escudo</h4>
                            </div>
                            <div>
                                <div className="carta-efeito-cody">+5 Segurança</div>
                                <p className="carta-desc-cody">
                                    Aumenta sua Segurança Digital em +5 pontos para te proteger contra golpes silenciosos.
                                </p>
                            </div>
                        </div>

                        {/* CARTA DE IMPULSO */}
                        <div 
                            className={`carta-opcao-cody carta-impulso-cody ${
                                isImpulsoUsed ? 'used' :
                                cartaSelecionada === 'impulso' ? 'active-card' : 
                                cartaSelecionada !== null ? 'fade-card' : ''
                            }`}
                            onClick={() => !isImpulsoUsed && handleCardClick('impulso')}
                        >
                            {isImpulsoUsed && <div className="used-badge">CARTA UTILIZADA</div>}
                            <div>
                                <span className="carta-icone-cody">🚀</span>
                                <h4 className="carta-titulo-cody">Carta de Impulso</h4>
                            </div>
                            <div>
                                <div className="carta-efeito-cody">Avançar +5</div>
                                <p className="carta-desc-cody">
                                    Faz seu peão avançar 5 casas no tabuleiro e você ainda mantém sua jogada normal!
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Botão de Cancelar: Ocultado quando uma carta está em animação de seleção */}
                    {cartaSelecionada === null && (
                        <button className="btn-cancel-cody" onClick={onClose}>Voltar ao Jogo</button>
                    )}
                </div>

                {/* COLUNA DIREITA: CODY SEM RETÂNGULO AZUL */}
                <div className="cody-col-direita">
                    <div className="cody-avatar-float">
                        <img src={imgCody} alt="Cody" />
                    </div>
                    <div className="cody-speech-balloon">
                        <strong>Cody diz:</strong><br />
                        "Au, au! Precisa de uma ajudinha cibernética para reforçar sua defesa ou avançar no tabuleiro? Escolha uma das cartas de ajuda!"
                    </div>
                </div>
            </div>
        </div>
    );
}
