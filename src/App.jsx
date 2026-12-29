import { useState } from 'react';
import FlagCard from './components/Flag-cards.jsx';
import countries from './components/data/flags.js';
import SearchBar from './components/Search-bar.jsx';
import Selector from './components/Selector.jsx';
import Menu from './components/menu.jsx';

export default function App() {
  const [ratio, setRatio] = useState('2x1');
  const [search, setSearch] = useState('');
  const [continent, setContinent] = useState('all');
  const filteredCountries = countries.filter(function (country) {
    return country.ratio === ratio &&
      country.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      (continent === 'all' || country.continent === continent);
  });
  return (
    <>
      <header className='z-50 w-full sticky top-0'>
        <nav className="grid grid-cols-[minmax(0,1fr)_auto] md:flex items-center gap-2 px-[4%] md:px-[7%] py-5 bg-white border-slate-800 border">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] md:flex md:flex-1 items-center gap-2 min-w-0">
            <div className="shrink-0"><Menu /></div>
            <div className="min-w-0 w-full"><SearchBar search={search} setSearch={setSearch} /></div>
          </div>

          <div className="shrink-0">
            <Selector ratio={ratio} setRatio={setRatio} continent={continent} setContinent={setContinent} />
          </div>
        </nav>
      </header>

      <main className="border-x border-slate-800">
        <section className='@container mx-auto py-5'>
          {filteredCountries.length === 0 && (
            <p className="text-center text-slate-500 py-10">
              No matching countries found.
            </p>
          )}
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6 px-[8%]'>
            {filteredCountries.map(country => (
              <FlagCard
                key={country.id}
                id={country.id}
                name={country.name}
                type={country.type}
                continent={country.continent}
                svg={country.svg}
                ratio={country.ratio}
              />
            ))
            }
          </div>
        </section>
      </main>

      <footer className='bg-slate-800 text-white bottom-0 items-end'>
        <div>test</div>
      </footer>
    </>
  )
}