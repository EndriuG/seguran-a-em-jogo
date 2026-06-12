import React from 'react';
import imgLogo from '../assets/logo.png';

export default function HUDLateral({ 
    rodadaAtual, isRodadaGlobal, rodadasParaGlobal, placarHUD, 
    isSegurancaAtiva, seguranca, handleSairLogo,
    loopSize = 4, rodadaFase = 1, tabuleiroNome
}) {
    return (
        <div style={{ width: '320px', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
                <img 
                  src={imgLogo} alt="Segurança em Jogo" onClick={handleSairLogo}
                  style={{ width: '100%', objectFit: 'contain', cursor: 'pointer', transition: 'transform 0.2s' }} 
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
            </div>
            
            <div style={{ backgroundColor: '#1a1f4d', borderRadius: '10px', padding: '15px', marginBottom: '30px', border: '2px solid #3d49a1', textAlign: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ color: '#FFB300', margin: 0, fontSize: '14px', textTransform: 'uppercase', fontStyle: 'italic' }}>{tabuleiroNome}</h3>
                <h2 style={{ color: '#fff', margin: 0, fontSize: '24px', fontStyle: 'italic' }}>RODADA {rodadaAtual}</h2>
                
                {/* Loop Progress Indicators */}
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', alignItems: 'center', margin: '5px 0' }}>
                    {Array.from({ length: loopSize }).map((_, index) => {
                        const numRodada = index + 1;
                        const isActive = numRodada <= rodadaFase;
                        const isMinigame = numRodada === loopSize;
                        
                        let displayIcon = "⚪";
                        let style = { fontSize: '20px', transition: 'all 0.3s' };
                        
                        if (isMinigame) {
                            displayIcon = "👑";
                            if (isActive) {
                                style = { ...style, fontSize: '26px', filter: 'drop-shadow(0 0 10px #FFD700)', animation: 'floatIcon 2s infinite' };
                            } else {
                                style = { ...style, opacity: 0.3, filter: 'grayscale(100%)' };
                            }
                        } else {
                            displayIcon = isActive ? "⭐" : "☆";
                            if (isActive) {
                                style = { ...style, color: '#00C853', filter: 'drop-shadow(0 0 8px #00C853)' };
                            } else {
                                style = { ...style, color: '#555' };
                            }
                        }
                        return (
                            <div key={index} title={isMinigame ? "Minijogo Global" : `Rodada ${numRodada}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={style}>{displayIcon}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {placarHUD.map(p => {
                  const seg = seguranca[p.id] || 0;
                  const corSeg = seg >= 7 ? '#00C853' : (seg >= 4 ? '#FFB300' : '#F44336');

                  return (
                  <div key={p.id} style={{ display: 'flex', backgroundColor: '#1a1f4d', borderRadius: '15px', padding: '15px 15px 15px 50px', position: 'relative', borderLeft: p.isTurno ? `8px solid ${p.corJogador}` : '8px solid transparent', boxShadow: p.isTurno ? `0 0 20px ${p.corJogador}` : 'none', transition: 'all 0.3s', minHeight: '100px', alignItems: 'center' }}>
                      <img src={p.img} alt={`Jogador ${p.id}`} style={{ width: '90px', height: '90px', borderRadius: '50%', backgroundColor: '#fff', border: `4px solid ${p.corJogador}`, position: 'absolute', left: '-45px', top: '50%', transform: 'translateY(-50%)', boxShadow: '0 4px 15px rgba(0,0,0,0.5)' }} />
                      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: '5px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span style={{ fontSize: '22px', fontWeight: 'bold', fontStyle: 'italic', letterSpacing: '1px', color: '#fff' }}>{p.nome}</span>
                              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                                  <span style={{ fontSize: '42px', fontWeight: '900', color: p.corRank, lineHeight: '1' }}>{p.rank}</span>
                                  <span style={{ fontSize: '20px', fontWeight: 'bold', color: p.corRank }}>º</span>
                              </div>
                          </div>
                          
                          {isSegurancaAtiva && (
                             <div style={{ width: '100%' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#aaa', fontWeight: 'bold', marginBottom: '4px' }}>
                                   <span>Segurança Digital</span>
                                   <span style={{color: corSeg}}>{seg}/10</span>
                                </div>
                                <div style={{ width: '100%', height: '10px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '5px', overflow: 'hidden' }}>
                                   <div style={{ width: `${(seg / 10) * 100}%`, height: '100%', backgroundColor: corSeg, transition: 'width 0.5s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.5s' }}></div>
                                </div>
                             </div>
                          )}
                      </div>
                  </div>
              )})}
            </div>
        </div>
    );
}