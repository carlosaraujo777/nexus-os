import { useState, useEffect } from 'react';
import { Cpu, HardDrive, Gauge, Layers } from 'lucide-react';

export function SystemMonitorApp({ openAppsCount = 0 }) {
  const [metrics, setMetrics] = useState({
    cpu: 24,
    memory: 48,
    render: 36,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics({
        cpu: Math.min(92, Math.max(12, Math.floor(Math.random() * 28) + 16)),
        memory: Math.min(88, Math.max(30, Math.floor(Math.random() * 18) + 40 + openAppsCount * 4)),
        render: Math.min(95, Math.max(18, Math.floor(Math.random() * 26) + 24)),
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [openAppsCount]);

  return (
    <div className="monitor-container">
      <div className="monitor-top-badge">
        <Layers size={15} />
        <span>Janelas abertas agora: <strong>{openAppsCount}</strong></span>
      </div>

      <div className="monitor-list">
        <div className="monitor-card">
          <div className="monitor-header">
            <span className="monitor-label">
              <Cpu size={16} className="monitor-icon-cpu" />
              CPU Engine
            </span>
            <span className="monitor-value">{metrics.cpu}%</span>
          </div>
          <div className="monitor-track">
            <div
              className="monitor-fill cpu"
              style={{ width: `${metrics.cpu}%` }}
            />
          </div>
        </div>

        <div className="monitor-card">
          <div className="monitor-header">
            <span className="monitor-label">
              <HardDrive size={16} className="monitor-icon-mem" />
              Memória Glass
            </span>
            <span className="monitor-value">{metrics.memory}%</span>
          </div>
          <div className="monitor-track">
            <div
              className="monitor-fill mem"
              style={{ width: `${metrics.memory}%` }}
            />
          </div>
        </div>

        <div className="monitor-card">
          <div className="monitor-header">
            <span className="monitor-label">
              <Gauge size={16} className="monitor-icon-gpu" />
              Compositor 60fps
            </span>
            <span className="monitor-value">{metrics.render}%</span>
          </div>
          <div className="monitor-track">
            <div
              className="monitor-fill gpu"
              style={{ width: `${metrics.render}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}