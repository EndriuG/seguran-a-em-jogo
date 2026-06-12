import * as Phaser from 'phaser';
import BoardScene from './scenes/BoardScene';

const config = {
  type: Phaser.AUTO,
  backgroundColor: '#2e377f', 
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 1160,  // <-- Largura milimetricamente ajustada para não cortar nem sobrar
    height: 750,  // <-- Altura exata da base ao topo do tabuleiro
    parent: 'game-container',
  },
  scene: [BoardScene],
};

export default config;