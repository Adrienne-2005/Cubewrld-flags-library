import { useState, useEffect, useRef, useMemo } from 'react';
import { Tooltip as RadixTooltip } from 'radix-ui';
import countries from './components/data/flags.js';
import Header from './components/layout/Header.jsx';
import Toolbar from './components/gallery/Toolbar.jsx';
import FlagGallery from './components/gallery/Flag-gallery.jsx';
import Footer from './components/layout/Footer.jsx';
import Menu from './components/layout/Menu.jsx';
import Nav from './components/layout/Nav.jsx';

function getColumns() {
  const width = window.innerWidth;
  if (width >= 1536) return 5;
  if (width >= 1024) return 4;
  if (width >= 768) return 3;
  return 2;
}

const rowsByColumns = {
  2: 10,
  3: 8,
  4: 6,
  5: 5,
};

export default function App() {
  const [ratio, setRatio] = useState('2x1');
  const [search, setSearch] = useState('');
  const [continent, setContinent] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [columns, setColumns] = useState(getColumns);
  const previousColumns = useRef(columns);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const rowsPerPage = rowsByColumns[columns] ?? 5;
  const itemsPerPage = columns * rowsPerPage;
  const searchTerm = search.trim().toLowerCase();

  const filteredCountries = useMemo(function () {
    return countries.filter(function (country) {
      return (
        country.ratio === ratio &&
        country.name.toLowerCase().includes(searchTerm) &&
        (continent === 'all' || country.continent === continent)
      );
    });
  }, [ratio, searchTerm, continent]);

  const totalPages = Math.ceil(filteredCountries.length / itemsPerPage);
  const activePage = Math.min(currentPage, Math.max(1, totalPages));
  const startIndex = (activePage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCountries = filteredCountries.slice(startIndex, endIndex);

  function handleSearch(value) { setSearch(value); setCurrentPage(1); }
  function handleContinent(value) { setContinent(value); setCurrentPage(1); }
  function flagPages(page) {
    if (!Number.isInteger(page) || page < 1 || page > totalPages) return;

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
      }
    }
    window.addEventListener('resize', updateColumns);
    return function () {
      window.removeEventListener('resize', updateColumns);
    };
  }, []);
  return (
    <RadixTooltip.Provider delayDuration={150} disableHoverableContent>
      <Nav
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        menuButtonRef={menuButtonRef}
      />

      <div className="flex min-h-dvh w-full">
        <Menu
          isOpen={isMenuOpen}
          setIsOpen={setIsMenuOpen}
          menuButtonRef={menuButtonRef}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header />

          <Toolbar
            search={search}
            setSearch={handleSearch}
            ratio={ratio}
            setRatio={setRatio}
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
        </div >
      </div >
    </RadixTooltip.Provider>
  );
}