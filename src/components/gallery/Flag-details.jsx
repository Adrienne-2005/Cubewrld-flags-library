import { ArrowUpRight, CircleAlert } from 'lucide-react';
import MorphingDialogue from '../ui/Morphing-dialogue.jsx';
import FlagPreview from './Flag-preview.jsx';
import { lazy, Suspense } from 'react';

const FlagDetailsContent = lazy(function () {
  return import('./Flag-detail-content.jsx');
});

export default function FlagDetails({ id, name, svg, ratio, reduceMotion }) {
  return (
    <MorphingDialogue title={name} label={`View information about ${name}`} triggerClassName="group/preview absolute inset-0 z-10 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-white"
      trigger={
        <>
          <span aria-hidden="true"
            className="hidden lg:pointer-fine:block absolute inset-0 bg-white/10 backdrop-blur-[2px] opacity-0 group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100 transition-opacity duration-300 motion-reduce:transition-none"
          />
          <span className="hidden lg:pointer-fine:inline-flex relative items-center justify-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-800 shadow-md opacity-0 translate-y-2 transition-[opacity,translate] duration-300 group-hover/preview:opacity-100 group-hover/preview:translate-y-0 group-focus-visible/preview:opacity-100 group-focus-visible/preview:translate-y-0 motion-reduce:transition-none">
            See more info <ArrowUpRight className="size-3 shrink-0" aria-hidden="true" />
          </span>

          <span
            className={`absolute flex size-7 items-center justify-center rounded-lg border border-white/60 bg-white/80 text-slate-800 backdrop-blur-[2px] shadow-sm lg:pointer-fine:hidden transition-transform motion-safe:group-active/preview:scale-90 motion-reduce:transition-none ${ratio === 'circle'
                ? 'top-[15%] right-[15%]'
                : 'top-2 right-2'
              }`}
          >
            <CircleAlert
              className="size-4.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>
        </>
      }
    >
      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-80">
            <FlagPreview
              svg={svg}
              name={name}
              ratio={ratio}
              reduceMotion={reduceMotion}
            />
            <p role="status" className="py-4 text-center text-sm text-slate-500">
              Loading country details...
            </p>
          </div>
        }
      >
        <FlagDetailsContent
          id={id}
          name={name}
          initialSvg={svg}
          initialRatio={ratio}
          reduceMotion={reduceMotion}
        />
      </Suspense>
    </MorphingDialogue>
  );
}