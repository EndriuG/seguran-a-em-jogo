import React from 'react';
import { useNavigate } from 'react-router-dom';
import { playSFX } from '../audio/audioManager';

export default function PainelAcoes({
    isRolling, textoDado, isRodadaGlobal, isPlayerTurn, isSegurancaAtiva, 
    tabuleiroId, rolarDadoMove, setMostrarConfirmacaoSair, dadoSelecionado,
    onOpenRegras, onOpenCodyHelp, codyHelpUses
}) {
    const showD4 = isSegurancaAtiva;
    const showD8 = tabuleiroId >= 3;
    const showCodyHelp = tabuleiroId >= 3;

    // Se estiver rolando ou for a vez do bot/minigame, os botões ficam desativados
    const areButtonsDisabled = isRolling || !isPlayerTurn;

    return (
        <div style={{ flexShrink: 0, height: '100px', backgroundColor: '#1a1f4d', display: 'flex', alignItems: 'center', padding: '0 40px', borderTop: '2px solid #3d49a1', position: 'relative', zIndex: 10 }}>
            
            <style>{`
                @keyframes pulseClickable {
                    0% { transform: scale(1); box-shadow: 0 4px 10px rgba(0,0,0,0.3); }
                    100% { transform: scale(1.04); box-shadow: 0 8px 20px rgba(255,255,255,0.15); }
                }
                .btn-pulsar {
                    animation: pulseClickable 1s infinite alternate ease-in-out;
                }
                .btn-dado-upgrade {
                    padding: 18px 28px;
                    font-size: 18px;
                    font-weight: 900;
                    border: none;
                    border-radius: 12px;
                    cursor: pointer;
                    text-transform: uppercase;
                    transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .btn-dado-upgrade:hover:not(:disabled) {
                    transform: translateY(-4px) scale(1.05);
                    filter: brightness(1.2);
                }
                .btn-dado-upgrade:active:not(:disabled) {
                    transform: translateY(2px);
                }
                .btn-dado-upgrade:disabled {
                    cursor: not-allowed;
                }
            `}</style>

            {/* Mensagem de status no lado esquerdo - removida a pedido do usuário */}
            <div style={{ flex: 1 }}></div>
            
            {/* Botões dos dados sempre visíveis */}
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                {showCodyHelp && (
                    <button 
                        onClick={onOpenCodyHelp} 
                        disabled={areButtonsDisabled || codyHelpUses <= 0} 
                        className={`btn-dado-upgrade ${!areButtonsDisabled && codyHelpUses > 0 ? 'btn-pulsar' : ''}`}
                        style={{ 
                            backgroundColor: '#00A8FF', 
                            color: 'white', 
                            boxShadow: '0 5px 0 #0076B3',
                            opacity: (areButtonsDisabled || codyHelpUses <= 0) ? 0.5 : 1,
                        }}
                    >
                        🐕 Cody ({codyHelpUses})
                    </button>
                )}

                {showD4 && (
                    <button 
                        onClick={() => rolarDadoMove(4)} 
                        disabled={areButtonsDisabled} 
                        className={`btn-dado-upgrade ${!areButtonsDisabled ? 'btn-pulsar' : ''}`}
                        style={{ 
                            backgroundColor: '#00C853', 
                            color: 'white', 
                            boxShadow: '0 5px 0 #009624',
                            opacity: isRolling ? (dadoSelecionado === 4 ? 1 : 0.3) : (areButtonsDisabled ? 0.5 : 1),
                            border: isRolling && dadoSelecionado === 4 ? '3px solid #fff' : 'none'
                        }}
                    >
                        🛡️ Dado Seguro (1-4)
                    </button>
                )}
                
                <button 
                    onClick={() => rolarDadoMove(6)} 
                    disabled={areButtonsDisabled} 
                    className={`btn-dado-upgrade ${!areButtonsDisabled ? 'btn-pulsar' : ''}`}
                    style={{ 
                        backgroundColor: '#FFB300', 
                        color: 'black', 
                        boxShadow: '0 5px 0 #cc8f00',
                        opacity: isRolling ? (dadoSelecionado === 6 ? 1 : 0.3) : (areButtonsDisabled ? 0.5 : 1),
                        border: isRolling && dadoSelecionado === 6 ? '3px solid #fff' : 'none'
                    }}
                >
                    🎲 Dado Comum (1-6)
                </button>

                {showD8 && (
                    <button 
                        onClick={() => rolarDadoMove(8)} 
                        disabled={areButtonsDisabled} 
                        className={`btn-dado-upgrade ${!areButtonsDisabled ? 'btn-pulsar' : ''}`}
                        style={{ 
                            backgroundColor: '#9B59B6', 
                            color: 'white', 
                            boxShadow: '0 5px 0 #7A3E93',
                            opacity: isRolling ? (dadoSelecionado === 8 ? 1 : 0.3) : (areButtonsDisabled ? 0.5 : 1),
                            border: isRolling && dadoSelecionado === 8 ? '3px solid #fff' : 'none'
                        }}
                    >
                        🚀 Dado Maior (1-8)
                    </button>
                )}
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: '15px' }}>
              <button onClick={onOpenRegras} className="btn-hud-small" style={{ backgroundColor: '#ffffff', color: '#000000' }}>Consultar Regras</button>
              <button onClick={() => { playSFX('ui_abrir_modal'); setMostrarConfirmacaoSair(true); }} className="btn-hud-small" style={{ backgroundColor: 'transparent', color: '#F44336', border: '2px solid #F44336' }}>Desistir da Partida</button>
            </div>
        </div>
    );
}