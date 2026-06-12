import * as Phaser from 'phaser';
import { MAPAS } from '../mapLayouts'; 

import imgP0N from '../../assets/player_masc_1_neutro.png'; 
import imgP1N from '../../assets/player_fem_1_neutro.png'; 
import imgP2N from '../../assets/player_masc_2_neutro.png'; 
import imgP3N from '../../assets/player_fem_2_neutro.png'; 

export default class BoardScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BoardScene' });
    this.peoes = []; 
  }

  preload() {
    this.load.image('p0n', imgP0N);
    this.load.image('p1n', imgP1N);
    this.load.image('p2n', imgP2N);
    this.load.image('p3n', imgP3N);
  }

  create() {
    const mapaId = window.mapaSelecionado || 1;
    const mapaConfig = MAPAS[mapaId];

    this.cameras.main.setBackgroundColor(mapaConfig.fundoCor);

    const cores = {
      'branco': 0xFFFFFF, 'verde': 0x00C853, 'vermelho': 0xF44336,
      'laranja': 0xFFB300, 'inicio': 0xFFFFFF, 'fim': 0xFFFFFF
    };

    this.casasCoords = mapaConfig.casas;
    const tamanhoCasa = mapaConfig.tamanhoCasa;

    this.casasCoords.forEach((casa, index) => {
      this.add.rectangle(casa.x, casa.y, tamanhoCasa, tamanhoCasa, cores[casa.tipo]).setStrokeStyle(3, 0x000000);

      if (casa.tipo === 'fim') {
        this.add.rectangle(casa.x - 22, casa.y - 22, 44, 44, 0x000000); 
        this.add.rectangle(casa.x + 22, casa.y + 22, 44, 44, 0x000000); 
      } else {
        this.add.text(casa.x, casa.y, index, { color: '#000000', fontSize: '32px', fontStyle: 'bold' }).setOrigin(0.5);
      }
    });

    const coresJogadores = [0x00A8FF, 0xE74C3C, 0x00C853, 0xFFB300]; 
    const offsets = [
      { x: -20, y: -20 }, { x: 20, y: -20 }, 
      { x: -20, y: 20 }, { x: 20, y: 20 }
    ];
    
    const avatarKeys = ['p0n', 'p1n', 'p2n', 'p3n'];
    const playerAvatarMap = window.playerAvatarMap || [0, 1, 2, 3];

    // Crie texturas circulares dinâmicas para cada um dos avatares para evitar problemas de máscara
    avatarKeys.forEach(key => {
      const circleKey = `${key}_circle`;
      if (!this.textures.exists(circleKey)) {
        const originalImg = this.textures.get(key).getSourceImage();
        const size = 128; // Alta resolução para o círculo
        const canvas = this.textures.createCanvas(circleKey, size, size);
        const ctx = canvas.context;
        
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        
        ctx.drawImage(originalImg, 0, 0, size, size);
        canvas.refresh();
      }
    });

    for (let i = 0; i < 4; i++) {
      const startX = this.casasCoords[0].x + offsets[i].x;
      const startY = this.casasCoords[0].y + offsets[i].y;

      const peao = this.add.container(startX, startY);
      const borda = this.add.circle(0, 0, 26, coresJogadores[i]).setStrokeStyle(3, 0xFFFFFF);
      
      const avatarKey = `${avatarKeys[playerAvatarMap[i]]}_circle`;
      const avatar = this.add.image(0, 0, avatarKey).setDisplaySize(48, 48);

      peao.add([borda, avatar]);
      peao.setDepth(10);
      
      this.peoes.push({ id: i, posicaoAtual: 0, sprite: peao, offset: offsets[i] });
    }

    const updateTurnoListener = (e) => {
      const activeId = e.detail;
      this.peoes.forEach(peao => {
          if (peao.id === activeId) {
              this.tweens.add({ targets: peao.sprite, scaleX: 1.4, scaleY: 1.4, duration: 300, ease: 'Back.easeOut' });
              peao.sprite.setDepth(30); 
          } else {
              this.tweens.add({ targets: peao.sprite, scaleX: 1.0, scaleY: 1.0, duration: 300, ease: 'Power2' });
              peao.sprite.setDepth(10); 
          }
      });
    };
    window.addEventListener('updateTurno', updateTurnoListener);
    updateTurnoListener({ detail: 0 }); 

    const emitirPosicoes = () => {
      const posData = this.peoes.map(p => ({ id: p.id, pos: p.posicaoAtual }));
      window.dispatchEvent(new CustomEvent('updatePositions', { detail: posData }));
    };
    emitirPosicoes();

    const rolarDadoListener = (e) => {
      const passos = e.detail.passos;
      const idJogador = e.detail.jogador; 
      const peaoAtivo = this.peoes[idJogador]; 
      
      const ultimaCasaIndex = this.casasCoords.length - 1;
      let casaFinal = peaoAtivo.posicaoAtual + passos;
      if (casaFinal > ultimaCasaIndex) casaFinal = ultimaCasaIndex; 

      const andarUmPasso = (casaAlvo) => {
        if (casaAlvo > casaFinal) return;

        const destinoX = this.casasCoords[casaAlvo].x + peaoAtivo.offset.x;
        const destinoY = this.casasCoords[casaAlvo].y + peaoAtivo.offset.y;

        this.tweens.add({
          targets: peaoAtivo.sprite,
          x: destinoX,
          y: destinoY,
          duration: 350, 
          ease: 'Sine.easeInOut',
          onComplete: () => {
            peaoAtivo.posicaoAtual = casaAlvo;
            emitirPosicoes(); 
            
            if (casaAlvo === casaFinal) {
              const corDaCasa = this.casasCoords[casaAlvo].tipo;
              if (corDaCasa === 'laranja') {
                window.dispatchEvent(new CustomEvent('abrirMinigame', { detail: { jogador: idJogador } }));
              } else if (corDaCasa === 'verde' || corDaCasa === 'vermelho') {
                window.dispatchEvent(new CustomEvent('abrirEventoCasa', { detail: { jogador: idJogador, tipo: corDaCasa } }));
              } else {
                window.dispatchEvent(new CustomEvent('fimMovimento', { detail: { jogador: idJogador } }));
              }
            } else {
              andarUmPasso(casaAlvo + 1);
            }
          }
        });
      };

      andarUmPasso(peaoAtivo.posicaoAtual + 1);
    };

    const aplicarEfeitoCartaListener = (e) => {
      const { movimentos, jogador } = e.detail;
      const peoesParaMover = [];

      movimentos.forEach(mov => {
        if (mov.passos === 0) return; // Cartas que só afetam segurança não movem a peça

        if (mov.alvo === 'self') {
          peoesParaMover.push({ id: jogador, passos: mov.passos });
        } else if (mov.alvo === 'adversarios') { 
          for(let i=0; i<4; i++) {
            if (i !== jogador) peoesParaMover.push({ id: i, passos: mov.passos }); 
          }
        } else if (mov.alvo === 'todos') {
          for(let i=0; i<4; i++) {
            peoesParaMover.push({ id: i, passos: mov.passos }); 
          }
        }
      });

      if (peoesParaMover.length === 0) {
        window.dispatchEvent(new CustomEvent('fimMovimento', { detail: { jogador: jogador } }));
        return;
      }

      let peoesConcluidos = 0; 
      const ultimaCasaIndex = this.casasCoords.length - 1;

      peoesParaMover.forEach(acao => {
        const peao = this.peoes[acao.id];
        let casaFinal = peao.posicaoAtual + acao.passos;
        
        if (casaFinal > ultimaCasaIndex) casaFinal = ultimaCasaIndex;
        if (casaFinal < 0) casaFinal = 0; 

        if (peao.posicaoAtual === casaFinal) {
          peoesConcluidos++;
          if (peoesConcluidos === peoesParaMover.length) {
              window.dispatchEvent(new CustomEvent('fimMovimento', { detail: { jogador: jogador } }));
          }
          return;
        }

        const direcao = casaFinal > peao.posicaoAtual ? 1 : -1;

        const darPassoDaCarta = (casaAtual) => {
          if (casaAtual === casaFinal) {
            peoesConcluidos++;
            if (peoesConcluidos === peoesParaMover.length) {
                window.dispatchEvent(new CustomEvent('fimMovimento', { detail: { jogador: jogador } }));
            }
            return;
          }

          const proximaCasa = casaAtual + direcao;
          const destinoX = this.casasCoords[proximaCasa].x + peao.offset.x;
          const destinoY = this.casasCoords[proximaCasa].y + peao.offset.y;

          this.tweens.add({
            targets: peao.sprite,
            x: destinoX,
            y: destinoY,
            duration: 350, 
            ease: 'Sine.easeInOut',
            onComplete: () => {
              peao.posicaoAtual = proximaCasa;
              emitirPosicoes(); 
              darPassoDaCarta(proximaCasa); 
            }
          });
        };

        darPassoDaCarta(peao.posicaoAtual);
      });
    };

    window.addEventListener('rolarDado', rolarDadoListener);
    window.addEventListener('aplicarEfeitoCarta', aplicarEfeitoCartaListener);
    
    this.events.on('destroy', () => {
      window.removeEventListener('rolarDado', rolarDadoListener);
      window.removeEventListener('aplicarEfeitoCarta', aplicarEfeitoCartaListener);
      window.removeEventListener('updateTurno', updateTurnoListener);
    });
  }
}