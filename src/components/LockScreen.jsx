import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronUp, Lock, MapPin } from 'lucide-react';
import { COUNTRY_LANDMARKS } from './countryLandmarks';

export function LockScreen({ onUnlock, selectedCountryId, onSelectCountry }) {
  const [now, setNow] = useState(() => new Date());
  const [dragOffsetY, setDragOffsetY] = useState(0);

  const activeCountry =
    COUNTRY_LANDMARKS.find((item) => item.id === selectedCountryId) ||
    COUNTRY_LANDMARKS[0];

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');

  const formattedDate = now.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
  });

  const handleDragEnd = (_, info) => {
    if (info.offset.y < -110 || info.velocity.y < -450) {
      onUnlock();
    } else {
      setDragOffsetY(0);
    }
  };

  const progress = Math.min(1, Math.max(0, -dragOffsetY / 160));

  return (
    <motion.section
      className="lockscreen-overlay"
style={{
        backgroundColor: '#090d16',
        backgroundImage: `
          radial-gradient(circle at 26% 32%, ${activeCountry.skylineTint} 0%, transparent 46%),
          radial-gradient(circle at 76% 38%, ${activeCountry.accentTint} 0%, transparent 48%),
          linear-gradient(to bottom, rgba(9, 13, 22, 0.34), rgba(9, 13, 22, 0.16) 45%, rgba(9, 13, 22, 0.52)),
          url(${activeCountry.image}),
          ${activeCountry.bgGradient}
        `,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
      initial={{ y: 0, opacity: 1 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: '-100%', opacity: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 28 }}
      drag="y"
      dragConstraints={{ top: -320, bottom: 0 }}
      dragElastic={0.25}
      onDrag={(_, info) => setDragOffsetY(info.offset.y)}
      onDragEnd={handleDragEnd}
      aria-label="Tela de bloqueio NEXUS"
    >
      <div
        className="lockscreen-glass-tint"
        style={{
          backdropFilter: `blur(${Math.round(progress * 10)}px) saturate(130%)`,
        }}
      />

      <div className="lockscreen-top-bar">
        <span className="lockscreen-badge">
          <Lock size={13} />
          <span>NEXUS LOCK</span>
        </span>

        <div
          className="lockscreen-country-pills"
          onPointerDown={(e) => e.stopPropagation()}
        >
          {COUNTRY_LANDMARKS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`lockscreen-country-btn ${
                item.id === activeCountry.id ? 'active' : ''
              }`}
              onClick={() => onSelectCountry(item.id)}
            >
              <span>{item.flag}</span>
              <span>{item.country}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="lockscreen-clock-box">
        <p className="lockscreen-date">{formattedDate}</p>
        <div className="lockscreen-time">
          <span>{hours}</span>
          <span className="lockscreen-colon">:</span>
          <span>{minutes}</span>
        </div>

        <div className="lockscreen-landmark-tag">
          <MapPin size={14} />
          <span>
            {activeCountry.landmark} • {activeCountry.country}
          </span>
        </div>
      </div>

      <div className="lockscreen-bottom">
        <button
          type="button"
          className="lockscreen-swipe-hint"
          onClick={onUnlock}
        >
          <ChevronUp size={18} className="lockscreen-arrow" />
          <span>Arraste para cima para entrar</span>
        </button>
      </div>
    </motion.section>
  );
}