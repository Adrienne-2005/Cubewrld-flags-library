import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Funnel, Globe, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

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
  const reduceMotion = useReducedMotion();
  const sort = useRef(null);
  const continentButtonRef = useRef(null);

  useEffect(function () {
    function click(event) {
      if (sort.current && !sort.current.contains(event.target)) {
        setOpenMenu(null);
      }
    }
    function esc(event) {
      if (event.key === 'Escape') {
        sort.current
          ?.querySelector('[aria-expanded="true"]')
          ?.focus({ preventScroll: true });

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
    <div ref={sort} className="relative flex items-center gap-2">
      <div className="relative md:hidden h-10 shrink-0">
        <button
          type="button" onClick={() => setOpenMenu((prev) => prev === 'ratio' ? null : 'ratio')}
          aria-expanded={openMenu === 'ratio'} aria-label="Flag shape"
          className="flex items-center justify-between gap-3 h-10 w-24 rounded-lg border border-slate-200 px-3 bg-slate-100 text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors duration-200 motion-safe:active:scale-95 focus-visible:outline-2 focus-visible:outline-slate-400"
        >
          {ratios.find((option) => option.value === ratio)?.label}
          <ChevronDown
            className={`size-3 transition-transform duration-200 motion-reduce:transition-none ${openMenu === 'ratio' ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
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
                    className="size-4 shrink-0 appearance-none rounded border border-slate-700 checked:bg-slate-700"
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="Flag shape"
        className="hidden md:inline-flex h-10 rounded-lg bg-slate-100 p-1"
      >
        <div className="relative grid grid-cols-4 h-8 rounded-md overflow-hidden">
          <motion.span
            initial={false}
            animate={{
              x: `${Math.max(0, ratios.findIndex(option => option.value === ratio)) * 100}%`
            }}
            transition={reduceMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 500, damping: 40 }
            }
            className="absolute inset-y-0 left-0 w-1/4 rounded-md bg-slate-800 shadow-sm pointer-events-none"
            aria-hidden="true"
          />

          {ratios.map(function (option) {
            const selected = ratio === option.value;

            return (
              <motion.button
                key={option.value}
                type="button"
                onClick={() => setRatio(option.value)}
                aria-pressed={selected}
                whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                className={`relative z-10 h-8 px-3 rounded-md cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-slate-400 ${selected ? 'text-white' : 'text-slate-700 hover:bg-slate-200/60'}`}
              >
                {option.label}
              </motion.button>
            );
          })}
        </div>
      </div>

      <button
        ref={continentButtonRef}
        type="button"
        className={`size-10 shrink-0 inline-flex items-center justify-center rounded-lg border border-slate-200 cursor-pointer transition-[background-color,color,scale] duration-200 motion-safe:active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-slate-400 ${openMenu === 'continent' || continent !== 'all'
          ? 'bg-slate-800 text-white'
          : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
          }`}
        onClick={() => setOpenMenu(prev => prev === 'continent' ? null : 'continent')}
        aria-expanded={openMenu === 'continent'}
        aria-controls="continent-options"
        aria-label="Filter by continent"
      >
        <Funnel className="size-5" aria-hidden="true" />
      </button>

      <div
        id="continent-options"
        inert={openMenu !== 'continent'}
        className={`dropdown-fade absolute right-0 top-full mt-3 w-56 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-10rem)] overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl z-50 ${openMenu === 'continent' ? 'is-visible' : ''
          }`}
      >
        <div className="flex items-center gap-2 px-3 py-3 border-b border-slate-100">
          <Globe className="size-4 text-slate-500" aria-hidden="true" />

          <h3 id="continent-title" className="text-sm font-semibold text-slate-800">
            Continent
          </h3>
        </div>

        <div
          role="radiogroup"
          aria-labelledby="continent-title"
          className="flex flex-col gap-1 pt-2"
        >
          {continents.map(function (option) {
            const selected = continent === option.value;

            return (
              <label
                key={option.value}
                className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm cursor-pointer transition-colors duration-200 motion-reduce:transition-none focus-within:ring-2 focus-within:ring-inset focus-within:ring-slate-400 ${selected
                  ? 'bg-slate-100 text-slate-900 font-medium'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
              >
                <input
                  type="radio"
                  name="continent"
                  value={option.value}
                  checked={selected}
                  onChange={() => {
                    setContinent(option.value);
                    setOpenMenu(null);
                    continentButtonRef.current?.focus({ preventScroll: true });
                  }}
                  className="sr-only"
                />

                <span>{option.label}</span>

                {selected && (
                  <Check className="size-4 shrink-0 text-slate-700" aria-hidden="true" />
                )}
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}