import { useState, useRef, useEffect } from 'react';

export default function useActionStatus() {
  const [status, setStatus] = useState('idle');
  const busy = useRef(false);

  useEffect(function () {
    if (status === 'idle' || status === 'pending') return;

    const timer = setTimeout(function () {
      setStatus('idle');
    }, 2000);

    return function () {
      clearTimeout(timer);
    };
  }, [status]);

  function start() {
    if (busy.current) return false;

    busy.current = true;
    setStatus('pending');

    return true;
  }

  function finish(nextStatus) {
    busy.current = false;
    setStatus(nextStatus);
  }

  return { status, start, finish };
}