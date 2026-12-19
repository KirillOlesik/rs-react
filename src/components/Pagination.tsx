export function Pagination({
  page,
  pages,
  onPageChange,
}: {
  page: number;
  pages: number;
  onPageChange: (nextPage: number) => void;
}) {
  const handlePageChange = (nextPage: number) => {
    onPageChange(nextPage);
  };

  return (
    <nav aria-label="Пагинация">
      <button disabled={page <= 1} onClick={() => handlePageChange(page - 1)}>
        Пред
      </button>
      <span>
        Страница {page} из {pages}
      </span>
      <button disabled={page >= pages} onClick={() => handlePageChange(page + 1)}>
        След
      </button>
    </nav>
  );
}
