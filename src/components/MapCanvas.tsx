import { Application } from "pixi.js";
import { useEffect, useRef } from "react";

export function MapCanvas() {
  const containerRef = useRef(null);
  const appRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    
    (async () => {
      const app = new Application();
      await app.init({ resizeTo: window });
      
      if (cancelled) { app.destroy(true); return; }
      
      appRef.current = app;
      containerRef.current.appendChild(app.canvas);
    })();

    return () => {
      cancelled = true;
      appRef.current?.destroy(true);
    };
  }, []);

  return <div ref={containerRef} />;
}