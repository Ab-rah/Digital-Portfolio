"use client";
/*!
 * AuroraBackground.tsx
 * React wrapper around /public/aurora-background.js — a dependency-free
 * WebGL fragment-shader "liquid aurora" effect (fBm noise + domain warping,
 * mouse drag, click ripple). See public/aurora-background.js for the engine
 * itself; this component just mounts a <canvas>, instantiates it, and tears
 * it down on unmount.
 *
 * Defaults below are deliberately tuned for THIS site: a pale, low-saturation
 * palette close to the paper-white background, low opacity, slow ambient
 * motion, and gentle mouse/ripple response — the brief was "blends in and
 * flows through minimally," not a loud animated hero. Override any prop to
 * use it elsewhere with a different feel.
 */
import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type Ref,
} from "react";

export interface AuroraColors {
  base?: string;
  edge?: string;
  glow?: string;
  highlight?: string;
}

export interface AuroraHandle {
  start: () => void;
  stop: () => void;
  setColors: (colors: AuroraColors) => void;
  setOptions: (opts: { mouseStrength?: number; speed?: number; rippleStrength?: number }) => void;
}

export interface AuroraBackgroundProps {
  ref?: Ref<AuroraHandle>;
  colors?: AuroraColors;
  mouseStrength?: number;
  speed?: number;
  rippleStrength?: number;
  fpsCap?: number;
  /** CSS opacity applied to the canvas itself — this is what makes it "blend in" rather than sit on top as a solid layer. */
  opacity?: number;
  /** "fixed" = full-viewport background layer, sits behind the whole site. "fill" = fills a positioned parent instead. */
  variant?: "fixed" | "fill";
  className?: string;
}

declare global {
  interface Window {
    AuroraBackground?: new (
      canvas: HTMLCanvasElement,
      options: Record<string, unknown>,
    ) => {
      start: () => void;
      stop: () => void;
      setColors: (colors: AuroraColors) => void;
      setOptions: (opts: Record<string, unknown>) => void;
      destroy: () => void;
    };
  }
}

/** Pale periwinkle / soft indigo glow / pale warm peach / white — reads as a
 *  faint tinted wash over the site's white paper background rather than a
 *  saturated neon gradient. Kept distinct from the pipeline-diagram accent
 *  colors (signal blue / verify green / warm amber) so the two never get
 *  visually confused — this is atmosphere, not information. */
const SITE_DEFAULT_COLORS: Required<AuroraColors> = {
  base: "#E3E9FE",
  edge: "#FCE4CE",
  glow: "#8DA3FA",
  highlight: "#FFFFFF",
};

export default function AuroraBackground({
  ref,
  colors,
  mouseStrength = 0.22,
  speed = 0.35,
  rippleStrength = 0.012,
  fpsCap = 60,
  opacity = 0.95,
  variant = "fixed",
  className,
}: AuroraBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const instanceRef = useRef<InstanceType<
    NonNullable<Window["AuroraBackground"]>
  > | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  const mergedColors = { ...SITE_DEFAULT_COLORS, ...colors };

  useImperativeHandle(
    ref,
    () => ({
      start: () => instanceRef.current?.start(),
      stop: () => instanceRef.current?.stop(),
      setColors: (c: AuroraColors) => instanceRef.current?.setColors(c),
      setOptions: (o) => instanceRef.current?.setOptions(o),
    }),
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // aurora-background.js is loaded via next/script(strategy="beforeInteractive")
    // in the root layout, so window.AuroraBackground should already exist. If
    // it somehow isn't ready yet (slow network, script blocked), poll briefly
    // rather than silently doing nothing.
    let cancelled = false;
    let instance: InstanceType<NonNullable<Window["AuroraBackground"]>> | null = null;
    let pollId: ReturnType<typeof setTimeout> | null = null;

    const tryInit = (attempt = 0) => {
      if (cancelled) return;
      if (!window.AuroraBackground) {
        if (attempt < 20) {
          pollId = setTimeout(() => tryInit(attempt + 1), 100);
        } else {
          setUnavailable(true);
        }
        return;
      }
      instance = new window.AuroraBackground(canvas, {
        colors: mergedColors,
        mouseStrength,
        speed,
        rippleStrength,
        fpsCap,
        onUnavailable: () => setUnavailable(true),
      });
      instanceRef.current = instance;
      instance.start();
    };
    tryInit();

    return () => {
      cancelled = true;
      if (pollId) clearTimeout(pollId);
      instance?.destroy();
      instanceRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (colors) instanceRef.current?.setColors(colors);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [colors?.base, colors?.edge, colors?.glow, colors?.highlight]);

  useEffect(() => {
    instanceRef.current?.setOptions({ mouseStrength, speed, rippleStrength });
  }, [mouseStrength, speed, rippleStrength]);

  if (unavailable) {
    // No WebGL / init failed — a static, equally subtle gradient using the
    // same palette, so the page never just goes flat white where the aurora
    // would have been.
    return (
      <div
        aria-hidden
        className={className ?? (variant === "fixed" ? "aurora-fixed" : "aurora-fill")}
        style={{
          opacity,
          background: `linear-gradient(135deg, ${mergedColors.base}, ${mergedColors.edge})`,
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={className ?? (variant === "fixed" ? "aurora-fixed" : "aurora-fill")}
      style={{ opacity }}
    />
  );
}
