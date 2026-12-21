import { useEffect } from 'react';
import { Outlet, useMatch } from 'react-router-dom';
import { useCharacters } from '../hooks/useCharacters';
import { useCatalogParams } from '../hooks/useCatalogParams';
import { SearchInput } from '../components/SearchInput';
import { CharacterList } from '../components/CharacterList';
import { Pagination } from '../components/Pagination';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

export function CharactersPage() {
  const { page, search, updateParams, handlePageChange } = useCatalogParams();
  const { data, loading, error, retry } = useCharacters(page, search);
  const match = useMatch('/character/:id');
  const selectedId = match?.params.id;
  const hasDetail = Boolean(selectedId);

  const pages = data?.info.pages ?? 0;
  const results = data?.results ?? [];

  useEffect(() => {
    if (loading || error) return;

    if (pages > 0 && page > pages) {
      updateParams({ page: String(pages) }, true);
    } else if (results.length === 0 && page > 1) {
      updateParams({ page: '1' }, true);
    }
  }, [loading, error, pages, page, results.length, updateParams]);

  return (
    <div className="catalog-page">
      <SearchInput />
      <div className={`catalog-layout${hasDetail ? ' has-detail' : ''}`}>
        <div className="catalog-list-column">
          {loading && <LoadingSpinner />}
          {!loading && error && <ErrorMessage message={error.message} onRetry={retry} />}
          {!loading && !error && results.length === 0 && <output>Ничего не найдено</output>}
          {!loading && !error && results.length > 0 && (
            <>
              <CharacterList
                characters={results}
                page={page}
                search={search}
                selectedId={selectedId}
              />
              {pages > 1 && (
                <Pagination page={page} pages={pages} onPageChange={handlePageChange} />
              )}
            </>
          )}
        </div>
        <div className="catalog-detail-column">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
