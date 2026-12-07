export default function ErrorMessage({ error, onRetry }) {
  return (
    <div className="error" role="alert">
      <p>⚠️ {error?.message || 'Ocurrió un error'}</p>
      {onRetry && <button onClick={onRetry}>Reintentar</button>}
    </div>
  );
}
