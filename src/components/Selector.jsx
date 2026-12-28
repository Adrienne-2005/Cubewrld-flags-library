import { useState, useRef, useEffect } from 'react';

export default function Selector({ ratio, setRatio, continent, setContinent }) {
  const [isOpen, setOpen] = useState(false);
  const sort = useRef(null);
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

  useEffect(function () {
    function sortClick(event) {
      if (sort.current && !sort.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', sortClick);
    return function () {
      document.removeEventListener("mousedown", sortClick);
    };
  }, []);

  return (
    <div ref={sort} className=''>
      <form action="" className="flex flex-row text-right justify-end gap-2">
        {ratios.map(function (option) {
          return (
            <button
              key={option.value} type="button" onClick={() => setRatio(option.value)}
              className={`border rounded-md p-2 ${ratio === option.value ? 'bg-black text-white' : ''
                }`}
            >
              {option.label}
            </button>
          );
        })}

        <button type="button" className="border rounded-md p-2 mx-2 font-bold"
          onClick={() => setOpen((prev) => !prev)} aria-expanded={isOpen}>
          <i className="fa-solid fa-list" />
        </button>
        {isOpen && (
          <div className='py-5 px-7 mt-15 justify-start absolute bg-white border rounded-md'>
            <h3 className="text-xl font-bold text-left pb-2">Continent</h3>
            {continents.map(function (option) {
              return (
                <label key={option.value} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="continent"
                    value={option.value}
                    checked={continent === option.value}
                    onChange={() => setContinent(option.value)}
                    className='peer col-start-1 row-start-1 size-4 appearance-none rounded border-2 border-gray-400 checked:border-gray-800 checked:bg-gray-800'
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
        )}
      </form>
    </div>
  );
}