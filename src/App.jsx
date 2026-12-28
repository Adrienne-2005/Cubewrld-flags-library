import { useState } from 'react';
import FlagCard from './components/Flag-cards.jsx';
import countries from './components/data/flags.js';
import SearchBar from './components/Search-bar.jsx';
import Selector from './components/Selector.jsx';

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
      <main className="">
        <nav className='z-50 w-full sticky items-center px-[5%] py-5 flex flex-row'>
          <div className='flex-1'><SearchBar search={search} setSearch={setSearch} /></div>
          <div className='flex-1'><Selector ratio={ratio} setRatio={setRatio} continent={continent} setContinent={setContinent} /></div>
        </nav>

        <hr className='mx-[4%] text-gray-400' />

        <section className='@container mx-auto py-5'>
          {filteredCountries.length === 0 && (
            <p className="text-center text-gray-500 py-10">
              No matching countries found.
            </p>
          )}
          <div className='grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 px-[6%]'>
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
    </>
  )
}