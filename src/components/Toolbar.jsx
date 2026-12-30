import Menu from './Menu.jsx';
import SearchBar from './Search-bar.jsx';
import Selector from './Selector.jsx';

export default function Toolbar({search, setSearch, ratio, setRatio, continent, setContinent}) {
  return (
    <section className="sticky top-0 z-50 w-full bg-white"
      onClick={(e) => e.currentTarget.scrollIntoView({
        behavior: 'auto',
        block: 'start'
      })}>
      <nav className="grid grid-cols-[minmax(0,1fr)_auto] md:flex items-center gap-2 px-[4%] md:px-[8%] py-5 bg-white border-slate-800 border">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] md:flex md:flex-1 items-center gap-2 min-w-0">
          <div className="shrink-0"><Menu /></div>
          <div className="min-w-0 w-full">
            <SearchBar search={search} setSearch={setSearch} />
          </div>
        </div>

        <div className="shrink-0">
          <Selector ratio={ratio} setRatio={setRatio} continent={continent} setContinent={setContinent}/>
        </div>
      </nav>
    </section>
  );
}