import { ChevronLeft, ChevronRight } from 'lucide-react';

const buttonClass = 'inline-flex size-8 sm:size-10 shrink-0 items-center justify-center rounded-lg text-sm font-medium cursor-pointer transition-[background-color,color,box-shadow,scale] duration-200 motion-safe:active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-slate-400';

export default function Pagination({ currentPage, totalPages, setCurrentPage }) {
  if (totalPages <= 1) return null;

  const pages = [];

  for (let page = 1; page <= totalPages; page++) {
    if (
      totalPages <= 5 ||
      page === 1 ||
      page === totalPages ||
      Math.abs(page - currentPage) <= 1 ||
      (currentPage <= 3 && page <= 4) ||
      (currentPage >= totalPages - 2 && page >= totalPages - 3)
    ) {
      pages.push(page);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  return (
    <nav
      aria-label="Pagination"
      className="flex justify-center px-2 py-8"
    >
      <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 sm:gap-2 sm:p-1.5">

        <button
          type="button"
          aria-label="Previous page"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          className={`${buttonClass} text-slate-700 enabled:hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed`}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>

        {pages.map(function (page, index) {
          const selected = currentPage === page;

          return page === '...' ? (
            <span
              key={`ellipsis-${index}`}
              className="inline-flex w-4 sm:w-6 items-center justify-center text-slate-500"
              aria-hidden="true"
            >
              ...
            </span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              aria-current={selected ? 'page' : undefined}
              aria-label={`Page ${page}`}
              className={`${buttonClass} ${
                selected
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {page}
            </button>
          );
        })}

        <button
          type="button"
          aria-label="Next page"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          className={`${buttonClass} text-slate-700 enabled:hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed`}
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>

      </div>
    </nav>
  );
}