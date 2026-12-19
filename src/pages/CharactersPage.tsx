import { useCharacters } from '../hooks/useCharacters';
import { SearchInput } from '../components/SearchInput';
import { CharacterList } from '../components/CharacterList';
import { Pagination } from '../components/Pagination';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { useEffect } from 'react';
import { Outlet, useSearchParams } from 'react-router-dom';

export function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawPage = searchParams.get('page');
  const parsedPage = rawPage === null ? 1 : Number(rawPage);
  const page = Number.isInteger(parsedPage) && parsedPage >= 1 ? parsedPage : 1;
  const search = searchParams.get('search') ?? '';

  const { data, loading, error } = useCharacters(page, search);
  const pages = data?.info.pages ?? 0;
  const results = data?.results ?? [];

  const updateParams = (updates: Record<string, string | null>, replace = false) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(updates)) {
          if (value === null) next.delete(key);
          else next.set(key, value);
        }
        return next;
      },
      { replace },
    );
  };

  useEffect(() => {
    if (loading || error) return;

    if (pages > 0 && page > pages) {
      updateParams({ page: String(pages) }, true);
    } else if (results.length === 0 && page > 1) {
      updateParams({ page: '1' }, true);
    }
  }, [loading, error, pages, page, results.length]);

  const handlePageChange = (nextPage: number) => {
    updateParams({ page: String(nextPage) });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, padding: 16 }}>
      <SearchInput />

      <div style={{ display: 'flex', gap: 32 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {loading && <LoadingSpinner />}

          {!loading && error && <ErrorMessage message={error.message} />}

          {!loading && !error && results.length === 0 && <output>Ничего не найдено</output>}

          {!loading && !error && results.length > 0 && (
            <>
              <CharacterList characters={results} page={page} search={search} />
              {pages > 1 && (
                <Pagination page={page} pages={pages} onPageChange={handlePageChange} />
              )}
            </>
          )}
        </div>

        <div style={{ flex: 1, minWidth: 240 }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
