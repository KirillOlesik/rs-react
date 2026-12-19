import type { Character } from '../types/character';
import { CharacterCard } from './CharacterCard';

export function CharacterList({
  characters,
  page,
  search,
}: {
  characters: Character[];
  page: number;
  search: string;
}) {
  return (
    <ul>
      {characters.map((character) => (
        <li key={character.id}>
          <CharacterCard character={character} page={page} search={search} />
        </li>
      ))}
    </ul>
  );
}
