import { Link } from 'react-router-dom';
import type { Character } from '../types/character';

export function CharacterCard({
  character,
  page,
  search,
}: {
  character: Character;
  page: number;
  search: string;
}) {
  const params = new URLSearchParams();
  params.set('page', String(page));
  if (search) {
    params.set('search', search);
  }

  return (
    <article>
      <Link
        to={`/character/${character.id}?${params}`}
        style={{ textDecoration: 'none', color: 'inherit' }}
      >
        <img src={character.image} alt={character.name} width="200" height="200" />
        <h3>{character.name}</h3>
        <p>
          {character.status} &middot; {character.species}
        </p>
      </Link>
    </article>
  );
}
