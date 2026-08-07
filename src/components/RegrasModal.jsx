import React, { useState, useEffect } from 'react';
import { playSFX } from '../audio/audioManager';

export default function RegrasModal({ isOpen, onClose, tabuleiroId }) {
    // Determina o número de páginas acessíveis com base no tabuleiro atual
    let maxPaginasAcessiveis = 1;
    if (tabuleiroId === 2) maxPaginasAcessiveis = 2;
    else if (tabuleiroId >= 3) maxPaginasAcessiveis = 3;

    const [paginaAtual, setPaginaAtual] = useState(1);

    // Quando abrir o modal, vai direto para a página do tabuleiro em que o jogador está
    useEffect(() => {
        if (isOpen) {
            playSFX('ui_abrir_modal');
            if (tabuleiroId === 2) {
                setPaginaAtual(2);
            } else if (tabuleiroId >= 3) {
                setPaginaAtual(3);
            } else {
                setPaginaAtual(1);
            }
        }
    }, [isOpen, tabuleiroId]);

    if (!isOpen) return null;

    // Avança de página com comportamento de loop infinito
    const avancarPagina = () => {
        if (paginaAtual < maxPaginasAcessiveis) {
            setPaginaAtual(prev => prev + 1);
        } else {
            setPaginaAtual(1);
        }
    };

    // Retrocede de página com comportamento de loop infinito
    const retrocederPagina = () => {
        if (paginaAtual > 1) {
            setPaginaAtual(prev => prev - 1);
        } else {
            setPaginaAtual(maxPaginasAcessiveis);
        }
    };

    // Mapeamento de títulos de tabuleiro por página
    const titulosTabuleiros = {
        1: "Nível 1 - Acadêmico",
        2: "Nível 2 - Internet",
        3: "Níveis 3 e 4 - Avançado"
    };

    // Verifica se a página atual é a "novidade" destravada para o nível em que o jogador está
    const isNovidade = (paginaAtual === 2 && tabuleiroId === 2) || (paginaAtual === 3 && tabuleiroId >= 3);

    return (
        <div 
            onClick={() => { playSFX('ui_fechar_modal'); onClose(); }}
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(5, 7, 24, 0.75)', /* Fundo mais claro para ver o tabuleiro */
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                zIndex: 8000,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                animation: 'fadeIn 0.3s ease-out',
                overflow: 'hidden'
            }}
        >
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .regras-card {
                    background: linear-gradient(145deg, #121533 0%, #07091c 100%);
                    border: 3px solid #3d49a1;
                    border-radius: 24px;
                    width: 95vw;
                    height: 90vh;
                    max-width: 1400px;
                    display: flex;
                    flex-direction: column;
                    box-shadow: 0 25px 65px rgba(0, 0, 0, 0.9), inset 0 0 30px rgba(61, 73, 161, 0.15);
                    overflow: hidden;
                    position: relative;
                    animation: scaleUp 0.3s cubic-bezier(0.25, 1, 0.5, 1);
                }
                @keyframes scaleUp {
                    from { transform: scale(0.96); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .regras-header {
                    padding: 25px 40px;
                    border-bottom: 2px solid rgba(61, 73, 161, 0.4);
                    display: grid;
                    grid-template-columns: 1fr auto 1fr;
                    align-items: center;
                    background-color: rgba(10, 12, 38, 0.5);
                }
                .regras-cabecalho-esquerda {
                    text-align: left;
                    font-size: 22px;
                    font-weight: 900;
                    letter-spacing: 1px;
                    text-transform: uppercase;
                    transition: color 0.3s;
                }
                .regras-cabecalho-centro {
                    text-align: center;
                    font-size: 20px;
                    font-weight: 700;
                    color: #fff;
                    background-color: rgba(255, 255, 255, 0.08);
                    padding: 8px 24px;
                    border-radius: 20px;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }
                .regras-cabecalho-direita {
                    text-align: right;
                }
                .regras-body {
                    padding: 40px 60px;
                    flex: 1;
                    overflow-y: auto;
                    color: #e0e6ff;
                }
                /* Scrollbar Customizada Premium */
                .regras-body::-webkit-scrollbar {
                    width: 8px;
                }
                .regras-body::-webkit-scrollbar-track {
                    background: rgba(10, 12, 38, 0.3);
                    border-radius: 4px;
                }
                .regras-body::-webkit-scrollbar-thumb {
                    background: #3d49a1;
                    border-radius: 4px;
                }
                .regras-body::-webkit-scrollbar-thumb:hover {
                    background: #FFB300;
                }
                .regras-footer {
                    padding: 25px 40px;
                    border-top: 2px solid rgba(61, 73, 161, 0.4);
                    display: flex;
                    justifyContent: center; /* Centraliza no meio de baixo */
                    align-items: center;
                    background-color: rgba(10, 12, 38, 0.7);
                    width: 100%;
                }
                .regras-footer-wrapper {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 35px; /* Bolinhas bem afastadas dos botões */
                    width: 100%;
                    max-width: 600px;
                }
                .btn-regras {
                    padding: 14px 35px;
                    font-size: 17px;
                    font-weight: 900;
                    border-radius: 12px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    border: none;
                    text-transform: uppercase;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.3);
                }
                .btn-regras-prev {
                    background-color: #3d49a1;
                    color: white;
                }
                .btn-regras-prev:hover {
                    background-color: #5160cb;
                    transform: translateY(-2px);
                    box-shadow: 0 6px 15px rgba(61, 73, 161, 0.5);
                }
                .btn-regras-next {
                    background-color: #FFB300;
                    color: black;
                }
                .btn-regras-next:hover {
                    background-color: #ffc43d;
                    transform: translateY(-2px);
                    box-shadow: 0 6px 15px rgba(255, 179, 0, 0.5);
                }
                .btn-close-regras {
                    background-color: #F44336;
                    color: white;
                    border: none;
                    font-size: 16px;
                    font-weight: 900;
                    padding: 12px 28px;
                    border-radius: 10px;
                    cursor: pointer;
                    text-transform: uppercase;
                    box-shadow: 0 4px 10px rgba(244, 67, 54, 0.3);
                    transition: all 0.2s;
                }
                .btn-close-regras:hover {
                    background-color: #ff5e54;
                    transform: translateY(-2px);
                    box-shadow: 0 6px 15px rgba(244, 67, 54, 0.5);
                }
                .aba-indicadora {
                    display: flex;
                    gap: 25px; /* Bolinhas bem afastadas */
                }
                .aba-dot {
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    background-color: rgba(255, 255, 255, 0.15);
                    transition: all 0.3s;
                    cursor: pointer;
                }
                .aba-dot.active {
                    background-color: #FFB300;
                    transform: scale(1.3);
                    box-shadow: 0 0 12px rgba(255, 179, 0, 0.9);
                }
                .aba-dot.locked {
                    background-color: rgba(244, 67, 54, 0.3);
                    cursor: not-allowed;
                    border: 1px solid rgba(244, 67, 54, 0.5);
                }
                .regras-secao {
                    animation: fadeIn 0.4s ease-out;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                }
                .regras-grid-colunas {
                    display: flex;
                    gap: 50px;
                    height: 100%;
                    align-items: stretch;
                }
                .regras-coluna {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    gap: 25px;
                }
                .regras-box {
                    background: rgba(255, 255, 255, 0.03);
                    border: 1px solid rgba(255,255,255,0.06);
                    border-radius: 20px;
                    padding: 30px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    flex: 1;
                }
                .regras-box h3 {
                    margin-top: 0;
                    margin-bottom: 15px;
                    font-size: 22px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    text-transform: uppercase;
                }
                .regras-box p {
                    margin: 0;
                    font-size: 18px; /* Aumentado de 17px para 18px */
                    line-height: 1.6;
                    color: #d1d9ff;
                }
                .casa-item-mini {
                    display: flex;
                    align-items: center;
                    gap: 18px;
                    background: rgba(255, 255, 255, 0.02);
                    padding: 15px 25px;
                    border-radius: 12px;
                    border-left: 6px solid transparent;
                    font-size: 16px; /* Aumentado para 16px */
                    line-height: 1.4;
                }
                .regras-tabela {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 16px; /* Aumentado de 13px para 16px */
                    margin-top: 5px;
                }
                .regras-tabela th, .regras-tabela td {
                    border: 1px solid rgba(61, 73, 161, 0.4);
                    padding: 12px 16px;
                    text-align: left;
                }
                .regras-tabela th {
                    background-color: rgba(61, 73, 161, 0.4);
                    color: #fff;
                    font-weight: 900;
                    text-transform: uppercase;
                    font-size: 14px;
                }
                .regras-tabela tr:nth-child(even) td {
                    background-color: rgba(255, 255, 255, 0.02);
                }
                .alerta-box-mini {
                    background-color: rgba(255, 179, 0, 0.08);
                    border: 2px solid #FFB300;
                    border-radius: 15px;
                    padding: 20px 25px;
                    color: #ffe8b3;
                    font-size: 18px; /* Aumentado para 18px */
                    line-height: 1.5;
                }
            `}</style>

            <div className="regras-card" onClick={(e) => e.stopPropagation()}>
                {/* CABEÇALHO REORGANIZADO E COLORIDO SE FOR NOVIDADE */}
                <div className="regras-header">
                    <div 
                        className="regras-cabecalho-esquerda" 
                        style={{ color: isNovidade ? '#FFB300' : '#00A8FF' }}
                    >
                        Regras: {titulosTabuleiros[paginaAtual]} {isNovidade && "(Novidade!)"}
                    </div>
                    <div className="regras-cabecalho-centro">
                        Página {paginaAtual} de {maxPaginasAcessiveis}
                    </div>
                    <div className="regras-cabecalho-direita">
                        <button className="btn-close-regras" onClick={() => { playSFX('ui_fechar_modal'); onClose(); }}>Fechar &times;</button>
                    </div>
                </div>

                <div className="regras-body">
                    {/* PÁGINA 1 - TABULEIRO 1 */}
                    {paginaAtual === 1 && (
                        <div className="regras-secao">
                            <div className="regras-grid-colunas">
                                {/* Coluna Esquerda: Objetivo & As Casas */}
                                <div className="regras-coluna" style={{ flex: 1.2 }}>
                                    <div className="regras-box" style={{ flex: 0, background: 'rgba(255, 179, 0, 0.02)', border: '1px solid rgba(255, 179, 0, 0.1)' }}>
                                        <h3 style={{ color: '#FFB300', margin: 0, fontSize: '22px' }}>🎯 O Objetivo</h3>
                                        <p style={{ marginTop: '10px' }}>
                                            Seu objetivo principal é navegar pela internet com segurança e ser o primeiro a <strong>chegar ao final do tabuleiro</strong>. Para avançar, você jogará dados, enfrentará os desafios das casas e vencerá minigames.
                                        </p>
                                    </div>
                                    
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                        <h4 style={{ color: '#00A8FF', margin: '10px 0 5px 0', fontSize: '18px', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '0.5px' }}>As Casas do Tabuleiro</h4>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                            <div className="casa-item-mini" style={{ borderLeft: '6px solid #00C853', background: 'rgba(0, 200, 83, 0.04)', borderRadius: '12px', padding: '15px' }}>
                                                <span style={{ fontSize: '24px' }}>🟢</span>
                                                <div>
                                                    <strong style={{ color: '#00C853', display: 'block', marginBottom: '2px' }}>Casas Verdes (Boas Práticas)</strong>
                                                    Representam atitudes digitais seguras (ex: usar senhas fortes). Elas fazem você <strong>avançar</strong>.
                                                </div>
                                            </div>
                                            <div className="casa-item-mini" style={{ borderLeft: '6px solid #F44336', background: 'rgba(244, 67, 54, 0.04)', borderRadius: '12px', padding: '15px' }}>
                                                <span style={{ fontSize: '24px' }}>🔴</span>
                                                <div>
                                                    <strong style={{ color: '#F44336', display: 'block', marginBottom: '2px' }}>Casas Vermelhas (Práticas Ruins)</strong>
                                                    Representam descuidos digitais (ex: senhas fracas). Elas fazem você <strong>voltar</strong> casas.
                                                </div>
                                            </div>
                                            <div className="casa-item-mini" style={{ borderLeft: '6px solid #FFB300', background: 'rgba(255, 179, 0, 0.04)', borderRadius: '12px', padding: '15px' }}>
                                                <span style={{ fontSize: '24px' }}>🟠</span>
                                                <div>
                                                    <strong style={{ color: '#FFB300', display: 'block', marginBottom: '2px' }}>Casas Laranjas (Minigames)</strong>
                                                    Desafios de Quiz, Memória ou Verdadeiro/Falso. Vencer garante recompensas.
                                                </div>
                                            </div>
                                            <div className="casa-item-mini" style={{ borderLeft: '6px solid #aaa', background: 'rgba(255, 255, 255, 0.04)', borderRadius: '12px', padding: '15px' }}>
                                                <span style={{ fontSize: '24px' }}>⚪</span>
                                                <div>
                                                    <strong style={{ color: '#aaa', display: 'block', marginBottom: '2px' }}>Casas Brancas (Neutras)</strong>
                                                    Casas normais de passagem.
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Coluna Direita: Minigame Global */}
                                <div className="regras-coluna" style={{ flex: 0.8, justifyContent: 'center' }}>
                                    <div className="regras-box" style={{ textAlign: 'center', background: 'rgba(0, 168, 255, 0.03)', border: '2px dashed rgba(0, 168, 255, 0.3)', padding: '40px 30px', borderRadius: '24px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
                                        <span style={{ fontSize: '80px', display: 'block', marginBottom: '20px', animation: 'floatIcon 3s ease-in-out infinite' }}>🌍</span>
                                        <h3 style={{ color: '#00A8FF', fontSize: '24px', display: 'block', margin: '0 0 15px 0', textAlign: 'center', fontWeight: '900' }}>Minigame Global</h3>
                                        <p style={{ fontSize: '17px', lineHeight: '1.6', color: '#b2c8ff', margin: 0 }}>
                                            <strong>A cada 3 rodadas</strong>, o ritmo do jogo muda! Todos os jogadores param o que estão fazendo para disputar um <strong>Minigame Global</strong> juntos.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* PÁGINA 2 - TABULEIRO 2 */}
                    {paginaAtual === 2 && (
                        <div className="regras-secao">
                            <div className="regras-grid-colunas">
                                {/* Coluna Esquerda: Segurança & Dado Seguro */}
                                <div className="regras-coluna" style={{ flex: 1 }}>
                                    <div className="regras-box" style={{ background: 'rgba(0, 168, 255, 0.02)', border: '1px solid rgba(0, 168, 255, 0.1)' }}>
                                        <h3 style={{ color: '#00A8FF', margin: 0 }}><span style={{ fontSize: '20px' }}>🛡️</span> Segurança Digital</h3>
                                        <p style={{ marginTop: '10px' }}>
                                            A internet está cheia de ameaças. No jogo, a sua <strong>Segurança Digital</strong> é a sua barra de proteção. Ela começa em <strong>10</strong> e não pode chegar a <strong>0</strong>.
                                        </p>
                                    </div>
                                    
                                    <div className="regras-box" style={{ border: '2px solid rgba(244, 67, 54, 0.3)', background: 'rgba(244, 67, 54, 0.04)' }}>
                                        <h3 style={{ color: '#F44336', margin: 0 }}><span style={{ fontSize: '20px' }}>💥</span> O Vazamento de Dados (Zerou a Segurança)</h3>
                                        <p style={{ marginTop: '10px' }}>
                                            Se sua Segurança Digital chegar a 0, seus dados foram vazados! Como penalidade, você <strong>volta 8 casas</strong> para repensar suas decisões. Em seguida, ela volta para <strong>10</strong>.
                                        </p>
                                    </div>
 
                                    <div className="regras-box" style={{ border: '2px solid rgba(0, 200, 83, 0.3)', background: 'rgba(0, 200, 83, 0.04)' }}>
                                        <h3 style={{ color: '#00C853', margin: 0 }}><span style={{ fontSize: '20px' }}>🎲</span> O Dado Seguro (Recuperação)</h3>
                                        <p style={{ marginTop: '10px' }}>
                                            Na sua vez, você pode escolher jogar o <strong>Dado Seguro</strong> (valores de <strong>1 a 4</strong>). Você anda menos, mas o número tirado recupera sua barra de Segurança Digital. (Ex: Tirou 3? Avança 3 e recupera +3).
                                        </p>
                                    </div>
                                </div>
 
                                {/* Coluna Direita: Tabela & Ritmo */}
                                <div className="regras-coluna" style={{ flex: 1, justifyContent: 'space-between' }}>
                                    <div className="regras-box" style={{ flex: 0, justifyContent: 'flex-start', padding: '25px' }}>
                                        <h3 style={{ color: '#FFB300', margin: '0 0 15px 0', fontSize: '20px' }}>📊 Como a Segurança Digital oscila:</h3>
                                        <table className="regras-tabela">
                                            <thead>
                                                <tr>
                                                    <th>Ação</th>
                                                    <th>Efeito na Segurança Digital</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td><strong>Cair na Casa Branca</strong></td>
                                                    <td style={{ color: '#FF8A80', fontWeight: 'bold' }}>Diminui -1</td>
                                                </tr>
                                                <tr>
                                                    <td><strong>Cair na Casa Vermelha</strong></td>
                                                    <td style={{ color: '#F44336', fontWeight: 'bold' }}>Diminui -3</td>
                                                </tr>
                                                <tr>
                                                    <td><strong>Perder Minigame (Casa Laranja)</strong></td>
                                                    <td style={{ color: '#F44336', fontWeight: 'bold' }}>Diminui -3</td>
                                                </tr>
                                                <tr>
                                                    <td><strong>Cair na Casa Verde</strong></td>
                                                    <td style={{ color: '#69F0AE', fontWeight: 'bold' }}>Aumenta +1</td>
                                                </tr>
                                                <tr>
                                                    <td><strong>Vencer Minigame (Casa Laranja)</strong></td>
                                                    <td style={{ color: '#FFD54F', fontWeight: 'bold' }}>Pode render cartas que recuperam a segurança!</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
 
                                    <div className="alerta-box-mini">
                                        <strong>⚠️ Mudança de Ritmo:</strong> A partir do tabuleiro 2, o <strong>Minigame Global</strong> passa a acontecer <strong>a cada 4 rodadas</strong> em vez de 3.
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* PÁGINA 3 - TABULEIROS 3 & 4 */}
                    {paginaAtual === 3 && (
                        <div className="regras-secao">
                            <div className="regras-grid-colunas">
                                {/* Coluna Esquerda: Dado Maior & Regras Cody */}
                                <div className="regras-coluna" style={{ flex: 1.1 }}>
                                    <div className="regras-box" style={{ border: '1px solid rgba(155, 89, 182, 0.3)', background: 'rgba(155, 89, 182, 0.03)' }}>
                                        <h3 style={{ color: '#9B59B6', margin: 0 }}><span style={{ fontSize: '20px' }}>🚀</span> O Dado Maior</h3>
                                        <p style={{ marginTop: '10px' }}>
                                            Se você tiver com a Segurança Digital alta e quiser arriscar, pode usar o <strong>Dado Maior</strong> (de <strong>1 a 8</strong>). Porém, ao fazer isso, você <strong>perde -1 de Segurança Digital</strong> imediatamente antes de andar.
                                        </p>
                                    </div>
 
                                    <div className="regras-box" style={{ border: '2px dashed rgba(0, 168, 255, 0.3)', background: 'rgba(0, 168, 255, 0.02)' }}>
                                        <h3 style={{ color: '#00A8FF', margin: 0 }}><span style={{ fontSize: '20px' }}>🐕</span> Ajuda do Cody</h3>
                                        <p style={{ marginTop: '10px' }}>
                                            Você pode chamar o Cody, o mascote do jogo, para te dar uma força. Ele te oferece duas cartas incríveis, <strong>não pula o seu turno</strong> e você ainda joga o dado na sequência!
                                        </p>
                                        <ul style={{ margin: '12px 0 0 0', paddingLeft: '20px', fontSize: '15px', color: '#b0b9dd', lineHeight: '1.4' }}>
                                            <li>📍 <strong>Tabuleiro 3:</strong> Você pode usar a ajuda <strong>1 vez</strong> o jogo todo.</li>
                                            <li>📍 <strong>Tabuleiro 4:</strong> Você pode usar a ajuda <strong>2 vezes</strong>, mas <strong>apenas uma vez cada carta</strong> (não pode repetir a mesma escolha).</li>
                                        </ul>
                                    </div>
                                </div>
 
                                {/* Coluna Direita: Cartas do Cody */}
                                <div className="regras-coluna" style={{ flex: 0.9, justifyContent: 'center', gap: '20px' }}>
                                    <h4 style={{ color: '#FFB300', margin: '0', fontSize: '16px', textTransform: 'uppercase', textAlign: 'center', fontWeight: 'bold', letterSpacing: '0.5px' }}>As duas cartas ofertadas por Cody:</h4>
                                    
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                        <div style={{ display: 'flex', gap: '15px', background: 'linear-gradient(135deg, rgba(0, 168, 255, 0.08) 0%, rgba(10, 12, 45, 0.7) 100%)', border: '2px solid #00A8FF', borderRadius: '18px', padding: '20px', alignItems: 'center', boxShadow: '0 8px 16px rgba(0,0,0,0.3)' }}>
                                            <span style={{ fontSize: '40px', filter: 'drop-shadow(0 0 10px rgba(0,168,255,0.4))' }}>🛡️</span>
                                            <div>
                                                <strong style={{ color: '#00A8FF', fontSize: '16px', display: 'block', marginBottom: '2px', textTransform: 'uppercase' }}>Carta de Escudo</strong>
                                                <span style={{ fontSize: '14px', color: '#ccc', lineHeight: '1.3' }}>Aumenta sua Segurança Digital em <strong>+5</strong> na mesma hora.</span>
                                            </div>
                                        </div>
 
                                        <div style={{ display: 'flex', gap: '15px', background: 'linear-gradient(135deg, rgba(0, 200, 83, 0.08) 0%, rgba(10, 12, 45, 0.7) 100%)', border: '2px solid #00C853', borderRadius: '18px', padding: '20px', alignItems: 'center', boxShadow: '0 8px 16px rgba(0,0,0,0.3)' }}>
                                            <span style={{ fontSize: '40px', filter: 'drop-shadow(0 0 10px rgba(0,200,83,0.4))' }}>🚀</span>
                                            <div>
                                                <strong style={{ color: '#00C853', fontSize: '16px', display: 'block', marginBottom: '2px', textTransform: 'uppercase' }}>Carta de Impulso</strong>
                                                <span style={{ fontSize: '14px', color: '#ccc', lineHeight: '1.3' }}>Faz você avançar <strong>5 casas</strong> imediatamente no tabuleiro.</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* RODAPÉ 100% CENTRALIZADO NO MEIO */}
                <div className="regras-footer">
                    <div className="regras-footer-wrapper">
                        <button
                            className="btn-regras btn-regras-prev"
                            onClick={retrocederPagina}
                        >
                            ◀ Anterior
                        </button>

                        <div className="aba-indicadora">
                            <div
                                className={`aba-dot ${paginaAtual === 1 ? 'active' : ''}`}
                                onClick={() => setPaginaAtual(1)}
                                title="Regras Gerais (Tabuleiro 1)"
                            />
                            <div
                                className={`aba-dot ${paginaAtual === 2 ? 'active' : ''} ${maxPaginasAcessiveis < 2 ? 'locked' : ''}`}
                                onClick={() => maxPaginasAcessiveis >= 2 && setPaginaAtual(2)}
                                title={maxPaginasAcessiveis < 2 ? "Bloqueado - Requer Tabuleiro 2" : "Segurança Digital (Tabuleiro 2)"}
                            />
                            <div
                                className={`aba-dot ${paginaAtual === 3 ? 'active' : ''} ${maxPaginasAcessiveis < 3 ? 'locked' : ''}`}
                                onClick={() => maxPaginasAcessiveis >= 3 && setPaginaAtual(3)}
                                title={maxPaginasAcessiveis < 3 ? "Bloqueado - Requer Tabuleiro 3 ou 4" : "Regras Avançadas (Tabuleiro 3 e 4)"}
                            />
                        </div>

                        <button
                            className="btn-regras btn-regras-next"
                            onClick={avancarPagina}
                        >
                            Próximo ▶
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
