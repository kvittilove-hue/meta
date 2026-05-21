import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Logo } from "@/components/Logo";
import { Loader } from "@/components/Loader";
import { FactTabs, type Fact } from "@/components/FactTabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const PlanetScene = lazy(() =>
  import("@/components/PlanetScene").then((m) => ({ default: m.PlanetScene })),
);

export const Route = createFileRoute("/")({
  component: Index,
});

const facts1: Fact[] = [
  {
    id: "kpi",
    label: "КПІ",
    title: "Наносупутники КПІ",
    text: "Київський політехнічний інститут бере участь у створенні українських наносупутників для наукових досліджень та освітніх програм. Такі супутники допомагають студентам і науковцям розвивати сучасні космічні технології та інженерію.",
  },
  {
    id: "kadeniuk",
    label: "Каденюк",
    title: "Леонід Каденюк",
    text: "Леонід Каденюк — перший астронавт незалежної України. У 1997 році він здійснив політ у космос на шатлі Columbia в межах місії NASA STS-87. Під час місії проводив наукові експерименти, пов'язані з рослинами та біологічними процесами в умовах невагомості.",
  },
  {
    id: "kondratiuk",
    label: "Кондратюк",
    title: "Юрій Кондратюк",
    text: "Юрій Кондратюк — український інженер та один із піонерів космонавтики. Саме він запропонував ідею траєкторії польоту до Місяця, яку пізніше використала програма Apollo NASA. Його наукові праці стали фундаментом для майбутніх космічних місій.",
  },
];

const facts2: Fact[] = [
  {
    id: "zenit",
    label: "Ракета «Зеніт»",
    title: "Ракета «Зеніт»",
    text: "«Зеніт» — українська ракета-носій, розроблена конструкторським бюро «Південне». Вона використовувалась для запуску супутників на орбіту та вважалась однією з найекологічніших ракет свого часу завдяки сучасним технологіям палива.",
  },
  {
    id: "uasat",
    label: "UASAT",
    title: "Супутники UASAT",
    text: "Проєкти UASAT — це українські супутникові розробки, спрямовані на розвиток космічних технологій та дослідження Землі. Вони демонструють потенціал української інженерії у сфері малих супутників.",
  },
  {
    id: "sich1",
    label: "Січ-1",
    title: "Січ-1",
    text: "«Січ-1» — перший український супутник дистанційного зондування Землі, запущений у 1995 році. Його використовували для спостереження за атмосферою, океанами та поверхнею планети.",
  },
];

function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

