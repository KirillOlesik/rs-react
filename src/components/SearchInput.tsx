import { useSearchParams } from 'react-router-dom';

export function SearchInput() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextSearch = event.target.value.trim();
    const params = new URLSearchParams(searchParams);
    params.set('page', '1');
    if (nextSearch) {
      params.set('search', nextSearch);
    } else {
      params.delete('search');
    }
    setSearchParams(params);
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <label htmlFor="character-search">Поиск персонажей</label>
      <input
        id="character-search"
        type="search"
        value={search}
        onChange={handleChange}
        placeholder="Имя персонажа"
      />
    </div>
  );
}
