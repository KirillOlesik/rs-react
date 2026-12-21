import { useSearchParams } from 'react-router-dom';

export function SearchInput() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set('search', value);
      else next.delete('search');
      next.set('page', '1');
      return next;
    });
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <label htmlFor="character-search">Поиск персонажей</label>
      <input
        id="character-search"
        type="search"
        placeholder="Имя персонажа"
        value={search}
        onChange={handleChange}
      />
    </div>
  );
}
