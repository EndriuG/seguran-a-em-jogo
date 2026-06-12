import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function VictoryScreen({ 
  faseVitoria, 
  placarPodio, 
  estatisticas, 
  rodadaAtual, 
  estiloModal,
  onClose 
}) {
  const navigate = useNavigate();

  // Se a fase da vitória estiver fechada, não renderiza nada na tela
  if (faseVitoria === 'fechado') return null;

  const totalDesafios = estatisticas.laranjaAcertos + estatisticas.laranjaErros;

  return (
    <>
      {faseVitoria === 'animacao_inicial' && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(10, 15, 50, 0.95)', zIndex: 3000, display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', animation: 'fadeIn 1s' }}>
             <div style={{ position: 'absolute', top: '15%', left: '20%', fontSize: '120px', '--rot': '-15deg', animation: 'floatIcon 3s ease-in-out infinite', filter: 'drop-shadow(0 0 20px rgba(255,215,0,0.8))' }}>🏆</div>
             <div style={{ position: 'absolute', bottom: '20%', left: '25%', fontSize: '100px', '--rot': '10deg', animation: 'floatIcon 4s ease-in-out infinite reverse' }}>😄</div>
             <div style={{ position: 'absolute', top: '25%', right: '20%', fontSize: '110px', '--rot': '20deg', animation: 'floatIcon 3.5s ease-in-out infinite' }}>🛡️</div>
             <div style={{ position: 'absolute', bottom: '25%', right: '25%', fontSize: '100px', '--rot': '-10deg', animation: 'floatIcon 2.5s ease-in-out infinite' }}>📱</div>

             <div style={{ width: '100%', backgroundColor: '#00C853', padding: '60px 0', boxShadow: '0 15px 40px rgba(0,0,0,0.8)', textAlign: 'center', borderTop: '6px solid #fff', borderBottom: '6px solid #fff' }}>
                  <h1 style={{ color: '#fff', fontSize: '80px', margin: 0, fontStyle: 'italic', fontWeight: '900', letterSpacing: '4px', textShadow: '4px 4px 0px rgba(0,0,0,0.3)' }}>PARTIDA FINALIZADA</h1>
                  <h2 style={{ color: '#1a1f4d', fontSize: '32px', margin: '15px 0 0 0', fontWeight: 'bold' }}>Um jogador alcançou o final do tabuleiro!</h2>
             </div>
        </div>
      )}

      {faseVitoria === 'podio' && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(10, 15, 50, 0.95)', zIndex: 3000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '40px', animation: 'fadeIn 0.5s' }}>
            <div style={{ display: 'flex', width: '100%', maxWidth: '1400px', gap: '50px', opacity: estiloModal.opacity, transform: estiloModal.transform, transition: 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)' }}>
                
                {/* ESQUERDA: O PÓDIO */}
                <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '15px', paddingBottom: '50px', borderBottom: '4px solid rgba(255,255,255,0.2)' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2 }}>
                        <img src={placarPodio[1].img} alt="2º Lugar" style={{ width: '100px', height: '100px', borderRadius: '50%', border: `4px solid ${placarPodio[1].corJogador}`, marginBottom: '10px', backgroundColor: '#fff', boxShadow: '0 0 20px rgba(192,192,192,0.5)' }} />
                        <span style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px' }}>{placarPodio[1].nome}</span>
                        <div style={{ width: '120px', height: '160px', backgroundColor: placarPodio[1].corRank, borderRadius: '10px 10px 0 0', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '15px', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.3)' }}>
                            <span style={{ fontSize: '40px', fontWeight: '900', color: '#fff', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>2º</span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 3 }}>
                        <div style={{ fontSize: '50px', marginBottom: '-15px', animation: 'floatIcon 2s infinite' }}>👑</div>
                        <img src={placarPodio[0].img} alt="1º Lugar" style={{ width: '130px', height: '130px', borderRadius: '50%', border: `6px solid ${placarPodio[0].corJogador}`, marginBottom: '10px', backgroundColor: '#fff', boxShadow: '0 0 30px rgba(255,215,0,0.6)' }} />
                        <span style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '10px', color: placarPodio[0].corRank }}>{placarPodio[0].nome}</span>
                        <div style={{ width: '140px', height: '240px', backgroundColor: placarPodio[0].corRank, borderRadius: '10px 10px 0 0', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '15px', boxShadow: 'inset 0 0 30px rgba(0,0,0,0.3)' }}>
                            <span style={{ fontSize: '60px', fontWeight: '900', color: '#fff', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>1º</span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1 }}>
                        <img src={placarPodio[2].img} alt="3º Lugar" style={{ width: '90px', height: '90px', borderRadius: '50%', border: `4px solid ${placarPodio[2].corJogador}`, marginBottom: '10px', backgroundColor: '#fff', boxShadow: '0 0 15px rgba(205,127,50,0.5)' }} />
                        <span style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>{placarPodio[2].nome}</span>
                        <div style={{ width: '110px', height: '110px', backgroundColor: placarPodio[2].corRank, borderRadius: '10px 10px 0 0', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '15px', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.3)' }}>
                            <span style={{ fontSize: '35px', fontWeight: '900', color: '#fff', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>3º</span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 0, marginLeft: '10px' }}>
                        <img src={placarPodio[3].img} alt="4º Lugar" style={{ width: '70px', height: '70px', borderRadius: '50%', border: `3px solid ${placarPodio[3].corJogador}`, marginBottom: '10px', backgroundColor: '#fff', filter: 'grayscale(0.3)' }} />
                        <span style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '10px', color: '#aaa' }}>{placarPodio[3].nome}</span>
                        <div style={{ width: '90px', height: '60px', backgroundColor: placarPodio[3].corRank, borderRadius: '10px 10px 0 0', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '10px', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)' }}>
                            <span style={{ fontSize: '25px', fontWeight: '900', color: '#fff', opacity: 0.8 }}>4º</span>
                        </div>
                    </div>
                </div>

                {/* DIREITA: ESTATÍSTICAS DA PARTIDA */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ backgroundColor: '#1a1f4d', borderRadius: '15px', padding: '40px', border: '2px solid rgba(255,255,255,0.2)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                        <h2 style={{ fontSize: '32px', color: '#FFB300', marginBottom: '30px', textAlign: 'center', letterSpacing: '1px' }}>DESEMPENHO DO JOGADOR</h2>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '40px' }}>
                            <div style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
                                <div style={{ fontSize: '40px', fontWeight: 'bold', color: '#fff' }}>{rodadaAtual}</div>
                                <div style={{ fontSize: '14px', color: '#aaa', textTransform: 'uppercase', marginTop: '5px' }}>Rodadas Totais</div>
                            </div>
                            <div style={{ backgroundColor: 'rgba(0, 200, 83, 0.1)', padding: '20px', borderRadius: '10px', textAlign: 'center', border: '1px solid rgba(0, 200, 83, 0.3)' }}>
                                <div style={{ fontSize: '40px', fontWeight: 'bold', color: '#00C853' }}>{estatisticas.verdes}</div>
                                <div style={{ fontSize: '14px', color: '#aaa', textTransform: 'uppercase', marginTop: '5px' }}>Boas Práticas (Verdes)</div>
                            </div>
                            <div style={{ backgroundColor: 'rgba(255, 179, 0, 0.1)', padding: '20px', borderRadius: '10px', textAlign: 'center', border: '1px solid rgba(255, 179, 0, 0.3)' }}>
                                <div style={{ fontSize: '40px', fontWeight: 'bold', color: '#FFB300' }}>{estatisticas.laranjaAcertos}/{totalDesafios}</div>
                                <div style={{ fontSize: '14px', color: '#aaa', textTransform: 'uppercase', marginTop: '5px' }}>Desafios Vencidos</div>
                            </div>
                            <div style={{ backgroundColor: 'rgba(244, 67, 54, 0.1)', padding: '20px', borderRadius: '10px', textAlign: 'center', border: '1px solid rgba(244, 67, 54, 0.3)' }}>
                                <div style={{ fontSize: '40px', fontWeight: 'bold', color: '#F44336' }}>{estatisticas.laranjaErros + estatisticas.vermelhas}</div>
                                <div style={{ fontSize: '14px', color: '#aaa', textTransform: 'uppercase', marginTop: '5px' }}>Golpes Sofridos</div>
                            </div>
                        </div>

                        <h3 style={{ fontSize: '18px', color: '#fff', marginBottom: '15px', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '10px' }}>Distância para a Chegada:</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {placarPodio.map(p => (
                                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 15px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                    <span style={{ fontWeight: 'bold', color: p.corRank }}>{p.rank}º - {p.nome}</span>
                                    <span>{p.casasFaltam === 0 ? <span style={{color: '#00C853', fontWeight: 'bold'}}>CHEGOU!</span> : `Faltaram ${p.casasFaltam} casas`}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
                        {typeof onClose === 'function' ? (
                          <button onClick={onClose} style={{ flex: 1, padding: '20px', fontSize: '18px', fontWeight: 'bold', backgroundColor: '#FFB300', color: '#1a1f4d', border: 'none', borderRadius: '10px', cursor: 'pointer', boxShadow: '0 6px 0 #cc8f00', textTransform: 'uppercase' }}>FECHAR DETALHES</button>
                        ) : (
                          <button onClick={() => navigate('/preparacao')} style={{ flex: 1, padding: '20px', fontSize: '18px', fontWeight: 'bold', backgroundColor: '#00C853', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', boxShadow: '0 6px 0 #009624', textTransform: 'uppercase' }}>VOLTAR PARA O MENU!</button>
                        )}
                    </div>
                </div>
            </div>
        </div>
      )}
    </>
  );
}