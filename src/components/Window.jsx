import { motion } from 'framer-motion';

export function Window({ title, children, onClose, onFocus, zIndex, defaultPos }) {
  return (
    <motion.div
      className="nexus-window"
      style={{ zIndex, top: defaultPos.y, left: defaultPos.x }}
      drag
      dragMomentum={false}
      onMouseDown={onFocus}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.18 }}
    >
      <div className="window-header">
        <div className="window-controls">
          <button
            className="win-btn win-close"
            onClick={onClose}
            aria-label="Fechar janela"
          />
          <button className="win-btn win-minimize" aria-label="Minimizar" />
          <button className="win-btn win-maximize" aria-label="Maximizar" />
        </div>

        <span className="window-title">{title}</span>
        <div style={{ width: 44 }} />
      </div>

      <div className="window-body">{children}</div>
    </motion.div>
  );
}