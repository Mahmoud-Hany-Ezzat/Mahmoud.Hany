import { useEffect, useState } from "react";

// One shared promise: resolves once the page has fully loaded *and* the main
// thread is idle. The 3D bundle (~880 KB of three.js) is requested only after
// that, so the text, sonar and buttons never wait on WebGL.
let ready = false;
let readyPromise;

function whenIdleAfterLoad() {
  if (!readyPromise) {
    readyPromise = new Promise((resolve) => {
      const idle = () => {
        const done = () => {
          ready = true;
          performance.mark?.("3d-requested");
          resolve();
        };
        if ("requestIdleCallback" in window) window.requestIdleCallback(done, { timeout: 1500 });
        else setTimeout(done, 200);
      };
      if (document.readyState === "complete") idle();
      else window.addEventListener("load", idle, { once: true });
    });
  }
  return readyPromise;
}

export default function useAfterFirstPaint(enabled = true) {
  const [isReady, setIsReady] = useState(ready);

  useEffect(() => {
    if (!enabled || isReady) return;
    let cancelled = false;
    whenIdleAfterLoad().then(() => {
      if (!cancelled) setIsReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [enabled, isReady]);

  return enabled && isReady;
}
