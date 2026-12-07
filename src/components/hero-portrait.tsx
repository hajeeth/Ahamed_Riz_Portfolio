"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { usePerfProfile } from "@/hooks/use-perf-profile";

/**
 * Full-length portrait set in an arch. The arch is a lit surface so the dark
 * suit separates from the page; the head rises above its top edge. On a fine
 * pointer the figure and arch drift a few pixels in opposite directions.
 */
export default function HeroPortrait() {
  const { reducedMotion } = usePerfProfile();
  const frame = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const figX = useSpring(px, { stiffness: 80, damping: 18, mass: 0.6 });
  const figY = useSpring(py, { stiffness: 80, damping: 18, mass: 0.6 });

  const counterX = useTransform(figX, (n) => -n * 0.6);
  const counterY = useTransform(figY, (n) => -n * 0.6);

  useEffect(() => {
    if (reducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const rect = frame.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = (e.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
      const ny = (e.clientY - (rect.top + rect.height / 2)) / window.innerHeight;
      px.set(Math.max(-1, Math.min(1, nx * 2)) * 10);
      py.set(Math.max(-1, Math.min(1, ny * 2)) * 6);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reducedMotion, px, py]);

  return (
    <div
      ref={frame}
      className="relative mx-auto flex h-[430px] items-end justify-center sm:h-[520px] md:h-[600px] lg:h-[640px] xl:h-[700px]"
      style={{ aspectRatio: "0.52 / 1" }}
    >
      {/* the arch: a lit surface behind the figure */}
      <motion.div
        aria-hidden
        style={{ x: figX, y: figY, translateX: "-50%" }}
        className="absolute bottom-0 left-1/2 h-[80%] w-full overflow-hidden rounded-t-[999px] border border-white/10 bg-[linear-gradient(165deg,#f43f8e_0%,#a21caf_48%,#312e81_100%)] shadow-[0_30px_80px_-20px_rgba(225,29,116,0.45)]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_18%,rgba(255,255,255,0.28),transparent_70%)]" />
      </motion.div>

      {/* ground contact */}
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 h-4 w-[70%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-md"
      />

      {/* the portrait */}
      <motion.div
        style={{ x: counterX, y: counterY }}
        className="relative z-[1] h-full"
      >
        <Image
          src="/img/hajeeth-hero.webp"
          alt="Hajeeth Ahamed standing in a black suit and glasses, hands in pockets"
          width={483}
          height={1482}
          priority
          sizes="(max-width: 768px) 140px, 250px"
          className="h-full w-auto select-none object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]"
          draggable={false}
        />
      </motion.div>
    </div>
  );
}
