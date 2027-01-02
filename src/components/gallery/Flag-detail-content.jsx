import { useState } from 'react';
import countries from '../data/flags.js';
import dataCountryFlags from '../data/constants/dataCountryFlags.js';
import FlagPreview from './Flag-preview.jsx';
import RatioSelector from './Ratio-selector.jsx';
import ratios from '../data/constants/ratios.js';
import CodePreview from '../ui/Code-preview.jsx';

export default function FlagDetailsContent({ id, name, initialRatio, initialSvg, reduceMotion }) {
  const [ratio, setRatio] = useState(initialRatio);
  const metadata = dataCountryFlags[id];

  const shape = ratios.find(function (option) {
    return option.value === ratio;
  })?.shape ?? 'long';

  const variants = countries.filter(function (country) { return country.id === id; });
  const selectedFlag = variants.find(function (country) { return country.ratio === ratio; });
  const availableRatios = variants.map(function (country) { return country.ratio; });

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-base-300 bg-base-200 py-4 px-5">
        <div className="mx-auto w-full max-w-80">
          <FlagPreview
            svg={selectedFlag?.svg ?? initialSvg}
            name={name}
            ratio={selectedFlag?.ratio ?? initialRatio}
            reduceMotion={reduceMotion}
          />
        </div>
      </div>

      <RatioSelector
        value={ratio}
        onChange={setRatio}
        availableRatios={availableRatios}
      />

      <h3 className="text-xl font-semibold text-slate-800 sm:text-2xl">{metadata?.longForm ?? name}</h3>

      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <div className="rounded-lg bg-base-200 p-3">
          <dt className="text-xs text-slate-500">Type</dt>
          <dd className="mt-1 text-sm font-medium capitalize wrap-break-words">{metadata?.type ?? 'Unknown'}</dd>
        </div>

        <div className="rounded-lg bg-base-200 p-3">
          <dt className="text-xs text-slate-500">Continent</dt>
          <dd className="mt-1 text-sm font-medium capitalize wrap-break-words">{metadata?.continent ?? 'Unknown'}</dd>
        </div>

        <div className="col-span-2 rounded-lg bg-base-200 p-3 sm:col-span-1">
          <dt className="text-xs text-slate-500">Administrative</dt>
          <dd className="mt-1 text-sm font-medium wrap-break-words">{metadata?.administrative ?? 'Unknown'}</dd>
        </div>
      </dl>

      <section className="space-y-2">
        <h3 className="font-semibold text-slate-800">About</h3>

        <p className="text-sm leading-relaxed text-slate-600">
          {metadata?.desc ?? 'No description available.'}
        </p>
      </section>

      <CodePreview
        html={metadata?.html?.[shape]}
        jsx={metadata?.jsx?.[shape]}
      />
    </div>
  );
}