"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { nav, profile } from "@/content/portfolio";

export default function Header() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => Boolean(el));
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-paper/[0.86] backdrop-blur-md backdrop-saturate-150 transition-colors duration-300 ${
        stuck ? "border-rule" : "border-transparent"
      }`}
    >
      <div className="relative mx-auto flex max-w-[1180px] items-center gap-6 px-[clamp(20px,5vw,64px)] py-3.5">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display text-[15px] font-semibold tracking-[-0.01em] no-underline"
        >
          <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-signal" aria-hidden />
          {profile.shortName}
          <span className="font-mono text-[11px] font-normal tracking-[0.04em] text-ink-3">
            {profile.role}
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="primary-nav"
          className="ml-auto rounded-sm border border-rule px-3 py-2 font-mono text-xs text-ink md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="primary-nav"
          aria-label="Primary"
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-full flex-col items-stretch gap-0.5 border-b border-rule bg-paper px-[clamp(20px,5vw,64px)] pb-4 pt-2 md:ml-auto md:flex md:static md:flex-row md:items-center md:gap-1 md:border-0 md:p-0`}
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`rounded-sm px-3 py-2 text-sm no-underline transition-colors ${
                active === item.href
                  ? "bg-signal-soft text-signal"
                  : "text-ink-2 hover:bg-surface hover:text-ink"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-sm border border-ink px-3.5 py-2 text-center text-sm font-medium text-ink no-underline transition-colors hover:bg-ink hover:text-white md:ml-2 md:mt-0"
          >
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  );
}
