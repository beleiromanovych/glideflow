"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";

type Mode = "RADIUS" | "FIRE";

type Ring = {
  label: string;
  mm?: number;
  grip: number; // 0..10
  glide: number; // 0..10
  note: string;
  bestFor: string[];
  tag?: "FLAT";
};

const RADIUS_RINGS: Ring[] = [
  {
    label: '1/4"',
    mm: 6.35,
    grip: 9,
    glide: 2,
    note: "Maximum bite. Powerful grip for hard stops and aggressive turns — at the cost of glide.",
    bestFor: [
      "Explosive skating",
      "Hard stops & tight turns",
      "Maximum edge bite",
    ],
  },
  {
    label: '5/16"',
    mm: 7.9,
    grip: 8,
    glide: 3,
    note: "High bite with a touch more speed than 1/4. Still very “grippy.”",
    bestFor: ["Strong edge control", "Quick cuts", "Aggressive feel"],
  },
  {
    label: '3/8"',
    mm: 9.5,
    grip: 7,
    glide: 4,
    note: "Classic all-around choice. Strong grip, still reasonably smooth on stride.",
    bestFor: [
      "Most hockey skaters",
      "Balanced performance",
      "Great starting point",
    ],
  },
  {
    label: '7/16"',
    mm: 11.1,
    grip: 6,
    glide: 5,
    note: "Neutral balance. A step toward more glide while keeping dependable bite.",
    bestFor: ["Balanced feel", "Mixed skill levels", "If 3/8 feels too sharp"],
  },
  {
    label: '1/2"',
    mm: 12.7,
    grip: 5,
    glide: 6,
    note: "Smoother and faster stride with forgiving edges. Very popular for comfort + control.",
    bestFor: ["Beginners", "Comfort & stability", "Smoother glide"],
  },
  {
    label: '9/16"',
    mm: 14.3,
    grip: 4,
    glide: 7,
    note: "More glide-forward. Edges still there, but less “grabby” on turns.",
    bestFor: ["Speed & efficiency", "Less drag", "Refining technique"],
  },
  {
    label: '5/8"',
    mm: 15.9,
    grip: 3,
    glide: 8,
    note: "Fast and efficient glide. Requires cleaner edges for strong turns/stops.",
    bestFor: ["Strong skaters", "Long sessions", "Speed over bite"],
  },
  {
    label: '11/16"',
    mm: 17.5,
    grip: 2,
    glide: 9,
    note: "Maximum glide. Minimal bite — technique matters. Very fast and smooth.",
    bestFor: ["Elite technique", "Speed preference", "Minimal drag"],
  },
  {
    label: "FLAT",
    tag: "FLAT",
    grip: 5,
    glide: 5,
    note: "Flat ring removes an existing hollow (resets the blade). Used before a major hollow change or to fix inconsistent prior sharpening.",
    bestFor: [
      "Reset / remove old hollow",
      "Major hollow change",
      "Fix uneven history",
    ],
  },
];

const FIRE_RINGS: Ring[] = [
  {
    label: '3/8" FIRE',
    mm: 9.5,
    grip: 7,
    glide: 6,
    note: "FIRE profile: strong bite with smoother glide. Confident without excessive drag.",
    bestFor: [
      "Players who want both",
      "Confidence on edges",
      "Modern performance feel",
    ],
  },
  {
    label: '1/2" FIRE',
    mm: 12.7,
    grip: 6,
    glide: 7,
    note: "Balanced FIRE setup. Smooth glide, dependable grip. Premium “all-rounder” feel.",
    bestFor: [
      "Most skaters",
      "Smooth but controlled",
      "Premium balanced option",
    ],
  },
  {
    label: '5/8" FIRE',
    mm: 15.9,
    grip: 5,
    glide: 8,
    note: "Glide-forward FIRE. Fast and efficient, while edges still feel connected.",
    bestFor: ["Speed", "Efficiency", "Less drag with control"],
  },
];

