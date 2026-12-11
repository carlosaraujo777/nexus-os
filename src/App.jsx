import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Terminal,
  Folder,
  Music,
  Activity,
  Settings,
  StickyNote,
} from 'lucide-react';
import { LockScreen } from './components/LockScreen';
import { NotesApp } from './components/NotesApp';
import { SettingsApp } from './components/SettingsApp';
import { SystemMonitorApp } from './components/SystemMonitorApp';
import { ExplorerApp } from './components/ExplorerApp';
import { MusicPlayerApp } from './components/MusicPlayerApp';
import { TerminalApp } from './components/TerminalApp';
import { Window } from './components/window.jsx';
import NexusDrive from './components/NexusDrive';
import './index.css';

const APPS = [
  { id: 'terminal', name: 'Terminal', icon: Terminal },
  { id: 'explorer', name: 'Explorer', icon: Folder },
  { id: 'music', name: 'Music Player', icon: Music },
  { id: 'monitor', name: 'System Monitor', icon: Activity },
  { id: 'settings', name: 'Settings', icon: Settings },
  { id: 'notes', name: 'Notas', icon: StickyNote, defaultPos: { x: 180, y: 120 } },
];

const COUNTRY_INFO = {
  brazil: { name: 'Brasil', flag: '🇧🇷' },
  usa: { name: 'EUA', flag: '🇺🇸' },
  france: { name: 'França', flag: '🇫🇷' },
  japan: { name: 'Japão', flag: '🇯🇵' },
  egypt: { name: 'Egito', flag: '🇪🇬' },
  england: { name: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
};

function App() {
  const [time, setTime] = useState(new Date());
  const [openApps, setOpenApps] = useState([]);
  const [topZ, setTopZ] = useState(10);
  const [theme, setTheme] = useState('ocean');
  const [showWatermark, setShowWatermark] = useState(true);
  const [isLocked, setIsLocked] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState('brazil');
  const [carMode, setCarMode] = useState(false);

  const currentCountry = COUNTRY_INFO[selectedCountry] || COUNTRY_INFO.brazil;

  // Controle da Tela Holográfica 3D
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleResetSettings = () => {
    setTheme('ocean');
    setShowWatermark(true);
  };

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (carMode) {
    return <NexusDrive onClose={() => setCarMode(false)} />;
  }

  const formattedTime = time.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const openApp = (app) => {
    const alreadyOpen = openApps.find((item) => item.id === app.id);
    const nextZ = topZ + 1;
    setTopZ(nextZ);

    if (alreadyOpen) {
      setOpenApps((prev) =>
        prev.map((item) => (item.id === app.id ? { ...item, zIndex: nextZ } : item))
      );
      return;
    }

    const offset = openApps.length * 28;
    setOpenApps((prev) => [
      ...prev,
      {
        ...app,
        zIndex: nextZ,
        defaultPos: { x: 140 + offset, y: 80 + offset },
      },
    ]);
  };

  const closeApp = (id) => {
    setOpenApps((prev) => prev.filter((item) => item.id !== id));
  };

  const focusApp = (id) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setOpenApps((prev) =>
      prev.map((item) => (item.id === id ? { ...item, zIndex: nextZ } : item))
    );
  };

  return (
    <div
      className={`nexus-desktop theme-${theme}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px', overflow: 'hidden' }}
    >
      <AnimatePresence>
        {isLocked && (
          <LockScreen
            selectedCountryId={selectedCountry}
            onSelectCountry={setSelectedCountry}
            onUnlock={() => setIsLocked(false)}
          />
        )}
      </AnimatePresence>

      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* BARRA SUPERIOR */}
        <header className="topbar">
          <div className="topbar-left">
            <span className="brand-title"> NEXUS</span>
          </div>

          <div
            className="topbar-right"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              flexShrink: 0,
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ fontSize: '0.85rem', opacity: 0.92 }}>
              {currentCountry.flag} {currentCountry.name}
            </span>

            <button
              type="button"
              onClick={() => setCarMode(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(56, 189, 248, 0.2)',
                color: '#38bdf8',
                border: '1px solid rgba(56, 189, 248, 0.45)',
                borderRadius: '6px',
                padding: '3px 10px',
                fontSize: '0.8rem',
                cursor: 'pointer',
                fontWeight: '600',
                flexShrink: 0,
              }}
            >
              <span>🚗</span>
              <span>Modo Carro</span>
            </button>

            <span>{formattedTime}</span>
          </div>
        </header>

        {/* ÁREA DE TRABALHO */}
        <main className="desktop-workspace" style={{ position: 'relative' }}>
          {showWatermark && (
            <div className="desktop-watermark" style={{ transform: 'translateZ(30px)' }}>
              <h1>NEXUS</h1>
              <p>DIGITAL EXPERIENCE • {currentCountry.flag} {currentCountry.name.toUpperCase()}</p>
            </div>
          )}

          <AnimatePresence>
            {openApps.map((app) => (
              <Window
                key={app.id}
                title={app.name}
                zIndex={app.zIndex}
                defaultPos={app.defaultPos}
                onClose={() => closeApp(app.id)}
                onFocus={() => focusApp(app.id)}
              >
                {app.id === 'terminal' ? (
                  <TerminalApp />
                ) : app.id === 'music' ? (
                  <MusicPlayerApp />
                ) : app.id === 'explorer' ? (
                  <ExplorerApp />
                ) : app.id === 'monitor' ? (
                  <SystemMonitorApp openAppsCount={openApps.length} />
                ) : app.id === 'settings' ? (
                  <SettingsApp
                    theme={theme}
                    onChangeTheme={setTheme}
                    showWatermark={showWatermark}
                    onToggleWatermark={() => setShowWatermark((prev) => !prev)}
                    onReset={handleResetSettings}
                  />
                ) : app.id === 'notes' ? (
                  <NotesApp />
                ) : app.id === 'nexusdrive' ? (
                  <NexusDrive />
                ) : null}
              </Window>
            ))}
          </AnimatePresence>
        </main>

        {/* DOCK INFERIOR */}
        <div className="dock-container">
          <nav className="dock" aria-label="Dock de aplicativos">
            {APPS.map((app) => {
              const Icon = app.icon;
              return (
                <motion.button
                  key={app.id}
                  className="dock-item"
                  title={app.name}
                  onClick={() => openApp(app)}
                  whileHover={{ scale: 1.25, y: -8 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <Icon size={22} strokeWidth={1.8} />
                </motion.button>
              );
            })}
          </nav>
        </div>
      </motion.div>
    </div>
  );
}

export default App;