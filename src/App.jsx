import { useState, useEffect } from 'react';
import FlagCard from './components/Flag-cards.jsx';
import countries from './components/data/flags.js';
import SearchBar from './components/Search-bar.jsx';
import Selector from './components/Selector.jsx';
import Menu from './components/Menu.jsx';
import Pagination from './components/Pagination.jsx';

function getColumns() {
  const width = window.innerWidth;
  if (width >= 1536) return 6;
  if (width >= 1280) return 5;
  if (width >= 1024) return 4;
  if (width >= 768) return 3;
  return 2;
}

export default function App() {
  const [ratio, setRatio] = useState('2x1');
  const [search, setSearch] = useState('');
  const [continent, setContinent] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [columns, setColumns] = useState(getColumns);

  const rowsPerPage = 5;
  const itemsPerPage = columns * rowsPerPage;
  const searchTerm = search.trim().toLowerCase();

  const filteredCountries = countries.filter(function (country) {
    return country.ratio === ratio &&
      country.name.toLowerCase().includes(searchTerm) &&
      (continent === 'all' || country.continent === continent);
  });

  const totalPages = Math.ceil(filteredCountries.length / itemsPerPage);
  const activePage = Math.min(currentPage, Math.max(1, totalPages));
  const startIndex = (activePage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCountries = filteredCountries.slice(startIndex, endIndex);

  function handleSearch(value) { setSearch(value); setCurrentPage(1); }
  function handleRatio(value) { setRatio(value); setCurrentPage(1); }

  function handleContinent(value) { setContinent(value); setCurrentPage(1); }
  function flagPages(page) {
    setCurrentPage(page);
    document.getElementById('flag-gallery')?.scrollIntoView({
      behavior: 'instant',
      block: 'start'
    });
  }

  useEffect(function () {
    function updateColumns() {
      const newColumns = getColumns();

      if (newColumns !== columns) {
        setColumns(newColumns);
        setCurrentPage(1);
      }
    }
    window.addEventListener('resize', updateColumns);
    return function () {
      window.removeEventListener('resize', updateColumns);
    };
  }, [columns]);

  return (
    <>
      <header className=''>
        <section className=''>
          <nav className='flex items-center justify-between px-[4%] md:px-[8%] text-white py-6'>
            <figure className='flex flex-row gap-3'>
              <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="Cubewrld logo" className="w-8 h-auto" />
              <p className='text-lg font-medium'>Cubewrld</p>
            </figure>

            <div className='text-lg font-light flex space-x-10'>
              <div className='space-x-2'>
                <i className="fa-brands fa-github"></i>
                <a href="https://github.com/Adrienne-2005/Cubewrld-flags-library" target='_blank'>Github</a>
              </div>

              <div className='space-x-2'>
                <i className="fa-brands fa-npm"></i>
                <a href="https://www.npmjs.com/package/cubewrld" target='_blank'>Npm</a>
              </div>
            </div>
          </nav>

          <hgroup className='bg-slate-800 text-white px-[4%] md:px-[10%]'>
            <div className='grid lg:grid-cols-2 py-20'>
              <div className='block space-y-7'>
                <h1 className='text-5xl font-semibold'>Official countries</h1>
                <p className='leading-relaxed indent-10'>There are <b>193 countries</b> which are members of the United Nations. It has since expanded to recognise 193 independent countries and the last of which was South Sudan in 2011. In addition to these 193 countries, the UN also recognises two further ‘observer’ states – the Vatican City (Holy See) and the State of Palestine. However, it is the list of 193 countries which is used to identify recognised countries worldwide.</p>
              </div>
              <div></div>
            </div>
          </hgroup>
        </section>
      </header>

      <section className="sticky top-0 z-50 w-full bg-white"
        onClick={(e) => e.currentTarget.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })}>
        <nav className="grid grid-cols-[minmax(0,1fr)_auto] md:flex items-center gap-2 px-[4%] md:px-[8%] py-5 bg-white border-slate-800 border">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] md:flex md:flex-1 items-center gap-2 min-w-0">
            <div className="shrink-0"><Menu /></div>
            <div className="min-w-0 w-full">
              <SearchBar search={search} setSearch={handleSearch} />
            </div>
          </div>

          <div className="shrink-0">
            <Selector ratio={ratio} setRatio={handleRatio} continent={continent} setContinent={handleContinent} />
          </div>
        </nav>
      </section>

      <main id="flag-gallery" className="flex-1 border-x border-slate-800 bg-white scroll-mt-20.5">
        <section className='px-[4%] md:px-[8%] py-5'>
          <p className='text-slate-500'>
            Showing {filteredCountries.length === 0 ? 0 : startIndex + 1}–{Math.min(endIndex, filteredCountries.length)} of {filteredCountries.length} flags
          </p>
        </section>

        <section className='@container mx-auto pb-5'>
          {filteredCountries.length === 0 && (
            <p className="text-center text-slate-500 py-10">No matching countries found.</p>
          )}
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6 px-[4%] md:px-[10%]'>
            {paginatedCountries.map(country => (
              <FlagCard key={country.id} id={country.id} name={country.name} type={country.type} continent={country.continent} svg={country.svg} ratio={country.ratio} />
            ))}
          </div>

          <Pagination currentPage={activePage} totalPages={totalPages} setCurrentPage={flagPages} />
        </section>
      </main>

      <footer className='bg-slate-800 text-white shrink-0'>
        <div>test</div>
      </footer>

    </>
  );
}
