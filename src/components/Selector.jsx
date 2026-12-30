import { useState, useRef, useEffect } from 'react';

const ratios = [
  { value: '2x1', label: 'Long' },
  { value: '3x2', label: 'Rect' },
  { value: 'square', label: 'Square' },
  { value: 'circle', label: 'Circle' }
];

const continents = [
  { value: 'all', label: 'All continents' },
  { value: 'africa', label: 'Africa' },
  { value: 'asia', label: 'Asia' },
  { value: 'europe', label: 'Europe' },
  { value: 'north america', label: 'North America' },
  { value: 'south america', label: 'South America' },
  { value: 'oceania', label: 'Oceania' },
  { value: 'antarctica', label: 'Antarctica' }
];

export default function Selector({ ratio, setRatio, continent, setContinent }) {
  const [openMenu, setOpenMenu] = useState(null);
  const sort = useRef(null);

  useEffect(function () {
    function click(event) {
      if (sort.current && !sort.current.contains(event.target)) {
        setOpenMenu(null);
      }
    }

    function esc(event) {
      if (event.key === 'Escape') {
        setOpenMenu(null);
      }
    }

    document.addEventListener('mousedown', click);
    document.addEventListener('keydown', esc);

    return function () {
      document.removeEventListener('mousedown', click);
      document.removeEventListener('keydown', esc);
    };
  }, []);

  return (
    <div ref={sort} className="flex flex-row items-center gap-2">
      <div className="relative md:hidden h-10 shrink-0">
        <button
          type="button" onClick={() => setOpenMenu((prev) => prev === 'ratio' ? null : 'ratio')}
          aria-expanded={openMenu === 'ratio'} aria-label="Flag shape"
          className="flex items-center justify-between gap-3 h-10 w-24 border border-slate-800 rounded-sm px-3 bg-white text-slate-800"
        >
          {ratios.find((option) => option.value === ratio)?.label}
          <i className={`fa-solid fa-chevron-down text-xs transition-transform duration-200 ${openMenu === 'ratio' ? 'rotate-180' : ''}`} />
        </button>

        <div className={`dropdown-fade absolute right-0 top-full mt-2 w-40 p-4 bg-white border border-slate-800 rounded-sm z-50 ${openMenu === 'ratio' ? 'is-visible' : ''}`}>
          <h3 className="text-lg font-medium pb-3">Shapes</h3>
          <div className="flex flex-col gap-3">
            {ratios.map(function (option) {
              return (
                <label key={option.value} className="text-sm font-light leading-1 flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio" name="ratio" value={option.value} checked={ratio === option.value}
                    onChange={() => { setRatio(option.value); setOpenMenu(null); }}
                    className="size-4 shrink-0 appearance-none rounded border border-slate-800 checked:bg-slate-800"
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative flex flex-row items-center text-right justify-end gap-2">
        {ratios.map(function (option) {
          return (
            <button
              key={option.value} type="button" onClick={() => setRatio(option.value)} aria-pressed={ratio === option.value}
              className={`hidden md:inline-flex border rounded-sm p-2 ${ratio === option.value ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-800'}`}
            >
              {option.label}
            </button>
          );
        })}

        <button
          type="button" className="h-10 w-10 inline-flex items-center justify-center border rounded-sm p-2 md:mx-2 font-bold"
          onClick={() => setOpenMenu((prev) => prev === 'continent' ? null : 'continent')}
          aria-expanded={openMenu === 'continent'} aria-label="Filter by continent"
        >
          <i className="fa-solid fa-list" />
        </button>

        <div className={`dropdown-fade absolute right-0 top-full mt-2 w-52 p-4 bg-white border border-slate-800 rounded-sm z-50 text-left ${openMenu === 'continent' ? 'is-visible' : ''}`}>
          <h3 className="text-lg font-medium pb-3">Continent</h3>
          <div className="flex flex-col gap-3">
            {continents.map(function (option) {
              return (
                <label key={option.value} className="flex flex-row items-center gap-2 w-full cursor-pointer whitespace-nowrap">
                  <input
                    type="radio" name="continent" value={option.value} checked={continent === option.value}
                    onChange={() => { setContinent(option.value); setOpenMenu(null); }}
                    className="size-4 shrink-0 appearance-none rounded border border-slate-800 checked:bg-slate-800"
                  />
                  <span className='font-light leading-1'>{option.label}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </div >
  );
}