/* -------------------- Page -------------------- */

export default function HollowsPage() {
  const [mode, setMode] = useState<Mode>("RADIUS");
  const rings = useMemo(
    () => (mode === "RADIUS" ? RADIUS_RINGS : FIRE_RINGS),
    [mode],
  );

  const [index, setIndex] = useState(mode === "RADIUS" ? 2 : 1);

  useEffect(() => {
    setIndex(mode === "RADIUS" ? 2 : 1);
  }, [mode]);

  const current = rings[Math.min(index, rings.length - 1)];

  const canPrev = index > 0;
  const canNext = index < rings.length - 1;

  const prev = () => canPrev && setIndex((i) => i - 1);
  const next = () => canNext && setIndex((i) => i + 1);

  return (
    <main className="relative min-h-screen bg-black text-white px-6 py-20 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-black to-zinc-900" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between gap-6 flex-wrap">
          <div>
            <div className="text-white/45 uppercase tracking-[0.35em] text-xs mb-3">
              Hollow Guide
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Grip vs Glide.
            </h1>
            <p className="mt-4 text-white/60 max-w-2xl leading-relaxed">
              Hollow changes how your skates feel on ice. Smaller rings create
              deeper bite (more grip). Larger rings glide faster (less drag).
            </p>

            <p className="mt-4 text-white/65 max-w-2xl leading-relaxed">
              <span className="text-white font-semibold">
                Not sure what to choose?
              </span>{" "}
              We always help clients pick the best setup based on your skating
              style, level, weight, and how you want your edges to feel. If
              you’re unsure — book and we’ll recommend it for you.
            </p>
          </div>

          <Link
            href="/booking"
            className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-[1.02] transition"
          >
            Book Appointment
          </Link>
        </div>

        {/* Mode Toggle */}
        <div className="mt-10 flex items-center justify-center">
          <div className="rounded-full border border-white/10 bg-white/[0.04] p-1 flex gap-1">
            <button
              onClick={() => setMode("RADIUS")}
              className={`px-6 py-3 rounded-full text-sm tracking-wide transition ${
                mode === "RADIUS"
                  ? "bg-white text-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              RADIUS
            </button>
            <button
              onClick={() => setMode("FIRE")}
              className={`px-6 py-3 rounded-full text-sm tracking-wide transition ${
                mode === "FIRE"
                  ? "bg-white text-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              FIRE
            </button>
          </div>
        </div>

        {/* Selector + Explanation */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Ring selector card */}
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-8 overflow-hidden">
            <div className="absolute inset-0 -z-10 opacity-60">
              <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-cyan-500/10 blur-[160px] rounded-full" />
              <div className="absolute -bottom-52 right-[-200px] w-[700px] h-[700px] bg-blue-500/10 blur-[160px] rounded-full" />
            </div>

            {/* Title row */}
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={prev}
                disabled={!canPrev}
                className="px-4 py-3 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition disabled:opacity-25"
                aria-label="Previous ring"
              >
                ←
              </button>

              <div className="text-center">
                <div className="text-white/50 uppercase tracking-[0.35em] text-xs">
                  Ring Size
                </div>

                <div className="mt-3 text-5xl md:text-6xl font-bold tracking-tight">
                  {current.label}
                </div>

                <div className="mt-2 text-white/50 text-sm">
                  {current.tag === "FLAT"
                    ? "Flat ring (reset)"
                    : current.mm
                      ? `${current.mm} mm`
                      : mode === "FIRE"
                        ? "FIRE profile"
                        : ""}
                </div>
              </div>

              <button
                onClick={next}
                disabled={!canNext}
                className="px-4 py-3 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition disabled:opacity-25"
                aria-label="Next ring"
              >
                →
              </button>
            </div>

            {/* SWIPEABLE CAROUSEL */}
            <SwipeCarousel
              mode={mode}
              rings={rings}
              index={index}
              setIndex={setIndex}
            />

            {/* Grip/Glide */}
            <div className="mt-10 space-y-6">
              <StatBar label="Grip" value={current.grip} />
              <StatBar label="Glide" value={current.glide} />
            </div>

            <div className="mt-8 text-center text-white/40 text-sm">
              Tip: swipe left/right on mobile — just like the Sparx app.
            </div>
          </div>

          {/* Explanation panel */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <div className="text-white/45 uppercase tracking-[0.35em] text-xs">
              What you’re choosing
            </div>

            <h2 className="mt-4 text-2xl md:text-3xl font-bold tracking-tight">
              {current.tag === "FLAT"
                ? "Flat ring (reset)"
                : mode === "RADIUS"
                  ? "Traditional Radius hollow"
                  : "Sparx FIRE profile"}
            </h2>

            <p className="mt-4 text-white/65 leading-relaxed">{current.note}</p>

            <div className="mt-8">
              <div className="text-white/45 uppercase tracking-[0.35em] text-xs mb-4">
                Best for
              </div>
              <ul className="space-y-3">
                {current.bestFor.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-white/75">
                    <span className="mt-[6px] w-2 h-2 rounded-full bg-white/30" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="/booking"
                className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-[1.02] transition text-center"
              >
                Book this setup
              </Link>
              <Link
                href="/"
                className="px-8 py-4 rounded-full border border-white/20 text-white/80 hover:text-white hover:border-white transition text-center"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>

        {/* Process Cards — POP POP POP on scroll */}
        <PopSection />

        {/* Education */}
        <div className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-10">
          <div className="text-white/45 uppercase tracking-[0.35em] text-xs">
            Learn the basics
          </div>

          <h3 className="mt-4 text-2xl md:text-3xl font-bold tracking-tight">
            What is a hollow?
          </h3>

          <p className="mt-4 text-white/65 leading-relaxed max-w-3xl">
            Hollow is the concave groove ground into the bottom of your blade.
            It creates two edges. A deeper hollow increases bite (grip) but adds
            drag; a shallower hollow glides faster but needs cleaner technique.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <InfoTile
              title="More Grip"
              text="Hard stops, tight turns, strong bite — but less glide and more resistance."
            />
            <InfoTile
              title="More Glide"
              text="Smooth stride, speed, efficiency — but less bite if you rely heavily on edges."
            />
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center gap-4 text-center">
          <div className="text-white/60 max-w-2xl">
            Want the best setup without guessing? Book an appointment — we’ll
            recommend the ideal hollow for your skating style.
          </div>
          <Link
            href="/booking"
            className="px-10 py-4 bg-white text-black rounded-full font-semibold hover:scale-[1.02] transition"
          >
            Book Service
          </Link>
        </div>
      </div>
    </main>
  );
}

/* -------------------- Swipe carousel -------------------- */

function SwipeCarousel({
  mode,
  rings,
  index,
  setIndex,
}: {
  mode: Mode;
  rings: Ring[];
  index: number;
  setIndex: (i: number) => void;
}) {
  const clamp = (v: number) => Math.max(0, Math.min(rings.length - 1, v));

  return (
    <div className="relative flex items-center justify-center h-[240px] overflow-hidden">
      {/* ghost rings behind for depth */}
      <div className="absolute left-[-60px] top-1/2 -translate-y-1/2 opacity-20">
        <RingDisc
          label={rings[clamp(index - 2)]?.label}
          variant="side"
          mode={mode}
        />
      </div>
      <div className="absolute right-[-60px] top-1/2 -translate-y-1/2 opacity-20">
        <RingDisc
          label={rings[clamp(index + 2)]?.label}
          variant="side"
          mode={mode}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${mode}-${rings[index]?.label}`}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            const threshold = 80; // swipe distance threshold
            if (info.offset.x < -threshold) {
              setIndex(clamp(index + 1));
            } else if (info.offset.x > threshold) {
              setIndex(clamp(index - 1));
            }
          }}
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.96 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="cursor-grab active:cursor-grabbing"
        >
          <div className="flex items-center justify-center gap-10">
            <RingDisc
              label={rings[clamp(index - 1)]?.label}
              variant="side"
              mode={mode}
            />
            <RingDisc label={rings[index]?.label} variant="main" mode={mode} />
            <RingDisc
              label={rings[clamp(index + 1)]?.label}
              variant="side"
              mode={mode}
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* -------------------- Pop section (stagger) -------------------- */

function PopSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <div ref={ref} className="mt-16">
      <motion.div
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.16 } },
        }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <PopCard
          badge="01"
          title="Sparx Sharpener 3 Pro"
          text="Consistent, repeatable sharpening with controlled passes. Premium finish, reliable results."
        />
        <PopCard
          badge="02"
          title="Flat Ring (Reset)"
          text="We can remove an existing hollow to reset your blades — perfect before switching to a new hollow."
        />
        <PopCard
          badge="03"
          title="Sparx BEAM"
          text="We check edge evenness, get recommendations, and keep the machine aligned for precision sharpening."
        />
      </motion.div>
    </div>
  );
}

function PopCard({
  badge,
  title,
  text,
}: {
  badge: string;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18, scale: 0.98 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.55, ease: "easeOut" },
        },
      }}
      className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
    >
      <div className="text-white/40 uppercase tracking-[0.35em] text-xs">
        {badge}
      </div>
      <div className="mt-4 text-xl font-bold tracking-tight">{title}</div>
      <p className="mt-3 text-white/65 leading-relaxed">{text}</p>
    </motion.div>
  );
}

/* -------------------- UI pieces -------------------- */

function RingDisc({
  label,
  variant,
  mode,
}: {
  label?: string;
  variant: "main" | "side";
  mode: Mode;
}) {
  const isMain = variant === "main";
  const size = isMain ? 190 : 120;

  const ringColor =
    mode === "FIRE"
      ? "from-orange-500/70 via-red-500/70 to-orange-500/70"
      : "from-cyan-400/55 via-blue-400/55 to-cyan-400/55";

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <div
        className={`absolute inset-0 rounded-full bg-gradient-to-r ${ringColor} blur-[18px] opacity-40`}
      />
      <div className="absolute inset-[10px] rounded-full bg-black/80 border border-white/10" />
      <div
        className={`absolute inset-0 rounded-full border border-white/15 ${
          isMain ? "shadow-[0_30px_80px_rgba(0,0,0,0.7)]" : ""
        }`}
      />
      <div className="relative z-10 text-center">
        <div className="text-white/70 font-semibold tracking-tight">
          {label ?? ""}
        </div>
        {isMain && (
          <div className="mt-2 text-white/35 text-xs uppercase tracking-[0.35em]">
            {mode === "FIRE" ? "FIRE" : "Radius"}
          </div>
        )}
      </div>
    </div>
  );
}

function StatBar({ label, value }: { label: string; value: number }) {
  const segments = 10;
  const filled = Math.max(0, Math.min(segments, value));

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="text-white/70 font-medium">{label}</div>
        <div className="text-white/35 text-sm">{value}/10</div>
      </div>

      <div className="flex gap-1.5">
        {Array.from({ length: segments }).map((_, i) => {
          const on = i < filled;
          return (
            <motion.div
              key={i}
              initial={false}
              animate={{ opacity: on ? 1 : 0.22, scale: on ? 1 : 0.98 }}
              transition={{ duration: 0.25 }}
              className={`h-3 w-full rounded-sm ${on ? "bg-white" : "bg-white/30"}`}
            />
          );
        })}
      </div>
    </div>
  );
}

function InfoTile({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
      <div className="text-lg font-semibold tracking-tight">{title}</div>
      <p className="mt-3 text-white/65 leading-relaxed">{text}</p>
    </div>
  );
}
