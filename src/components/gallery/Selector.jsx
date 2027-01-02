import { motion, useReducedMotion } from 'motion/react';
import Dropdown from '../ui/Dropdown.jsx';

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
  const reduceMotion = useReducedMotion();
  const activeIndex = Math.max(0, ratios.findIndex(option => option.value === ratio));

  return (
    <div className="flex items-center gap-2">
      <div className="md:hidden shrink-0">
        <Dropdown label="Shapes" ariaLabel="Flag shape" options={ratios} value={ratio} onChange={setRatio} />
      </div>

      <div role="group" aria-label="Flag shape" className="hidden md:inline-flex h-10 rounded-lg bg-slate-100 p-1">
        <div className="relative grid grid-cols-4 h-8 rounded-md overflow-hidden">
          <motion.span
            initial={false}
            animate={{ x: `${activeIndex * 100}%` }}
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
                key={option.value} type="button"
                onClick={() => setRatio(option.value)} aria-pressed={selected}
                whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                className={`relative z-10 h-8 px-3 rounded-md cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-slate-400 ${selected ? 'text-white' : 'text-slate-700 hover:bg-slate-200/60'}`}
              >
                {option.label}
              </motion.button>
            );
          })}
        </div>
      </div>

      <Dropdown
        label="Continent"
        ariaLabel="Filter by continent"
        options={continents}
        value={continent}
        onChange={setContinent}
        continentFilter
      />
    </div>
  );
}