import { RadioGroup } from 'radix-ui';
import ratios from '../data/constants/ratios.js';

export default function RatioSelector({ value, onChange, availableRatios }) {
  return (
    <RadioGroup.Root value={value} onValueChange={onChange} aria-label="Flag ratio"
      className="grid grid-cols-2 gap-1 rounded-lg bg-base-200 p-1 sm:grid-cols-4"
    >
      {ratios.map(function (option) {
        return (
          <RadioGroup.Item key={option.value} value={option.value} disabled={availableRatios && !availableRatios.includes(option.value)}
            className="btn h-10 min-h-0 min-w-0 border-0 bg-transparent px-2 text-sm text-slate-700 shadow-none transition-colors hover:bg-base-300 data-[state=checked]:bg-slate-800 data-[state=checked]:text-white data-[state=checked]:hover:bg-slate-800 motion-reduce:transition-none"
          >
            {option.label}
          </RadioGroup.Item>
        );
      })}
    </RadioGroup.Root>
  );
}