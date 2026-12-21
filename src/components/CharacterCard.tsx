import { Link } from 'react-router-dom';
import type { Character } from '../types/character';

type Props = {
  character: Character;
  page: number;
  search: string;
  selected?: boolean;
};

export function CharacterCard({ character, page, search, selected }: Props) {
  const params = new URLSearchParams({ page: String(page) });
  if (search) params.set('search', search);

  return (
    <article>
      <Link
        to={`/character/${character.id}?${params.toString()}`}
        className={selected ? 'active' : undefined}
      >
        <img src={character.image} alt={character.name} width={190} height={190} />
        <h3>{character.name}</h3>
        <p>
          {character.status} · {character.species}
        </p>
      </Link>
    </article>
  );
}
