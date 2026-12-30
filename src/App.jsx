import { useState, useEffect, useRef } from 'react';
import countries from './components/data/flags.js';
import Header from './components/Header.jsx';
import Toolbar from './components/Toolbar.jsx';
import FlagGallery from './components/Flag-gallery.jsx';
import Footer from './components/Footer.jsx';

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
  const previousColumns = useRef(columns);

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

      if (newColumns !== previousColumns.current) {
        previousColumns.current = newColumns;
        setColumns(newColumns);
        setCurrentPage(1);
      }
    }
    window.addEventListener('resize', updateColumns);
    return function () {
      window.removeEventListener('resize', updateColumns);
    };
  }, []);
  return (
    <>
      <Header />

      <Toolbar
        search={search}
        setSearch={handleSearch}
        ratio={ratio}
        setRatio={handleRatio}
        continent={continent}
        setContinent={handleContinent}
      />

      <FlagGallery
        totalFlags={filteredCountries.length}
        paginatedCountries={paginatedCountries}
        startIndex={startIndex}
        endIndex={endIndex}
        activePage={activePage}
        totalPages={totalPages}
        flagPages={flagPages}
      />

      <Footer />
    </>
  );
}