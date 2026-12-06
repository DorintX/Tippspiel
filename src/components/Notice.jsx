// Hinweisbox für Erfolg, Fehler oder Infos.
export default function Notice({ type = 'info', children }) {
   if (!children || (Array.isArray(children) && !children.some(Boolean))) return null;
  return (
    <div className={`notice notice--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  );
}
