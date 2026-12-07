import Loader from './Loader.jsx';
import ErrorMessage from './ErrorMessage.jsx';
import EmptyState from './EmptyState.jsx';

// Maneja los 3 estados (cargando / error / vacío) y pinta la lista con `renderItem`.
export default function ResultList({ query, renderItem, emptyText, loadingText }) {
  const { data, loading, error, retry } = query;
  if (loading) return <Loader text={loadingText} />;
  if (error) return <ErrorMessage error={error} onRetry={retry} />;
  if (!data || data.length === 0) return <EmptyState>{emptyText}</EmptyState>;
  return <div className="grid">{data.map(renderItem)}</div>;
}
