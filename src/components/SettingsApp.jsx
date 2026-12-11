import { Palette, Eye, RotateCcw } from 'lucide-react';

const THEMES = [
  { id: 'ocean', name: 'Oceano & Neon' },
  { id: 'aurora', name: 'Aurora Roxa' },
  { id: 'emerald', name: 'Esmeralda' },
];

export function SettingsApp({
  theme,
  onChangeTheme,
  showWatermark,
  onToggleWatermark,
  onReset,
}) {
  return (
    <div className="settings-container">
      {/* Seção de temas */}
      <div className="settings-section">
        <div className="settings-label">
          <Palette size={15} className="settings-icon" />
          <span>Iluminação do Desktop</span>
        </div>

        <div className="settings-themes">
          {THEMES.map((item) => (
            <button
              key={item.id}
              className={`settings-theme-btn ${theme === item.id ? 'active' : ''}`}
              onClick={() => onChangeTheme(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      {/* Seção de marca d'água */}
      <div className="settings-section">
        <div className="settings-row">
          <div className="settings-label">
            <Eye size={15} className="settings-icon" />
            <span>Mostrar marca d'água NEXUS</span>
          </div>

          <button
            className={`settings-toggle ${showWatermark ? 'on' : ''}`}
            onClick={onToggleWatermark}
            aria-label="Alternar marca d'água"
          >
            <span className="settings-toggle-thumb" />
          </button>
        </div>
      </div>

      {/* Reset rápido */}
      <div className="settings-footer">
        <button className="settings-reset-btn" onClick={onReset}>
          <RotateCcw size={14} />
          <span>Restaurar padrão</span>
        </button>
      </div>
    </div>
  );
}