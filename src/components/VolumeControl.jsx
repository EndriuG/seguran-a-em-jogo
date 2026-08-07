import React, { useState, useEffect, useRef } from 'react';
import {
  getBGMVolume, setSFXVolume, setBGMVolume, getSFXVolume,
  getIsBGMMuted, getIsSFXMuted, setBGMMuted, setSFXMuted
} from '../audio/audioManager';

export default function VolumeControl() {
  const [isOpen, setIsOpen] = useState(false);
  const [bgmVol, setBgmVol] = useState(getBGMVolume());
  const [sfxVol, setSfxVol] = useState(getSFXVolume());
  const [bgmMuted, setBgmMuted] = useState(getIsBGMMuted());
  const [sfxMuted, setSfxMuted] = useState(getIsSFXMuted());
  const panelRef = useRef(null);

  // Fechar ao clicar fora
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleBGMVolChange = (e) => {
    const val = parseFloat(e.target.value);
    setBgmVol(val);
    setBGMVolume(val);
  };

  const handleSFXVolChange = (e) => {
    const val = parseFloat(e.target.value);
    setSfxVol(val);
    setSFXVolume(val);
  };

  const toggleBGMMute = () => {
    const newVal = !bgmMuted;
    setBgmMuted(newVal);
    setBGMMuted(newVal);
  };

  const toggleSFXMute = () => {
    const newVal = !sfxMuted;
    setSfxMuted(newVal);
    setSFXMuted(newVal);
  };

  // Ícone de volume baseado no estado
  const getVolumeIcon = () => {
    if (bgmMuted && sfxMuted) return '🔇';
    if (bgmMuted || sfxMuted) return '🔉';
    return '🔊';
  };

  return (
    <div ref={panelRef} style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 9000 }}>
      <style>{`
        .vol-ctrl-btn {
          width: 48px; height: 48px;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.25);
          background: rgba(10, 15, 50, 0.85);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          cursor: pointer;
          display: flex; justify-content: center; align-items: center;
          font-size: 22px;
          transition: all 0.25s cubic-bezier(0.25, 1, 0.5, 1);
          box-shadow: 0 4px 15px rgba(0,0,0,0.4);
        }
        .vol-ctrl-btn:hover {
          border-color: #FFB300;
          box-shadow: 0 0 20px rgba(255,179,0,0.3);
          transform: scale(1.1);
        }
        .vol-panel {
          position: absolute;
          top: 58px;
          right: 0;
          width: 260px;
          background: rgba(10, 15, 50, 0.95);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          border: 2px solid rgba(61, 73, 161, 0.5);
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.6);
          animation: volPanelIn 0.2s ease-out;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }
        @keyframes volPanelIn {
          from { opacity: 0; transform: translateY(-10px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .vol-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .vol-label {
          font-size: 13px;
          font-weight: 700;
          color: #aaa;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 6px;
        }
        .vol-mute-btn {
          width: 34px; height: 34px;
          border-radius: 8px;
          border: 1.5px solid rgba(255,255,255,0.15);
          background: rgba(255,255,255,0.05);
          cursor: pointer;
          display: flex; justify-content: center; align-items: center;
          font-size: 16px;
          transition: all 0.2s;
          flex-shrink: 0;
        }
        .vol-mute-btn:hover {
          background: rgba(255,255,255,0.12);
          border-color: rgba(255,255,255,0.3);
        }
        .vol-mute-btn.muted {
          background: rgba(244, 67, 54, 0.15);
          border-color: rgba(244, 67, 54, 0.5);
        }
        .vol-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 6px;
          border-radius: 3px;
          background: rgba(255,255,255,0.1);
          outline: none;
          cursor: pointer;
          flex: 1;
        }
        .vol-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #FFB300;
          cursor: pointer;
          box-shadow: 0 0 8px rgba(255,179,0,0.5);
          transition: transform 0.15s;
        }
        .vol-slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }
        .vol-slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #FFB300;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 8px rgba(255,179,0,0.5);
        }
        .vol-slider.sfx-slider::-webkit-slider-thumb {
          background: #00A8FF;
          box-shadow: 0 0 8px rgba(0,168,255,0.5);
        }
        .vol-slider.sfx-slider::-moz-range-thumb {
          background: #00A8FF;
          box-shadow: 0 0 8px rgba(0,168,255,0.5);
        }
        .vol-value {
          font-size: 13px;
          font-weight: bold;
          color: #fff;
          min-width: 32px;
          text-align: right;
        }
      `}</style>

      {/* Botão flutuante */}
      <button className="vol-ctrl-btn" onClick={() => setIsOpen(!isOpen)} title="Controle de Volume">
        {getVolumeIcon()}
      </button>

      {/* Painel dropdown */}
      {isOpen && (
        <div className="vol-panel">
          <div style={{ fontSize: '15px', fontWeight: '900', color: '#fff', textTransform: 'uppercase', letterSpacing: '1px', textAlign: 'center', paddingBottom: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            🎧 Volume
          </div>

          {/* BGM */}
          <div>
            <div className="vol-label">🎵 Música</div>
            <div className="vol-row">
              <button className={`vol-mute-btn ${bgmMuted ? 'muted' : ''}`} onClick={toggleBGMMute} title={bgmMuted ? 'Ativar Música' : 'Silenciar Música'}>
                {bgmMuted ? '🔇' : '🎵'}
              </button>
              <input
                type="range" min="0" max="1" step="0.01"
                value={bgmMuted ? 0 : bgmVol}
                onChange={handleBGMVolChange}
                className="vol-slider"
                disabled={bgmMuted}
                style={{ opacity: bgmMuted ? 0.3 : 1 }}
              />
              <span className="vol-value" style={{ color: bgmMuted ? '#666' : '#FFB300' }}>
                {bgmMuted ? '0' : Math.round(bgmVol * 100)}
              </span>
            </div>
          </div>

          {/* SFX */}
          <div>
            <div className="vol-label">🔔 Efeitos Sonoros</div>
            <div className="vol-row">
              <button className={`vol-mute-btn ${sfxMuted ? 'muted' : ''}`} onClick={toggleSFXMute} title={sfxMuted ? 'Ativar Efeitos' : 'Silenciar Efeitos'}>
                {sfxMuted ? '🔇' : '🔔'}
              </button>
              <input
                type="range" min="0" max="1" step="0.01"
                value={sfxMuted ? 0 : sfxVol}
                onChange={handleSFXVolChange}
                className="vol-slider sfx-slider"
                disabled={sfxMuted}
                style={{ opacity: sfxMuted ? 0.3 : 1 }}
              />
              <span className="vol-value" style={{ color: sfxMuted ? '#666' : '#00A8FF' }}>
                {sfxMuted ? '0' : Math.round(sfxVol * 100)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
