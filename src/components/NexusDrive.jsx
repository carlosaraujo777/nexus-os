import React, { useState, useEffect } from 'react';

export default function NexusDrive({ onClose }) {
  const [gear, setGear] = useState('P'); // P, R, N, D
  const [speed, setSpeed] = useState(0);
  const [temp, setTemp] = useState(21);
  const [lightsOn, setLightsOn] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [pedal, setPedal] = useState(null); // 'accel' | 'brake' | null

  // Reduz a velocidade aos poucos se o carro entrar em P ou N
  useEffect(() => {
    if ((gear === 'P' || gear === 'N') && speed > 0) {
      const timer = setInterval(() => {
        setSpeed((prev) => Math.max(0, prev - 4));
      }, 60);
      return () => clearInterval(timer);
    }
  }, [gear, speed]);

  // Acelera ou freia continuamente enquanto segura o botão
  useEffect(() => {
    if (!pedal) return;

    const timer = setInterval(() => {
      if (pedal === 'accel') {
        setGear((currentGear) => {
          if (currentGear === 'P' || currentGear === 'N') return 'D';
          return currentGear;
        });

        setSpeed((prev) => {
          const maxSpeed = gear === 'R' ? 25 : 180;
          return Math.min(maxSpeed, prev + 3);
        });
      }

      if (pedal === 'brake') {
        setSpeed((prev) => Math.max(0, prev - 5));
      }
    }, 50);

    return () => clearInterval(timer);
  }, [pedal, gear]);

  const handleGearChange = (newGear) => {
    setGear(newGear);
    if (newGear === 'R' && speed > 25) {
      setSpeed(12);
    }
  };

  return (
    <div style={styles.container}>
      {/* Barra Superior */}
      <div style={styles.topBar}>
        <div style={styles.brand}>NEXUS // DRIVE OS</div>
        <div style={styles.statusInfo}>
          <span>🔋 88% (440 km)</span>
          <span>🌡️ 28°C Cuiabá</span>
          {onClose && (
            <button onClick={onClose} style={styles.exitBtn}>
              Voltar ao Desktop ✖
            </button>
          )}
        </div>
      </div>

      {/* Área Principal Dividida */}
      <div style={styles.mainGrid}>
        {/* Lado Esquerdo: Status do Carro */}
        <div style={styles.leftPanel}>
          {/* Seletor de Marchas */}
          <div style={styles.gearBox}>
            {['P', 'R', 'N', 'D'].map((g) => (
              <button
                key={g}
                onClick={() => handleGearChange(g)}
                style={{
                  ...styles.gearBtn,
                  color: gear === g ? '#38bdf8' : '#64748b',
                  borderBottom: gear === g ? '2px solid #38bdf8' : '2px solid transparent',
                }}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Velocímetro */}
          <div style={styles.speedBox}>
            <span style={styles.speedNumber}>{speed}</span>
            <span style={styles.speedUnit}>KM/H</span>
          </div>

          {/* Controles de Acelerar e Frear */}
          <div style={styles.pedalControls}>
            <button
              onMouseDown={() => setPedal('brake')}
              onMouseUp={() => setPedal(null)}
              onMouseLeave={() => setPedal(null)}
              onTouchStart={() => setPedal('brake')}
              onTouchEnd={() => setPedal(null)}
              style={styles.brakeBtn}
            >
              🛑 Frear (Segure)
            </button>
            <button
              onMouseDown={() => setPedal('accel')}
              onMouseUp={() => setPedal(null)}
              onMouseLeave={() => setPedal(null)}
              onTouchStart={() => setPedal('accel')}
              onTouchEnd={() => setPedal(null)}
              style={styles.accelBtn}
            >
              ⚡ Acelerar (Segure)
            </button>
          </div>

          {/* Botão de Farol */}
          <button
            onClick={() => setLightsOn(!lightsOn)}
            style={{
              ...styles.actionBtn,
              background: lightsOn ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255,255,255,0.05)',
              borderColor: lightsOn ? '#38bdf8' : 'rgba(255,255,255,0.1)',
            }}
          >
            💡 Faróis: {lightsOn ? 'LIGADOS' : 'DESLIGADOS'}
          </button>
        </div>

        {/* Lado Direito: Mapa + Música */}
        <div style={styles.rightPanel}>
          {/* Mapa / GPS */}
          <div style={styles.mapCard}>
            <div style={styles.mapOverlay}>
              <span style={styles.mapBadge}>📍 Navegação Ativa</span>
              <h3 style={{ margin: '8px 0 4px', color: '#fff' }}>Av. do CPA → Centro</h3>
              <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.9rem' }}>
                Chegada prevista: 12 min • Sem trânsito
              </p>
            </div>
          </div>

          {/* Player de Música */}
          <div style={styles.musicCard}>
            <div>
              <div style={{ fontSize: '0.8rem', color: '#38bdf8' }}>TOCANDO AGORA</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#fff' }}>
                Midnight City (Synthwave)
              </div>
              <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>NEXUS Radio 📻</div>
            </div>
            <button onClick={() => setIsPlaying(!isPlaying)} style={styles.playBtn}>
              {isPlaying ? '⏸️' : '▶️'}
            </button>
          </div>
        </div>
      </div>

      {/* Barra Inferior (Clima / Ar-condicionado) */}
      <div style={styles.bottomBar}>
        <div style={styles.climateControl}>
          <button onClick={() => setTemp(temp - 1)} style={styles.tempBtn}>➖</button>
          <span style={styles.tempDisplay}>❄️ {temp}°C</span>
          <button onClick={() => setTemp(temp + 1)} style={styles.tempBtn}>➕</button>
        </div>
        <div style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
          🔊 Som: 65% &nbsp;|&nbsp; 🔒 Portas Travadas
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: '100%',
    minHeight: '100vh',
    background: 'radial-gradient(circle at top right, #0f172a, #020617)',
    color: '#e2e8f0',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '20px',
    boxSizing: 'border-box',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    paddingBottom: '12px',
  },
  brand: {
    fontWeight: 'bold',
    letterSpacing: '2px',
    color: '#38bdf8',
  },
  statusInfo: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
    fontSize: '0.9rem',
  },
  exitBtn: {
    background: 'rgba(239, 68, 68, 0.2)',
    color: '#fca5a5',
    border: '1px solid rgba(239, 68, 68, 0.4)',
    padding: '6px 12px',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 1.5fr',
    gap: '20px',
    flex: 1,
    margin: '20px 0',
  },
  leftPanel: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '20px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
  },
  gearBox: {
    display: 'flex',
    gap: '20px',
  },
  gearBtn: {
    background: 'none',
    border: 'none',
    fontSize: '1.3rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    padding: '4px 8px',
  },
  speedBox: {
    textAlign: 'center',
  },
  speedNumber: {
    fontSize: '4.2rem',
    fontWeight: '800',
    color: '#fff',
    display: 'block',
    lineHeight: 1,
  },
  speedUnit: {
    fontSize: '0.85rem',
    color: '#64748b',
    letterSpacing: '2px',
  },
  pedalControls: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px',
    width: '100%',
  },
  brakeBtn: {
    padding: '10px',
    borderRadius: '12px',
    border: '1px solid rgba(248, 113, 113, 0.4)',
    background: 'rgba(239, 68, 68, 0.15)',
    color: '#fecaca',
    fontWeight: '600',
    cursor: 'pointer',
  },
  accelBtn: {
    padding: '10px',
    borderRadius: '12px',
    border: '1px solid rgba(56, 189, 248, 0.5)',
    background: 'rgba(56, 189, 248, 0.2)',
    color: '#e0f2fe',
    fontWeight: '600',
    cursor: 'pointer',
  },
  carVisual: {
    position: 'relative',
    textAlign: 'center',
  },
  carGlow: {
    position: 'absolute',
    top: '-10px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '90px',
    height: '30px',
    background: '#38bdf8',
    filter: 'blur(25px)',
    transition: 'opacity 0.3s',
  },
  autopilotText: {
    fontSize: '0.85rem',
    color: '#94a3b8',
    marginTop: '6px',
    marginBottom: 0,
  },
  actionBtn: {
    width: '100%',
    padding: '12px',
    borderRadius: '12px',
    border: '1px solid',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: '600',
  },
  rightPanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  mapCard: {
    flex: 1,
    background: 'linear-gradient(135deg, rgba(15,23,42,0.9), rgba(30,41,59,0.7))',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '20px',
    padding: '24px',
    display: 'flex',
    alignItems: 'flex-end',
  },
  mapBadge: {
    background: 'rgba(56, 189, 248, 0.2)',
    color: '#38bdf8',
    padding: '4px 10px',
    borderRadius: '20px',
    fontSize: '0.8rem',
  },
  musicCard: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '20px',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  playBtn: {
    fontSize: '1.8rem',
    background: 'rgba(56, 189, 248, 0.15)',
    border: '1px solid #38bdf8',
    borderRadius: '50%',
    width: '54px',
    height: '54px',
    cursor: 'pointer',
  },
  bottomBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'rgba(255,255,255,0.03)',
    padding: '12px 24px',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.08)',
  },
  climateControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  tempBtn: {
    background: 'rgba(255,255,255,0.1)',
    border: 'none',
    color: '#fff',
    borderRadius: '8px',
    padding: '6px 12px',
    cursor: 'pointer',
  },
  tempDisplay: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#fff',
  },
};