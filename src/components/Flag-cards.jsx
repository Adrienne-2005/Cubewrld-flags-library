import { useState, useRef, useEffect, memo } from 'react';

const shapeAliases = {
  '2x1': 'long',
  '3x2': 'rect',
};

function FlagCard({ id, name, svg, ratio, type, continent }) {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);

  useEffect(function () {
    return function () {
      clearTimeout(copyTimer.current);
    };
  }, []);

  async function copyHTML() {
    const shape = shapeAliases[ratio] || ratio;
    const html = `<flag className="${shape} ${id}" />`;

    try {
      await navigator.clipboard.writeText(html);
      setCopied(true);

      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(function () {
        setCopied(false);
      }, 2000);

    } catch (error) {
      console.error('Failed to copy HTML:', error);
    }
  }

  return (
    <article className="border border-slate-800 flex h-full flex-col overflow-hidden rounded-xl shadow-md">
      <div className="leading-0 rounded-xl overflow-hidden cursor-pointer">
        <img src={svg} alt={`Flag of ${name}`} loading="lazy" decoding="async" className="w-full h-auto block" width={ratio === '2x1' ? 1200 : ratio === '3x2' ? 900 : 600} height={600} />
      </div>

      <div className="flex flex-1 flex-col px-[6%] py-[4%]">
        <div className='capitalize'>
          <h2 className="text-lg font-medium leading-tight">{name}</h2>
          <div className='ml-1'>
            <p className="text-xs text-slate-700">{type}</p>
            <p className="text-xs text-slate-600">{continent}</p>
          </div>
        </div>

        <div className="mt-auto flex flex-row-reverse gap-5">
          <a href={svg} download={`${id}.svg`} className="cursor-pointer" aria-label={`Download ${name} flag`}>
            <i className="fa-solid fa-download text-sm" aria-hidden="true" />
          </a>

          <button type="button" onClick={copyHTML} className="cursor-pointer relative text-sm" aria-label={`Copy ${name} flag HTML`}>
            <i className={copied ? 'fa-solid fa-check text-green-600' : 'fa-solid fa-code'} aria-hidden="true" />
            <span role="status" className="sr-only">{copied ? 'Copied!' : ''}</span>

            {copied && (
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black text-white text-xs px-2 py-1 rounded-xs whitespace-nowrap">
                Copied!
              </span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(FlagCard);