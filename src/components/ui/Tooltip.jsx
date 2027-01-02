import { Tooltip as RadixTooltip } from 'radix-ui';
import { motion, AnimatePresence } from 'motion/react';

export default function Tooltip({
  children,
  content,
  animationKey,
  reduceMotion = false,
  open,
  onOpenChange
}) {
  return (
    <RadixTooltip.Root open={open} onOpenChange={onOpenChange}>
      <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
      <RadixTooltip.Portal>
        <RadixTooltip.Content side="top" align="center" sideOffset={8} collisionPadding={12}
          className="z-100 pointer-events-none whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-xs text-white shadow-md"
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              key={animationKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.12 }}
              className="block"
            >
              {content}
            </motion.span>
          </AnimatePresence>
        </RadixTooltip.Content>
      </RadixTooltip.Portal>
    </RadixTooltip.Root>
  );
}