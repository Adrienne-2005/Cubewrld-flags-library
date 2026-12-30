

export default function Pagination({ currentPage, totalPages, setCurrentPage }) {
  if (totalPages <= 1) return null;
  const pages = [];

  for (let page = 1; page <= totalPages; page++) {
    if (totalPages <= 5 || page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1 || (currentPage <= 3 && page <= 4) || (currentPage >= totalPages - 2 && page >= totalPages - 3)) {
      pages.push(page);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 px-2 py-8">
      <button
        type="button" aria-label="Previous page" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}
        className="size-10 border border-slate-800 rounded-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <i className="fa-solid fa-chevron-left" aria-hidden="true"/>
      </button>

      {pages.map((page, index) => (
        page === '...' ? (<span key={`ellipsis-${index}`} className="px-1">...</span>) :
          (
            <button
              key={page} type="button" onClick={() => setCurrentPage(page)} aria-current={currentPage === page ? 'page' : undefined} aria-label={`Page ${page}`}
              className={`size-10 shrink-0 border border-slate-800 rounded-sm cursor-pointer ${currentPage === page ? 'bg-slate-800 text-white' : 'bg-white text-slate-800'}`}
            >
              {page}
            </button>
          )
      ))}

      <button
        type="button" aria-label="Next page" disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}
        className="size-10 border border-slate-800 rounded-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <i className="fa-solid fa-chevron-right" aria-hidden="true"/>
      </button>
    </nav>
  );
}