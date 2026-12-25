export default function Selector({ ratio, setRatio }) {
  const ratios = [
    { value: '2x1', label: '2:1' },
    { value: '3x2', label: '3:2' },
    { value: 'square', label: 'Square' },
    { value: 'circle', label: 'Circle' }
  ];

  return (
    <div>
      <form action="" className="flex flex-row text-right justify-end gap-2">
        <button type="button" className="border rounded-md p-2 mx-2 font-bold">
          Sort <i className="fa-solid fa-angle-down text-lg" />
        </button>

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
      </form>
    </div>
  );
}