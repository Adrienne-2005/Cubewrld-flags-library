import { Check, LoaderCircle, ArrowDownToLine, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Tooltip from './Tooltip';

const actionIcons = {
  pending: LoaderCircle,
  success: Check,
  started: ArrowDownToLine,
  error: X
};

export default function ActionButton({ icon: DefaultIcon, status, onClick, label, messages, reduceMotion, announce }) {
  const Icon = actionIcons[status] || DefaultIcon;
  const pending = status === 'pending';
  const message = messages[status];
  const actionButtonClass = 'group/action relative inline-flex size-8 shrink-0 items-center justify-center rounded-md text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-slate-400 disabled:cursor-wait';

  const colors = {
    idle: 'text-slate-700',
    pending: 'text-slate-500 motion-safe:animate-spin',
    success: 'text-emerald-600',
    started: 'text-sky-600',
    error: 'text-red-500'
  };

  return (
    <Tooltip content={message} animationKey={status} reduceMotion={reduceMotion}>
      <motion.button type="button" disabled={pending} aria-busy={pending} aria-label={label} onClick={onClick} className={actionButtonClass}
        whileHover={reduceMotion || pending ? undefined : { scale: 1.12 }}
        whileTap={reduceMotion || pending ? undefined : { scale: 0.85 }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 22
        }}
      >
        <span className="relative inline-flex size-4 items-center justify-center">
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              key={status}
              initial={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.5,
                rotate: reduceMotion ? 0 : -45
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0
              }}
              exit={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.5,
                rotate: reduceMotion ? 0 : 45
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.15,
                ease: 'easeOut'
              }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Icon
                className={`size-4 ${colors[status]}`}
                aria-hidden="true"
              />
            </motion.span>
          </AnimatePresence>
        </span>

        <span
          role="status"
          aria-live={announce ? 'polite' : 'off'}
          className="sr-only"
        >
          {status !== 'idle' ? message : ''}
        </span>
      </motion.button>
    </Tooltip>
  );
}