"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Robot as Bot, Buildings as Building2, Check, Cloud, Globe, Laptop, Lock, LockOpen, Cursor as MousePointer2, HardDrives as Server, DeviceMobile as Smartphone } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

const ACCENT = "var(--accent)";
const SURFACE = "bg-[#222222]";

/** Plain stage for an illustration: no frame, no background. */
function Stage({
  children,
  className,
  stageRef,
}: {
  children: ReactNode;
  className?: string;
  stageRef?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div ref={stageRef} className={cn("relative h-56 w-full", className)}>
      {children}
    </div>
  );
}

/** Cycles 0..count-1, advancing every `interval` ms while `active`. */
function useCycle(count: number, interval: number, active: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setI((v) => (v + 1) % count), interval);
    return () => clearInterval(t);
  }, [count, interval, active]);
  return i;
}

/** Drives a 0→`to` motion value in a loop: run, hold, reset. */
function useProgressLoop(
  active: boolean,
  { to = 1, run = 4.5, hold = 2.2 } = {},
) {
  const p = useMotionValue(0);
  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    (async () => {
      while (!cancelled) {
        p.set(0);
        await animate(p, to, { duration: run, ease: [0.45, 0, 0.25, 1] });
        if (cancelled) break;
        await new Promise((r) => setTimeout(r, hold * 1000));
      }
    })();
    return () => {
      cancelled = true;
      p.stop();
    };
  }, [active, p, to, run, hold]);
  return p;
}

function useSize(ref: React.RefObject<HTMLElement | null>) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) =>
      setSize({ w: e.contentRect.width, h: e.contentRect.height }),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}

/* ------------------------------------------------------------------ */
/* 1. Pixel-Perfect: a live design panel being fine-tuned              */
/* ------------------------------------------------------------------ */

const SWATCHES = [ACCENT, "#3b82f6", "#a855f7", "#f59e0b"];
const tuneSteps = [
  { radius: 4, swatch: 0, snap: false, target: "slider" },
  { radius: 20, swatch: 0, snap: false, target: "slider" },
  { radius: 20, swatch: 2, snap: false, target: "swatch" },
  { radius: 20, swatch: 2, snap: true, target: "toggle" },
] as const;
const R_MAX = 24;

