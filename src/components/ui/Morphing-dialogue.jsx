import { useState, useId } from 'react';
import { Dialog } from 'radix-ui';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';

export default function MorphingDialogue({ trigger, triggerClassName, label, title, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduceMotion = useReducedMotion();

  const layoutId = reduceMotion ? undefined : id;
  const transition = reduceMotion ? { duration: 0 } : {
    layout: {
      type: 'spring',
      stiffness: 380,
      damping: 32,
      mass: 0.8
    },
    opacity: {
      duration: 0.25,
      ease: 'easeInOut'
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button type="button" aria-label={label} className={triggerClassName}
        >
          <motion.span layoutId={layoutId} transition={transition}
            className="absolute inset-0 pointer-events-none" aria-hidden="true"
          />
          {trigger}
        </button>
      </Dialog.Trigger>

      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }}
                className="fixed inset-0 z-80 bg-slate-900/50 backdrop-blur-sm"
              />
            </Dialog.Overlay>

            <motion.div layoutRoot className="fixed inset-0 z-81 grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center p-3 sm:p-4 pointer-events-none">
              <Dialog.Content asChild aria-describedby={undefined}>
                <motion.section layoutId={layoutId} transition={transition} exit={{ opacity: 0 }} style={{ borderRadius: 16 }}
                  className="pointer-events-auto flex min-w-0 min-h-0 w-full max-w-2xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl outline-none"
                >
                  <header className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 p-4">
                    <Dialog.Title className="text-xl font-semibold">
                      {title}
                    </Dialog.Title>

                    <Dialog.Close className="btn btn-square size-9 min-h-0 bg-base-200 border-base-300 shadow-none" aria-label="Close dialog">
                      <X className="size-5" aria-hidden="true" />
                    </Dialog.Close>
                  </header>

                  <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain p-3 sm:p-6">
                    {children}
                  </div>
                </motion.section>
              </Dialog.Content>
            </motion.div>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}