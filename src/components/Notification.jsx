import { CircleCheck, CircleX, Info, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const variants = {
  success: {
    icon: CircleCheck,
    style: 'bg-emerald-100 border-emerald-200 text-emerald-800'
  },
  error: {
    icon: CircleX,
    style: 'bg-red-100 border-red-200 text-red-800'
  },
  info: {
    icon: Info,
    style: 'bg-sky-100 border-sky-200 text-sky-800'
  }
};

export default function Notification({ notice, onClose }) {
  const reduceMotion = useReducedMotion();
  const variant = variants[notice?.type] ?? variants.info;
  const Icon = variant.icon;

  return (
    <AnimatePresence>
      {notice && (
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          role={notice.type === 'error' ? 'alert' : 'status'}
          className={`fixed bottom-4 left-4 right-4 sm:left-auto sm:w-100 z-70 flex items-center gap-3 rounded-xl border p-4 shadow-lg ${variant.style}`}
        >
          <Icon className="size-6 shrink-0" aria-hidden="true" />
          <p className="flex-1 text-sm">{notice.message}</p>

          <button type="button" onClick={onClose} aria-label="Dismiss notification" className="cursor-pointer rounded-md p-1 hover:bg-black/5">
            <X className="size-4" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}