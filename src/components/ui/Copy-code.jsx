import { Copy } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import ActionButton from './Action-button.jsx';
import useActionStatus from '../../hooks/useActionStatus.js';

const copyMessages = {
  idle: 'Copy code',
  pending: 'Copying...',
  success: 'Copied!',
  error: 'Copy failed'
};

export default function CopyCode({ code }) {
  const action = useActionStatus();
  const reduceMotion = useReducedMotion();

  async function copyCode() {
    if (!action.start()) return;

    try {
      await navigator.clipboard.writeText(code);
      action.finish('success');
    } catch (error) {
      console.error('Failed to copy code:', error);
      action.finish('error');
    }
  }

  return (
    <div className="flex items-center gap-2">
      {action.status === 'success' && (
        <span className="text-xs font-medium text-emerald-600" aria-hidden="true">
          Copied!
        </span>
      )}

      <ActionButton
        icon={Copy}
        status={action.status}
        onClick={copyCode}
        label="Copy code"
        messages={copyMessages}
        reduceMotion={reduceMotion}
        announce={true}
        tooltipPlacement="top"
      />
    </div>
  );
}