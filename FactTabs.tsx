import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type Fact = { id: string; label: string; title: string; text: string };

export function FactTabs({ facts, archive }: { facts: Fact[]; archive: string }) {
  const [active, setActive] = useState(facts[0].id);
  const current = facts.find((f) => f.id === active) ?? facts[0];

  return (
    <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-20">
      {/* Tab list */}
      <div className="flex flex-row flex-wrap gap-3 lg:flex-col lg:gap-2">
        {facts.map((f, i) => {
          const isActive = f.id === active;
          return (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={`group relative overflow-hidden rounded-full border px-5 py-3 text-left text-sm transition-all duration-500 lg:rounded-md lg:px-5 lg:py-4 ${
                isActive
                  ? "border-[oklch(0.78_0.2_245)] bg-[oklch(0.78_0.2_245/0.08)] text-foreground shadow-[0_0_30px_oklch(0.78_0.2_245/0.35),inset_0_0_30px_oklch(0.78_0.2_245/0.05)]"
                  : "border-border bg-transparent text-muted-foreground hover:border-[oklch(0.78_0.2_245/0.5)] hover:text-foreground hover:shadow-[0_0_20px_oklch(0.78_0.2_245/0.15)]"
              }`}
            >
              <span className="flex items-center gap-3">
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                    isActive
                      ? "bg-[oklch(0.78_0.2_245)] shadow-[0_0_10px_oklch(0.78_0.2_245)]"
                      : "bg-muted-foreground/40 group-hover:bg-[oklch(0.78_0.2_245)]"
                  }`}
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display-font tracking-tight">{f.label}</span>
              </span>
              {isActive && (
                <motion.span
                  layoutId={`tab-glow-${archive}`}
                  className="absolute inset-0 -z-10 rounded-full lg:rounded-md"
                  transition={{ type: "spring", stiffness: 200, damping: 26 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Content panel */}
      <div className="relative min-h-[280px] overflow-hidden rounded-2xl glass p-8 md:p-12">
        <div className="pointer-events-none absolute -top-32 -right-32 h-72 w-72 rounded-full bg-[oklch(0.78_0.2_245/0.18)] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-[oklch(0.6_0.15_260/0.15)] blur-3xl" />

        <div className="relative">
          <div className="mb-6 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            <span>{archive}</span>
            <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
            <span className="text-[oklch(0.78_0.2_245)]">// active signal</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="display-font text-3xl md:text-5xl font-light leading-[1.05] text-foreground text-glow mb-6">
                {current.title}
              </h3>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground max-w-2xl">
                {current.text}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
