import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';

const TRACKS = [
  {
    title: 'Midnight Glass',
    artist: 'NEXUS Synth',
    duration: '03:24',
    notes: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63],
    wave: 'sine',
    tempo: 360,
  },
  {
    title: 'Neon Horizon',
    artist: 'Pulse Lab',
    duration: '02:58',
    notes: [220.0, 277.18, 329.63, 440.0, 329.63, 277.18],
    wave: 'triangle',
    tempo: 280,
  },
  {
    title: 'Deep Focus',
    artist: 'Ambient Core',
    duration: '04:12',
    notes: [196.0, 246.94, 293.66, 392.0, 293.66, 246.94],
    wave: 'sine',
    tempo: 480,
  },
];

export function MusicPlayerApp() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [bars, setBars] = useState([20, 45, 70, 35, 85, 50, 65, 30, 75, 40]);

  const audioCtxRef = useRef(null);
  const stepRef = useRef(0);

  const currentTrack = TRACKS[trackIndex];

  const playTone = (freq, type, durationMs) => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + durationMs / 1000);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000);
  };

  // Animação das barras
  useEffect(() => {
    if (!isPlaying) return;

    const barInterval = setInterval(() => {
      setBars((prev) => prev.map(() => Math.floor(Math.random() * 85) + 15));
    }, 180);

    return () => clearInterval(barInterval);
  }, [isPlaying]);

  // Som da faixa atual
  useEffect(() => {
    if (!isPlaying) return;

    stepRef.current = 0;
    const playStep = () => {
      const note = currentTrack.notes[stepRef.current % currentTrack.notes.length];
      playTone(note, currentTrack.wave, currentTrack.tempo * 0.9);
      stepRef.current += 1;
    };

    playStep();
    const soundInterval = setInterval(playStep, currentTrack.tempo);

    return () => clearInterval(soundInterval);
  }, [isPlaying, trackIndex, currentTrack]);

  // Fecha o contexto de áudio ao desmontar o componente
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, []);

  const nextTrack = () => {
    setTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  return (
    <div className="music-container">
      <div className="music-info">
        <div className="music-cover">🎵</div>
        <div>
          <h3 className="music-title">{currentTrack.title}</h3>
          <p className="music-artist">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Visualizador animado */}
      <div className="music-visualizer">
        {bars.map((height, i) => (
          <div
            key={i}
            className="music-bar"
            style={{
              height: isPlaying ? `${height}%` : '15%',
              opacity: isPlaying ? 1 : 0.35,
            }}
          />
        ))}
      </div>

      {/* Controles */}
      <div className="music-controls">
        <button className="music-btn" onClick={prevTrack} aria-label="Anterior">
          <SkipBack size={18} />
        </button>

        <button
          className="music-btn music-play"
          onClick={() => setIsPlaying(!isPlaying)}
          aria-label={isPlaying ? 'Pausar' : 'Tocar'}
        >
          {isPlaying ? <Pause size={20} /> : <Play size={20} />}
        </button>

        <button className="music-btn" onClick={nextTrack} aria-label="Próxima">
          <SkipForward size={18} />
        </button>
      </div>

      <div className="music-footer">
        <Volume2 size={14} />
        <span>Sintetizador ativo • {currentTrack.duration}</span>
      </div>
    </div>
  );
}