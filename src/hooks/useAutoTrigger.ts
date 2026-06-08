import { useEffect, useRef } from 'react';

export function useAutoTrigger(
  alreadyTriggered: boolean,
  isProcessing: boolean,
  triggerFn: () => Promise<void>,
) {
  const hasRun = useRef(false);

  useEffect(() => {
    if (!alreadyTriggered && !isProcessing && !hasRun.current) {
      hasRun.current = true;
      triggerFn();
    }
  }, [alreadyTriggered, isProcessing, triggerFn]);
}
