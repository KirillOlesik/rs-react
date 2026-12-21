import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useCharacter } from '../hooks/useCharacter';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

export function CharacterDetail() {
  const { id } = useParams();
  const { search } = useLocation();
  const navigate = useNavigate();
  const characterId = id === undefined ? undefined : Number(id);
  const { data, loading, error, retry } = useCharacter(characterId);

  const handleClose = () => {
    navigate({ pathname: '/', search });
  };

  return (
    <section aria-label="Детали персонажа" className="detail-panel">
      <button type="button" onClick={handleClose}>
        Закрыть
      </button>

      {loading && <LoadingSpinner />}
      {!loading && error && <ErrorMessage message={error.message} onRetry={retry} />}
      {!loading && !error && !data && <output>Персонаж не найден</output>}

      {!loading && !error && data && (
        <>
          <img src={data.image} alt={data.name} />
          <h2>{data.name}</h2>
          <dl className="detail-facts">
            <div>
              <dt>Status</dt>
              <dd>{data.status || '—'}</dd>
            </div>
            <div>
              <dt>Species</dt>
              <dd>{data.species || '—'}</dd>
            </div>
            <div>
              <dt>Gender</dt>
              <dd>{data.gender ?? '—'}</dd>
            </div>
            <div>
              <dt>Origin</dt>
              <dd>{data.origin?.name ?? '—'}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{data.location?.name ?? '—'}</dd>
            </div>
            <div>
              <dt>Episodes</dt>
              <dd>{data.episode?.length ?? 0}</dd>
            </div>
          </dl>
        </>
      )}
    </section>
  );
}
