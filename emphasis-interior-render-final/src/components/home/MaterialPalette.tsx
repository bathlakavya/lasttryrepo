"use client";

import { motion } from "framer-motion";
import { RevealLine } from "@/components/motion/ScrollReveal";

const MATERIALS = [
  {
    code: "MAT — 01",
    name: "Fluted Walnut & White Oak",
    finish: "Open-pore matte PU",
    note: "Warm vertical rhythm for feature walls, wardrobes, and concealed doors.",
    swatch: "from-[#4A3525] via-[#362519] to-[#231810]",
  },
  {
    code: "MAT — 02",
    name: "Honed Travertine & Quartz",
    finish: "Low-sheen mineral seal",
    note: "Monolithic islands, plinths, and cool-underfoot living room floors.",
    swatch: "from-[#D9CEBE] via-[#BFB29E] to-[#968975]",
  },
  {
    code: "MAT — 03",
    name: "Champagne Brushed Brass",
    finish: "Satin hairline anodised",
    note: "Restrained architectural inlays, sconces, and custom hardware.",
    swatch: "from-[#DEC593] via-[#C8A96E] to-[#8E774D]",
  },
  {
    code: "MAT — 04",
    name: "Textured Limewash Plaster",
    finish: "Breathable mineral coat",
    note: "Soft, glare-free walls that shift tone with Patna's afternoon light.",
    swatch: "from-[#35322E] via-[#262320] to-[#171513]",
  },
];

export function MaterialPalette() {
  return (
    <section className="bg-charcoal py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <RevealLine className="mb-14" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-gold mb-3">
              Tactile Library
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-ivory">
              A Palette Built to Age Quietly
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-ivory-dim leading-relaxed">
            Every surface is selected for how it feels in the hand, absorbs glare, and
            weathers Bihar&apos;s climate—never for passing trends.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MATERIALS.map((m, idx) => (
            <motion.div
              key={m.code}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group border border-line bg-charcoal-soft p-5 hover:border-gold/60 transition-colors"
            >
              <div
                className={`h-28 w-full bg-gradient-to-br ${m.swatch} border border-line mb-5 transition-transform duration-500 ease-editorial group-hover:scale-[1.02]`}
              />
              <p className="text-[10px] uppercase tracking-[0.24em] text-gold">{m.code}</p>
              <h3 className="mt-1.5 font-serif text-xl text-ivory">{m.name}</h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-ivory-dim">
                {m.finish}
              </p>
              <p className="mt-3 text-xs text-ivory-muted leading-relaxed">{m.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
