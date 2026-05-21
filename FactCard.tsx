import { motion } from "framer-motion";

export function FactCard({
  index,
  title,
  text,
  number,
}: {
  index: number;
  title: string;
  text: string;
  number: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl glass p-8 transition-colors hover:border-[oklch(0.78_0.2_245/0.4)]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
        <div className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-[oklch(0.78_0.2_245/0.25)] blur-3xl" />
      </div>
      <div className="relative">
        <div className="mb-8 flex items-center justify-between">
          <span className="font-mono text-xs tracking-[0.3em] text-muted-foreground">{number}</span>
          <span className="h-px flex-1 mx-4 bg-gradient-to-r from-transparent via-border to-transparent" />
          <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.78_0.2_245)] shadow-[0_0_12px_oklch(0.78_0.2_245)]" />
        </div>
        <h3 className="display-font text-2xl font-medium text-foreground mb-4 leading-tight">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
      </div>
    </motion.article>
  );
}
