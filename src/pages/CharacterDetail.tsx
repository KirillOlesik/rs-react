import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useCharacter } from '../hooks/useCharacter';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

export function CharacterDetail() {
  const { id } = useParams();
  const { search } = useLocation();
  const navigate = useNavigate();

  const characterId = id !== undefined ? Number(id) : undefined;
  const { data, loading, error } = useCharacter(characterId);

  const handleClose = () => {
    navigate({ pathname: '/', search });
  };

  return (
    <section
      aria-label="Детали персонажа"
      style={{
        border: '1px solid #ddd',
        borderRadius: 8,
        padding: 16,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <button type="button" onClick={handleClose}>
        Закрыть
      </button>

      {loading && <LoadingSpinner />}

      {!loading && error && <ErrorMessage message={error.message} />}

      {!loading && !error && !data && <output>Персонаж не найден</output>}

      {!loading && !error && data && (
        <>
          <img
            src={data.image}
            alt={data.name}
            width={200}
            height={200}
            style={{ borderRadius: 8 }}
          />
          <h2 style={{ margin: 0 }}>{data.name}</h2>
          <p style={{ margin: 0 }}>
            {data.status} &middot; {data.species}
          </p>
        </>
      )}
    </section>
  );
}
