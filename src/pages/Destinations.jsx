import { useSearchParams } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync.js';
import { getDestinations } from '../services/restApi.js';
import DestinationCard from '../components/DestinationCard.jsx';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Destinations() {
  const { data, loading, error, retry } = useAsync(getDestinations, []);
  const [params, setParams] = useSearchParams();
  const pais = params.get('pais') || '';

  const paises = data ? [...new Set(data.map((d) => d.pais))] : [];
  const visibles = data ? data.filter((d) => !pais || d.pais === pais) : [];

  return (
    <section>
      <h1>Destinos</h1>
      {loading && <Loader text="Cargando destinos (REST)..." />}
      {error && <ErrorMessage error={error} onRetry={retry} />}
      {data && (
        <>
          <label className="filter">
            País:{' '}
            <select value={pais} onChange={(e) => setParams(e.target.value ? { pais: e.target.value } : {})}>
              <option value="">Todos</option>
              {paises.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </label>
          {visibles.length === 0 ? (
            <EmptyState>No hay destinos para ese filtro.</EmptyState>
          ) : (
            <div className="grid">
              {visibles.map((d) => <DestinationCard key={d.id} destino={d} />)}
            </div>
          )}
        </>
      )}
    </section>
  );
}
