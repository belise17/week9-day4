
function getPages(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages = [1];

  if (current > 3) pages.push("...");

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let page = start; page <= end; page++) {
    pages.push(page);
  }

  if (current < total - 2) pages.push("...");

  pages.push(total);

  return pages;
}

export default function Pagination({
  page,
  totalPages,
  onPageChange,
  disabled = false,
}) {
  const pages = getPages(page, totalPages);

  return (
    <nav className="pagination" aria-label="Product pages">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1 || disabled}
      >
        ← Previous
      </button>

      {pages.map((item, index) =>
        item === "..." ? (
          <span className="ellipsis" key={`dots-${index}`}>
            …
          </span>
        ) : (
          <button
            key={item}
            className={
              page === item ? "page-button active" : "page-button"
            }
            aria-current={page === item ? "page" : undefined}
            onClick={() => onPageChange(item)}
            disabled={disabled}
          >
            {item}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages || disabled}
      >
        Next →
      </button>
    </nav>
  );
}