export function PixelPerfectVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const step = useCycle(tuneSteps.length, 1500, inView);
  const s = tuneSteps[step];
  const color = SWATCHES[s.swatch];
  const spring = { type: "spring", stiffness: 160, damping: 20 } as const;

  // The cursor lives on the panel and springs to whichever control is being tuned.
  const panelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLSpanElement>(null);
  const swatchRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const panelSize = useSize(panelRef);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  useLayoutEffect(() => {
    const panel = panelRef.current?.getBoundingClientRect();
    if (!panel) return;
    const rel = (el: Element | null | undefined) => {
      const b = el?.getBoundingClientRect();
      return b ? { l: b.left - panel.left, t: b.top - panel.top, w: b.width, h: b.height } : null;
    };
    let pt: { x: number; y: number } | null = null;
    if (s.target === "slider") {
      const t = rel(trackRef.current);
      if (t) pt = { x: t.l + (t.w * s.radius) / R_MAX, y: t.t + t.h / 2 };
    } else if (s.target === "swatch") {
      const sw = rel(swatchRefs.current[s.swatch]);
      if (sw) pt = { x: sw.l + sw.w / 2, y: sw.t + sw.h / 2 };
    } else {
      const tg = rel(toggleRef.current);
      if (tg) pt = { x: s.snap ? tg.l + tg.w - 9 : tg.l + 9, y: tg.t + tg.h / 2 };
    }
    if (pt) setCursor(pt);
  }, [step, s, panelSize.w]);

  return (
    <Stage stageRef={ref} className="flex items-center justify-center">
      <div ref={panelRef} className={cn("relative w-[92%] max-w-[320px] rounded-2xl p-3.5 sm:w-[90%]", SURFACE)}>
        <motion.span
          className="pointer-events-none absolute left-0 top-0 z-20 text-black"
          initial={false}
          animate={{ x: cursor.x - 3, y: cursor.y - 2 }}
          transition={spring}
        >
          {/* solid white body + dark outline so it reads on both the dark panel and the white knob */}
          <MousePointer2 weight="fill" className="size-5 text-white" />
          <MousePointer2 weight="regular" className="absolute inset-0 size-5 text-black" />
        </motion.span>

        {/* live preview */}
        <motion.div
          className="flex h-16 items-center gap-2.5 px-3"
          initial={false}
          animate={{ borderRadius: s.radius, backgroundColor: color }}
          transition={spring}
        >
          <motion.div
            className="size-8 shrink-0 bg-white/90"
            initial={false}
            animate={{ borderRadius: s.radius * 0.6 }}
            transition={spring}
          />
          <div className="flex-1 space-y-1.5">
            <div className="h-1.5 w-3/4 rounded-full bg-black/45" />
            <div className="h-1.5 w-1/2 rounded-full bg-black/25" />
          </div>
        </motion.div>

        {/* radius slider */}
        <div className="mt-3.5">
          <div className="flex justify-between text-[11px]">
            <span className="text-white/45">Corner radius</span>
            <span className="tabular-nums text-white/80">{s.radius}px</span>
          </div>
          <div ref={trackRef} className="relative mt-2 h-1.5 rounded-full bg-white/[0.08]">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-white/60"
              initial={false}
              animate={{ width: `${(s.radius / R_MAX) * 100}%` }}
              transition={spring}
            />
            <motion.div
              className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
              initial={false}
              animate={{ left: `${(s.radius / R_MAX) * 100}%` }}
              transition={spring}
            />
          </div>
        </div>

        {/* colour */}
        <div className="mt-3.5 flex items-center justify-between">
          <span className="text-[11px] text-white/50">Fill</span>
          <div className="flex gap-1.5">
            {SWATCHES.map((c, i) => (
              <motion.span
                key={c}
                ref={(el) => {
                  swatchRefs.current[i] = el;
                }}
                className="relative grid size-4 place-items-center rounded-full"
                style={{ backgroundColor: c }}
                initial={false}
                animate={{ scale: i === s.swatch ? 1.2 : 1 }}
                transition={spring}
              >
                {i === s.swatch && <span className="size-1.5 rounded-full bg-white" />}
              </motion.span>
            ))}
          </div>
        </div>

        {/* snap toggle */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-[11px] text-white/50">Snap to pixel grid</span>
          <motion.span
            ref={toggleRef}
            className="relative flex h-[18px] w-8 items-center rounded-full px-0.5"
            initial={false}
            animate={{ backgroundColor: s.snap ? ACCENT : "rgba(255,255,255,0.1)" }}
            transition={{ duration: 0.25 }}
          >
            <motion.span
              className="relative size-3.5 rounded-full bg-white"
              initial={false}
              animate={{ x: s.snap ? 14 : 0 }}
              transition={spring}
            />
          </motion.span>
        </div>
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Security: data is encrypted in transit, checks light up          */
/* ------------------------------------------------------------------ */

const PLAIN = '{"user":"alex","pin":"4921"}';
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
const CIPHER = Array.from(PLAIN, (_, i) => GLYPHS[(i * 37 + 11) % GLYPHS.length]).join("");
const T_PLAIN = 24; // ticks (50ms) showing plaintext
const T_ENC = 22; // ticks scrambling
const T_HOLD = 46; // ticks holding ciphertext
const T_TOTAL = T_PLAIN + T_ENC + T_HOLD;
const BADGES = ["TLS 1.3", "AES-256", "OWASP"];

function Packets({ encrypted }: { encrypted?: boolean }) {
  return (
    <div className="relative mx-2 h-1 flex-1 rounded-full bg-white/[0.06]">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className={cn(
            "absolute top-1/2 h-1.5 w-3 -translate-y-1/2 rounded-full",
            encrypted ? "bg-accent" : "bg-white/45",
          )}
          animate={{ left: ["-6%", "94%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
        />
      ))}
    </div>
  );
}

export function SecurityVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => setTick((v) => (v + 1) % T_TOTAL), 50);
    return () => clearInterval(t);
  }, [inView]);

  const phase = tick < T_PLAIN ? "plain" : tick < T_PLAIN + T_ENC ? "enc" : "done";
  const k = phase === "plain" ? 0 : phase === "enc" ? Math.floor(((tick - T_PLAIN) / T_ENC) * PLAIN.length) : PLAIN.length;
  const locked = phase !== "plain";
  const badgeOn = (i: number) => phase === "done" && tick - T_PLAIN - T_ENC >= i * 5;

  return (
    <Stage stageRef={ref} className="flex flex-col justify-center gap-4">
      {/* transport */}
      <div className="flex items-center">
        <div className={cn("grid size-10 shrink-0 place-items-center rounded-xl", SURFACE)}>
          <Laptop className="size-[18px] text-white/60" />
        </div>
        <Packets />
        <motion.div
          className="grid size-11 shrink-0 place-items-center rounded-xl"
          initial={false}
          animate={{ backgroundColor: locked ? ACCENT : "#222222", scale: locked ? [1, 1.12, 1] : 1 }}
          transition={{ duration: 0.35 }}
        >
          {locked ? (
            <Lock className="size-5 text-black" />
          ) : (
            <LockOpen className="size-5 text-white/60" />
          )}
        </motion.div>
        <Packets encrypted />
        <div className={cn("grid size-10 shrink-0 place-items-center rounded-xl", SURFACE)}>
          <Server className="size-[18px] text-white/60" />
        </div>
      </div>

      {/* payload */}
      <div className={cn("rounded-xl px-3 py-2.5", SURFACE)}>
        <div className="flex items-center justify-between text-[10px]">
          <span className="text-white/40">Payload</span>
          <span className={cn("font-medium", phase === "done" ? "text-accent" : "text-white/50")}>
            {phase === "plain" ? "Plaintext" : phase === "enc" ? "Encrypting…" : "Encrypted"}
          </span>
        </div>
        <p className="mt-1.5 overflow-hidden whitespace-nowrap font-mono text-[11px] leading-none sm:text-xs">
          {Array.from(PLAIN, (ch, i) => {
            if (i < k) return <span key={i} className="text-accent">{CIPHER[i]}</span>;
            if (phase === "enc" && i < k + 5)
              return (
                <span key={i} className="text-white/40">
                  {GLYPHS[(tick * 7 + i * 13) % GLYPHS.length]}
                </span>
              );
            return <span key={i} className="text-white/75">{ch}</span>;
          })}
        </p>
      </div>

      {/* checks */}
      <div className="flex gap-2">
        {BADGES.map((b, i) => (
          <span
            key={b}
            className={cn(
              "flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-medium transition-colors duration-300",
              badgeOn(i) ? "bg-accent/15 text-accent" : "bg-white/[0.04] text-white/30",
            )}
          >
            <Check className={cn("size-3 transition-opacity duration-300", badgeOn(i) ? "opacity-100" : "opacity-0")} />
            {b}
          </span>
        ))}
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Scalable: growth bars that rise with a live counter              */
/* ------------------------------------------------------------------ */

const bars = [18, 24, 22, 31, 36, 34, 45, 52, 58, 66, 78, 92];

function Bar({ i, h, p }: { i: number; h: number; p: MotionValue<number> }) {
  const start = (i / bars.length) * 0.75;
  const target = useTransform(p, [start, start + 0.2], [0, 1], { clamp: true });
  const scaleY = useSpring(target, { stiffness: 220, damping: 16, mass: 0.6 });
  const hot = i >= bars.length - 3;
  return (
    <div className="relative flex h-full flex-1 items-end">
      <motion.div
        className={cn(
          "w-full origin-bottom rounded-t-[5px] rounded-b-[2px]",
          hot ? "bg-gradient-to-t from-accent/50 to-accent" : "bg-white/[0.09]",
        )}
        style={{ height: `${h}%`, scaleY }}
      />
    </div>
  );
}

export function ScalableVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const p = useProgressLoop(inView, { run: 2.6, hold: 3 });
  const users = useTransform(p, (v) => `${(v * 248).toFixed(0)}k`);
  const growth = useTransform(p, (v) => `+${Math.round(v * 412)}%`);

  return (
    <Stage stageRef={ref} className="flex flex-col">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-white/40">
            Active users
          </p>
          <motion.p className="text-3xl font-semibold tabular-nums text-white">
            {users}
          </motion.p>
        </div>
        <motion.span className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-semibold tabular-nums text-accent">
          {growth}
        </motion.span>
      </div>

      <div className="relative mt-4 flex flex-1 items-end gap-1.5">
        {bars.map((h, i) => (
          <Bar key={i} i={i} h={h} p={p} />
        ))}
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Any project: every kind of build flows through one team          */
/* ------------------------------------------------------------------ */

const kinds = [
  { label: "Web apps", icon: Globe },
  { label: "Mobile apps", icon: Smartphone },
  { label: "SaaS platforms", icon: Cloud },
  { label: "AI products", icon: Bot },
  { label: "ERP & CRM", icon: Building2 },
  { label: "Cybersecurity", icon: Lock },
];

export function AnyProjectVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const { w, h } = useSize(ref);
  const active = useCycle(kinds.length, 1700, inView);

  const cx = w / 2;
  const cy = h / 2 - 14;
  const rx = Math.min(w * 0.38, 230);
  const ry = h * 0.32;
  const pos = (i: number) => {
    const a =
      (i / kinds.length) * Math.PI * 2 - Math.PI / 2 + Math.PI / kinds.length;
    return { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
  };

  return (
    <Stage stageRef={ref}>
      {w > 0 && (
        <>
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 ${w} ${h}`}
          >
            {kinds.map((_, i) => {
              const { x, y } = pos(i);
              const on = i === active;
              return (
                <g key={i}>
                  <line
                    x1={x}
                    y1={y}
                    x2={cx}
                    y2={cy}
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth={1.5}
                  />
                  <motion.line
                    x1={x}
                    y1={y}
                    x2={cx}
                    y2={cy}
                    stroke={ACCENT}
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    initial={false}
                    animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                    transition={{
                      duration: on ? 0.7 : 0.35,
                      ease: "easeInOut",
                      delay: on ? 0.15 : 0,
                    }}
                  />
                  {on && (
                    <motion.circle
                      key={`pulse-${active}`}
                      r={3.5}
                      fill={ACCENT}
                      initial={{ cx: x, cy: y, opacity: 0 }}
                      animate={{
                        cx: [x, cx],
                        cy: [y, cy],
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: 0.9,
                        ease: "easeIn",
                        delay: 0.25,
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {kinds.map(({ label, icon: Icon }, i) => {
            const { x, y } = pos(i);
            const on = i === active;
            return (
              <motion.div
                key={label}
                className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl"
                style={{ left: x, top: y }}
                initial={false}
                animate={{
                  backgroundColor: on ? ACCENT : "#222222",
                  scale: on ? 1.12 : 1,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <Icon
                  className={cn(
                    "size-5 transition-colors duration-300",
                    on ? "text-black" : "text-white/50",
                  )}
                />
              </motion.div>
            );
          })}

          <motion.div
            key={`hub-${active}`}
            className="absolute grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[22px] bg-[#272727]"
            style={{ left: cx, top: cy }}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1, 1.1, 1] }}
            transition={{
              duration: 0.8,
              times: [0, 0.55, 0.75, 1],
              delay: 0.5,
            }}
          >
            <Image
              src="/tw.svg"
              alt="Trawerse"
              width={36}
              height={36}
              className="size-9"
            />
          </motion.div>

          <div className="absolute inset-x-0 bottom-0 flex h-6 justify-center overflow-hidden">
            <span
              key={active}
              className="animate-caption-in text-xs font-medium text-white/60 motion-reduce:animate-none"
            >
              Building{" "}
              <span className="text-accent">{kinds[active].label}</span>
            </span>
          </div>
        </>
      )}
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* 5. On time: the plan fills in and lands ahead of the deadline       */
/* ------------------------------------------------------------------ */

const phases = [
  { label: "Discovery", start: 0, end: 0.14 },
  { label: "Design", start: 0.1, end: 0.34 },
  { label: "Build", start: 0.28, end: 0.72 },
  { label: "QA", start: 0.58, end: 0.84 },
  { label: "Launch", start: 0.82, end: 0.92 },
];
const FINISH = 0.92; // plan completes here; deadline is at 1.0
const DAYS = 56;

function Phase({
  start,
  end,
  p,
}: {
  start: number;
  end: number;
  p: MotionValue<number>;
}) {
  const scaleX = useTransform(p, [start, end], [0, 1], { clamp: true });
  const doneRaw = useTransform(p, [end - 0.004, end], [0, 1], { clamp: true });
  const done = useSpring(doneRaw, { stiffness: 400, damping: 18 });
  return (
    <div className="relative h-3">
      <motion.span
        className="absolute top-1/2 z-10 grid size-4 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-black"
        style={{ left: `${end * 100}%`, scale: done, opacity: doneRaw }}
      >
        <Check className="size-2.5" />
      </motion.span>
      <div
        className="absolute inset-y-0 overflow-hidden rounded-full bg-white/[0.06]"
        style={{ left: `${start * 100}%`, width: `${(end - start) * 100}%` }}
      >
        <motion.div
          className="h-full origin-left rounded-full bg-gradient-to-r from-accent/60 to-accent"
          style={{ scaleX }}
        />
      </div>
    </div>
  );
}

export function OnTimeVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const p = useProgressLoop(inView, { to: FINISH, run: 4.6, hold: 2.6 });
  const left = useTransform(p, (v) => `${v * 100}%`);
  const day = useTransform(
    p,
    (v) => `Day ${Math.max(1, Math.round(v * DAYS))}`,
  );
  const done = useTransform(p, [FINISH - 0.01, FINISH], [0, 1]);
  const doneY = useTransform(done, [0, 1], [6, 0]);

  return (
    <Stage stageRef={ref} className="flex flex-col">
      <div className="flex items-center justify-between">
        <p className="text-sm text-white/50">
          <motion.span className="font-semibold tabular-nums text-white">
            {day}
          </motion.span>{" "}
          of {DAYS}
        </p>
        <motion.span
          className="flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-black"
          style={{ opacity: done, y: doneY }}
        >
          <Check className="size-3" /> Shipped 4 days early
        </motion.span>
      </div>

      <div className="mt-4 grid flex-1 grid-cols-[4.5rem_1fr] gap-x-3">
        <div className="flex flex-col justify-around">
          {phases.map((ph) => (
            <span key={ph.label} className="text-xs text-white/45">
              {ph.label}
            </span>
          ))}
        </div>

        <div className="relative">
          <div className="absolute inset-y-0 right-0 w-[8%] rounded-lg bg-white/[0.035]" />
          <span className="absolute -bottom-5 right-0 text-[10px] uppercase tracking-wider text-white/35">
            Deadline
          </span>

          <div className="relative flex h-full flex-col justify-around">
            {phases.map((ph) => (
              <Phase key={ph.label} start={ph.start} end={ph.end} p={p} />
            ))}
          </div>

          <motion.div
            className="absolute inset-y-0 w-0.5 -translate-x-1/2 rounded-full bg-white/80"
            style={{ left }}
          >
            <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-white" />
          </motion.div>
        </div>
      </div>
      <div className="h-4" />
    </Stage>
  );
}
