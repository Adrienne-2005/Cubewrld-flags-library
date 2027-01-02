import { motion, AnimatePresence, useIsPresent } from 'motion/react';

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

export default function FlagPreview({ svg, name, ratio, reduceMotion, overlay = null }) {
  return (
    <div className="relative aspect-3/2 w-full">
      <motion.div
        initial={false}
        animate={previewSizes[ratio] ?? previewSizes['2x1']}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-slate-50 shadow-md ring-2 ring-white"
        transition={{
          duration: reduceMotion ? 0 : 0.3,
          ease: 'easeInOut'
        }}
      >
        <AnimatePresence initial={false}>
          <FlagImage key={ratio} svg={svg} name={name} ratio={ratio} reduceMotion={reduceMotion} />
        </AnimatePresence>
        {overlay}
      </motion.div>
    </div>
  );
}