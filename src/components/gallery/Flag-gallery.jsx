import { useState, useEffect, useCallback } from 'react';
import Notification from '../ui/Notification.jsx';
import FlagCard from './Flag-cards.jsx';
import Pagination from './Pagination.jsx';

export default function FlagGallery({ totalFlags, paginatedCountries, startIndex, endIndex, activePage, totalPages, flagPages }) {
  const [notice, setNotice] = useState(null);

  const notify = useCallback(function (type, message) {
    setNotice({ type, message });
  }, []);

  useEffect(function () {
    if (!notice) return;

    const timer = setTimeout(function () {
      setNotice(null);
    }, 4000);

    return function () {
      clearTimeout(timer);
    };
  }, [notice]);

  return (
    <main id="flag-gallery" className="flex-1 bg-white scroll-mt-20.5">
      {totalFlags > 0 && (
        <section className='px-[4%] md:px-[8%] py-5'>
          <p className='text-slate-500 font-thin'>
            Showing {startIndex + 1} – {Math.min(endIndex, totalFlags)} of {totalFlags} flags
          </p>
        </section>
      )}

      <section className='@container mx-auto pb-5'>
        {totalFlags === 0 && (
          <p className="text-center text-slate-500 py-10 my-20">No matching flags found.</p>
        )}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-6 px-[5%] md:px-[10%]'>
          {paginatedCountries.map(function (country) {
            return (
              <FlagCard
                key={country.id}
                id={country.id}
                name={country.name}
                type={country.type}
                continent={country.continent}
                svg={country.svg}
                ratio={country.ratio}
                onNotify={notify}
              />
            )
          })}
        </div>

        <Pagination currentPage={activePage} totalPages={totalPages} setCurrentPage={flagPages} />
      </section>

      <Notification
        notice={notice}
        onClose={() => setNotice(null)}
      />
    </main>
  );
}