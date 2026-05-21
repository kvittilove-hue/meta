import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 2200;
    let raf = 0;
    const tick = () => {
      const p = Math.min(1, (Date.now() - start) / duration);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 400);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[oklch(0.05_0.02_265)]"
        >
          <div className="font-mono text-xs uppercase tracking-[0.5em] text-muted-foreground mb-8">
            Ініціалізація сцени
          </div>
          <div className="h-px w-64 overflow-hidden bg-border">
            <motion.div
              className="h-full bg-gradient-to-r from-transparent via-[oklch(0.78_0.2_245)] to-transparent"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          <div className="mt-4 font-mono text-[10px] tracking-[0.3em] text-foreground">
            {Math.floor(progress * 100).toString().padStart(3, "0")}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
