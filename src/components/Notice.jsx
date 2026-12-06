// Hinweisbox für Erfolg, Fehler oder Infos.
export default function Notice({ type = 'info', children }) {
  // Nichts anzeigen, wenn es keinen Inhalt gibt (auch nicht bei [null, false])
  if (!children || (Array.isArray(children) && !children.some(Boolean))) return null;
  return (
    <div className={`notice notice--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  );
}
