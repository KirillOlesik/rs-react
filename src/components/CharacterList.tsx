import type { Character } from '../types/character';
import { CharacterCard } from './CharacterCard';

type Props = {
  characters: Character[];
  page: number;
  search: string;
  selectedId?: string;
};

export function CharacterList({ characters, page, search, selectedId }: Props) {
  return (
    <ul>
      {characters.map((character) => (
        <li key={character.id}>
          <CharacterCard
            character={character}
            page={page}
            search={search}
            selected={selectedId === String(character.id)}
          />
        </li>
      ))}
    </ul>
  );
}