function Index() {
  const mounted = useMounted();
  const [openFact, setOpenFact] = useState<Fact | null>(null);

  return (
    <div id="top" className="relative min-h-screen grain text-foreground">
      <Loader />
      <Logo />

      {/* Top right — Merch button */}
      <div className="fixed right-6 top-6 z-40 md:right-10 md:top-8">
        <a
          href="#merch"
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[oklch(0.78_0.2_245/0.4)] bg-[oklch(0.78_0.2_245/0.08)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.35em] text-foreground backdrop-blur-md transition-all duration-500 hover:border-[oklch(0.78_0.2_245)] hover:bg-[oklch(0.78_0.2_245/0.15)] hover:shadow-[0_0_30px_oklch(0.78_0.2_245/0.5)]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.78_0.2_245)] shadow-[0_0_10px_oklch(0.78_0.2_245)]" />
          Мерч
        </a>
      </div>

      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          {mounted && (
            <Suspense fallback={null}>
              <PlanetScene
                modelUrl="/models/planet1.glb"
                variant="primary"
                scale={1.4}
                markers={[
                  { position: [1.3, 0.6, 0.4], label: "Каденюк" },
                  { position: [-1.1, -0.3, 0.8], label: "Кондратюк" },
                  { position: [0.2, 1.2, -0.6], label: "КПІ" },
                ]}
              />
            </Suspense>
          )}
        </div>

        {/* Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,oklch(0.05_0.02_265/0.7)_85%)]" />

        {/* Hero text overlay */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-end pb-20 px-6 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 2.4 }}
            className="text-center max-w-3xl"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground mb-4">
              Розділ I · Об'єкт A-001
            </div>
            <h1 className="kharkiv-font text-6xl md:text-8xl lg:text-9xl font-normal text-foreground text-glow leading-[0.95]">
              Україна<br/>
              <span className="text-[oklch(0.85_0.12_245)]">у космосі</span>
            </h1>
            <p className="mt-6 text-sm md:text-base text-muted-foreground max-w-md mx-auto">
              Інтерактивна подорож крізь історію української космонавтики. Обертайте планету — кожна точка має значення.
            </p>

            <div className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-3">
              {facts1.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setOpenFact(f)}
                  className="group relative overflow-hidden rounded-full border border-[oklch(0.78_0.2_245/0.4)] bg-background/30 backdrop-blur-md px-6 py-3 font-mono text-[11px] uppercase tracking-[0.3em] text-foreground transition-all duration-500 hover:border-[oklch(0.78_0.2_245)] hover:bg-[oklch(0.78_0.2_245/0.12)] hover:shadow-[0_0_30px_oklch(0.78_0.2_245/0.5)] active:scale-95"
                >
                  <span className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-[oklch(0.78_0.2_245/0.15)] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  {f.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
        >
          ↓ scroll
        </motion.div>
      </section>

      {/* FACTS 1 */}
      <section className="relative px-6 py-32 md:px-12 md:py-40">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20 max-w-2xl"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.5em] text-[oklch(0.78_0.2_245)] mb-6">
              Архів · 01
            </div>
            <h2 className="display-font text-4xl md:text-6xl font-light leading-tight">
              Україна і космос
            </h2>
            <p className="mt-6 text-muted-foreground max-w-lg">
              Три фрагменти памʼяті, що формують орбіту нашого космічного спадку.
            </p>
          </motion.div>

          <FactTabs facts={facts1} archive="Архів · 01" />
        </div>
      </section>

      {/* HERO 2 — second planet */}
      <section className="relative h-[100vh] w-full overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 top-[20%] md:top-[25%]">
          {mounted && (
            <Suspense fallback={null}>
              <PlanetScene modelUrl="/models/planet2.glb" variant="secondary" scale={1.0} />
            </Suspense>
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,oklch(0.03_0.01_265/0.85)_85%)]" />

        <div className="pointer-events-none absolute inset-x-0 top-20 flex flex-col items-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground mb-4">
              Розділ II · Об'єкт A-002
            </div>
            <h2 className="kharkiv-font text-5xl md:text-7xl lg:text-8xl font-normal text-foreground text-glow leading-[0.95]">
              Глибший<br/>
              <span className="text-[oklch(0.75_0.12_250)]">горизонт</span>
            </h2>
          </motion.div>
        </div>
      </section>

      {/* FACTS 2 */}
      <section className="relative px-6 py-32 md:px-12 md:py-40">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-20 max-w-2xl"
          >
            <div className="font-mono text-[10px] uppercase tracking-[0.5em] text-[oklch(0.78_0.2_245)] mb-6">
              Архів · 02
            </div>
            <h2 className="display-font text-4xl md:text-6xl font-light leading-tight">
              Інженерія<br/>далеких орбіт
            </h2>
          </motion.div>

          <FactTabs facts={facts2} archive="Архів · 02" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative border-t border-border px-6 py-16 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground mb-4">
                Кінець передачі
              </div>
              <p className="display-font text-3xl md:text-5xl font-light max-w-md leading-tight">
                Все, що ми бачимо — лише початок.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Координати</div>
                <div>49.0°N · 32.0°E</div>
                <div className="text-muted-foreground">Київ · Земля</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">Сигнал</div>
                <div>META / 2026</div>
                <div className="text-muted-foreground">v.001 stable</div>
              </div>
            </div>
          </div>
          <div className="mt-16 flex flex-col gap-2 border-t border-border pt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:flex-row md:items-center md:justify-between">
            <span>© META · усі сигнали збережено</span>
            <span>Made under the stars</span>
          </div>
        </div>
      </footer>

      {/* Fact popup */}
      <Dialog open={!!openFact} onOpenChange={(o) => !o && setOpenFact(null)}>
        <DialogContent className="max-w-2xl border-[oklch(0.78_0.2_245/0.3)] bg-[oklch(0.08_0.05_265/0.95)] backdrop-blur-2xl shadow-[0_0_80px_oklch(0.78_0.2_245/0.3)]">
          <div className="pointer-events-none absolute -top-32 -right-32 h-64 w-64 rounded-full bg-[oklch(0.78_0.2_245/0.25)] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-[oklch(0.6_0.15_260/0.2)] blur-3xl" />
          <div className="relative">
            <div className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-[oklch(0.78_0.2_245)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.78_0.2_245)] animate-pulse-glow" />
              Архівний запис
            </div>
            <DialogHeader>
              <DialogTitle className="kharkiv-font text-3xl md:text-4xl font-normal leading-tight text-foreground text-glow">
                {openFact?.title}
              </DialogTitle>
              <DialogDescription className="pt-4 text-base leading-relaxed text-muted-foreground">
                {openFact?.text}
              </DialogDescription>
            </DialogHeader>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
