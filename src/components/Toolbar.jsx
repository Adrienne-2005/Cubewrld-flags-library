import SearchBar from './Search-bar.jsx';
import Selector from './Selector.jsx';

export default function Toolbar({ search, setSearch, ratio, setRatio, continent, setContinent }) {
  return (
    <section className="sticky top-19 z-50 mt-3 w-full before:absolute before:inset-x-0 before:-top-3 before:-bottom-1 before:-z-10 before:bg-linear-to-b before:from-white before:via-white/90 before:via-65% before:to-transparent before:pointer-events-none before:content-['']">
      <nav className="mx-auto w-[95%] rounded-2xl grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-[3%] md:px-[4%] py-4 bg-white shadow-[0_4px_6px_0px_rgba(30,41,59,0.1)] scroll-mt-19"
        onClick={function (event) {
          const nav = event.currentTarget;
          const stickyTop = parseFloat(getComputedStyle(nav.parentElement).top);

          if (nav.getBoundingClientRect().top <= stickyTop + 1) return;

          nav.scrollIntoView({
            behavior: 'auto',
            block: 'start'
          });
        }}
      >
        <div className="min-w-0 w-full">
          <SearchBar search={search} setSearch={setSearch} />
        </div>

        <div className="shrink-0 justify-self-end">
          <Selector
            ratio={ratio}
            setRatio={setRatio}
            continent={continent}
            setContinent={setContinent}
          />
        </div>
      </nav>
    </section>
  );
}