import { useState, useRef, useEffect, memo } from 'react';
import { Download, Check, CodeXml } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion, useIsPresent } from 'motion/react';

function ActionTooltip({ children }) {
  return (
    <span
      aria-hidden="true"
      className="absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 pointer-events-none whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-xs text-white opacity-0 shadow-sm transition-opacity duration-150 group-hover/action:opacity-100 group-focus-visible/action:opacity-100 motion-reduce:transition-none"
    >
      {children}
    </span>
  );
}

const actionButtonClass = 'group/action relative inline-flex size-8 shrink-0 items-center justify-center rounded-md text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors duration-200 motion-safe:active:scale-95 focus-visible:outline-2 focus-visible:outline-slate-400';
const shapeAliases = {
  '2x1': 'long',
  '3x2': 'rect',
};

const previewSizes = {
  '2x1': { width: '100%', height: '75%', borderRadius: '8%' },
  '3x2': { width: '100%', height: '100%', borderRadius: '8%' },
  square: { width: '66.6667%', height: '100%', borderRadius: '8%' },
  circle: { width: '66.6667%', height: '100%', borderRadius: '50%' }
};

function FlagImage({ svg, name, ratio, reduceMotion }) {
  const isPresent = useIsPresent();

  return (
    <motion.img
      src={svg} alt={`Flag of ${name}`} aria-hidden={!isPresent} loading="lazy" decoding="async"
      width={ratio === '2x1' ? 1200 : ratio === '3x2' ? 900 : 600} height={600}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      className="absolute inset-0 block h-full w-full object-contain"
    />
  );
}

function FlagCard({ id, name, svg, ratio, type, continent, onNotify }) {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(function () {
    return function () {
      clearTimeout(copyTimer.current);
    };
  }, []);

  async function downloadSVG(event) {
    event.preventDefault();

    try {
      let fileHandle;

      if (typeof window.showSaveFilePicker === 'function') {
        fileHandle = await window.showSaveFilePicker({
          suggestedName: `${id}.svg`,
          types: [
            {
              description: 'SVG image',
              accept: { 'image/svg+xml': ['.svg'] }
            }
          ]
        });
      }

      const response = await fetch(svg);
      if (!response.ok) {
        throw new Error('Failed to retrieve SVG');
      }

      const blob = await response.blob();
      if (fileHandle) {
        const writable = await fileHandle.createWritable();

        await blob.stream().pipeTo(writable);

        onNotify?.('success', `${name} flag saved successfully!`);
        return;
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = `${id}.svg`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(function() { return (
        URL.revokeObjectURL(url), 30000
      )});

      onNotify?.('info', `${name} flag download started.`);

    } catch (error) {
      if (error.name === 'AbortError') {
        onNotify?.('error', 'Download canceled or blocked.');
      } else {
        console.error('Download failed:', error);
        onNotify?.('error', `Failed to download ${name} flag.`);
      }
    }
  }

  async function copyHTML() {
    const shape = shapeAliases[ratio] || ratio;
    const html = `<flag className="${shape} ${id}" />`;

    try {
      await navigator.clipboard.writeText(html);
      setCopied(true);

      onNotify?.('success', `${name} flag HTML copied successfully!`);

      clearTimeout(copyTimer.current);

      copyTimer.current = setTimeout(function () {
        setCopied(false);
      }, 2000);

    } catch (error) {
      console.error('Failed to copy HTML:', error);
      onNotify?.('error', `Failed to copy ${name} flag HTML.`);
    }
  }

  return (
    <article className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 hover:bg-slate-50 hover:shadow-lg motion-safe:hover:-translate-y-1 transition-[background-color,box-shadow,translate] duration-300 motion-reduce:transition-none">

      <div className="relative aspect-3/2 w-full">
        <motion.div
          initial={false} animate={previewSizes[ratio] ?? previewSizes['2x1']}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-slate-50 shadow-md ring-2 ring-white"
          transition={{
            duration: reduceMotion ? 0 : 0.3,
            ease: 'easeInOut'
          }}
        >
          <AnimatePresence initial={false}>
            <FlagImage key={ratio} svg={svg} name={name} ratio={ratio} reduceMotion={reduceMotion} />
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="flex flex-1 flex-col pt-4 text-center">
        <div className="capitalize">
          <h2 className="text-lg font-medium leading-tight sm:text-base">{name}</h2>
          {/* <p className="text-xs text-slate-700">{type}</p> */}
          <p className="mt-2 inline-block rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">{continent}</p>
        </div>

        <div className="mt-auto flex flex-row-reverse items-center justify-center gap-3 pt-3">
          <a
            href={svg}
            download={`${id}.svg`}
            onClick={downloadSVG}
            className={actionButtonClass}
            aria-label={`Download ${name} flag`}
          >
            <Download className="size-4" aria-hidden="true" />
            <ActionTooltip>Download SVG</ActionTooltip>
          </a>

          <button
            type="button"
            onClick={copyHTML}
            className={actionButtonClass}
            aria-label={`Copy ${name} flag HTML`}
          >
            {copied ? (
              <Check className="size-4 text-green-600" aria-hidden="true" />
            ) : (
              <CodeXml className="size-4" aria-hidden="true" />
            )}

            <span role="status" aria-live={onNotify ? 'off' : 'polite'} className="sr-only">
              {copied ? 'Copied!' : ''}
            </span>

            <ActionTooltip>
              {copied ? 'Copied!' : 'Copy HTML'}
            </ActionTooltip>
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(FlagCard);