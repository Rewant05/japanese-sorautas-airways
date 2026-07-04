import { useEffect, useState } from 'react';

type IdleDeadlineLike = {
  didTimeout: boolean;
  timeRemaining: () => number;
};

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: (deadline: IdleDeadlineLike) => void,
    options?: { timeout?: number }
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

type DeferredRenderOptions = {
  desktopDelay?: number;
  mobileDelay?: number;
  idleTimeout?: number;
  startAfterLoad?: boolean;
};

export function useDeferredRender({
  desktopDelay = 600,
  mobileDelay = 1400,
  idleTimeout = 3000,
  startAfterLoad = true,
}: DeferredRenderOptions = {}) {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (shouldRender) return;

    const idleWindow = window as IdleWindow;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const delay = isMobile ? mobileDelay : desktopDelay;
    let delayId: number | undefined;
    let idleId: number | undefined;
    let cancelled = false;

    const render = () => {
      if (!cancelled) {
        setShouldRender(true);
      }
    };

    const queueIdleRender = () => {
      if (idleWindow.requestIdleCallback) {
        idleId = idleWindow.requestIdleCallback(render, { timeout: idleTimeout });
        return;
      }

      delayId = window.setTimeout(render, 0);
    };

    const scheduleRender = () => {
      delayId = window.setTimeout(queueIdleRender, delay);
    };

    if (startAfterLoad && document.readyState !== 'complete') {
      window.addEventListener('load', scheduleRender, { once: true });
    } else {
      scheduleRender();
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', scheduleRender);

      if (delayId !== undefined) {
        window.clearTimeout(delayId);
      }

      if (idleId !== undefined && idleWindow.cancelIdleCallback) {
        idleWindow.cancelIdleCallback(idleId);
      }
    };
  }, [desktopDelay, idleTimeout, mobileDelay, shouldRender, startAfterLoad]);

  return shouldRender;
}
