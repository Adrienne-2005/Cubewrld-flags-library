import { memo } from 'react';
import { Download, CodeXml } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import ActionButton from '../ui/Action-button.jsx';
import useActionStatus from '../../hooks/useActionStatus.js';
import FlagPreview from './Flag-preview.jsx';
import FlagDetails from './Flag-details.jsx';

const shapeAliases = {
  '2x1': 'long',
  '3x2': 'rect',
};

function FlagCard({ id, name, svg, ratio, continent, onNotify }) {
  const copyAction = useActionStatus();
  const downloadAction = useActionStatus();
  const reduceMotion = useReducedMotion();

  async function downloadSVG() {
    if (!downloadAction.start()) return;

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
        downloadAction.finish('success');
        console.log('SAVE SUCCESS', typeof onNotify);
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

      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 30000);

      downloadAction.finish('started');
      onNotify?.('info', `${name} flag download started.`);

    } catch (error) {
      if (error.name === 'AbortError') {
        downloadAction.finish('idle');
        onNotify?.('info', 'Download cancelled.');
      } else {
        downloadAction.finish('error');
        onNotify?.('error', `Failed to download ${name} flag.`);
      }
    }
  }

  async function copyHTML() {
    if (!copyAction.start()) return;
    const shape = shapeAliases[ratio] || ratio;
    const html = `<flag className="${shape} ${id}" />`;

    try {
      await navigator.clipboard.writeText(html);

      copyAction.finish('success');
      onNotify?.('success', `${name} flag HTML copied successfully!`);

    } catch (error) {
      downloadAction.finish('idle');
      console.error('Download failed:', error);
    }
  }

  return (
    <article className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4 hover:bg-slate-50 hover:shadow-lg motion-safe:hover:-translate-y-1 transition-[background-color,box-shadow,translate] duration-300 motion-reduce:transition-none">
      <FlagPreview
        svg={svg}
        name={name}
        ratio={ratio}
        reduceMotion={reduceMotion}
        overlay={
          <FlagDetails
            id={id}
            name={name}
            svg={svg}
            ratio={ratio}
            reduceMotion={reduceMotion}
          />
        }
      />

      <div className="flex flex-1 flex-col pt-4 text-center">
        <div className="capitalize">
          <h2 className="text-lg font-medium leading-tight sm:text-base">{name}</h2>
          <p className="mt-2 inline-block rounded-md bg-linear-to-b from-slate-100 to-[#f1f5f9] px-2 py-1 text-xs text-slate-600">{continent}</p>
        </div>

        <div className="mt-auto flex flex-row-reverse items-center justify-center gap-3 pt-3">
          <ActionButton
            icon={Download}
            status={downloadAction.status}
            onClick={downloadSVG}
            label={`Download ${name} flag`}
            messages={{
              idle: 'Download SVG',
              pending: 'Downloading...',
              started: 'Download started'
            }}
            reduceMotion={reduceMotion}
            announce={!onNotify}
          />

          <ActionButton
            icon={CodeXml}
            status={copyAction.status}
            onClick={copyHTML}
            label={`Copy ${name} flag HTML`}
            messages={{
              idle: 'Copy HTML',
              pending: 'Copying...',
              success: 'Copied!',
              error: 'Copy failed'
            }}
            reduceMotion={reduceMotion}
            announce={!onNotify}
          />
        </div>
      </div>
    </article>
  );
}

export default memo(FlagCard);