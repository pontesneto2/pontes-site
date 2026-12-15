"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Linkedin, Quote } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { motion } from "framer-motion";
import { useLanguage, tr, type Bilingual } from "@/lib/language-context";
import { useActiveSlideHeight } from "@/lib/use-active-slide-height";
import testimonials from "@/data/testimonials.json";
import SegmentedProgress from "@/components/SegmentedProgress";

type Testimonial = {
  name: string;
  role: string;
  photo?: string;
  text: Bilingual;
};

const RECOMMENDATIONS_URL = "https://www.linkedin.com/in/fcopts/details/recommendations/?detailScreenTabIndex=0";

function TestimonialContent({ item, active }: { item: Testimonial; active: boolean }) {
  const { lang } = useLanguage();
  const text = tr(lang, item.text);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);

  // Below lg the text is cut at six lines; "Ler mais" only shows up when something was cut.
  useEffect(() => {
    const el = textRef.current;
    if (!el || expanded) return;
    const observer = new ResizeObserver(() => setClamped(el.scrollHeight > el.clientHeight + 1));
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded, text]);

  useEffect(() => {
    if (!active) setExpanded(false);
  }, [active]);

  return (
    <figure className="grid items-start gap-6 lg:h-full lg:grid-cols-[minmax(200px,300px)_1fr] lg:items-center lg:gap-12">
      <figcaption className="order-2 flex items-center gap-4 lg:order-1">
        <div className="relative h-14 w-14 md:h-16 md:w-16 rounded-full bg-gradient-to-br from-violet-500/30 to-fuchsia-500/30 border border-white/10 flex items-center justify-center text-base font-bold text-white shrink-0 overflow-hidden">
          {item.photo ? (
            <Image src={item.photo} alt={item.name} fill sizes="64px" className="object-cover" />
          ) : (
            item.name
              .split(" ")
              .slice(0, 2)
              .map((n) => n[0])
              .join("")
          )}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-base font-semibold text-zinc-100">{item.name}</span>
            <Linkedin className="h-3.5 w-3.5 text-[#0A66C2] shrink-0" />
          </div>
          <p className="text-[13px] text-zinc-400 mt-0.5 leading-snug lg:line-clamp-3">{item.role}</p>
        </div>
      </figcaption>

      <blockquote className="order-1 text-base text-zinc-200 leading-relaxed md:pr-14 lg:order-2 lg:border-l lg:border-white/10 lg:pl-12">
        <p ref={textRef} className={expanded ? undefined : "line-clamp-6 lg:line-clamp-none"}>
          &ldquo;{text}&rdquo;
        </p>
        {(clamped || expanded) && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-violet-300 transition-colors hover:text-violet-200 lg:hidden"
          >
            {expanded ? tr(lang, { pt: "Ler menos", en: "Read less" }) : tr(lang, { pt: "Ler mais", en: "Read more" })}
          </button>
        )}
      </blockquote>
    </figure>
  );
}

const ARROW_CLASS =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-fuchsia-400/40 hover:bg-fuchsia-500/10 hover:text-fuchsia-300";

const LOOP_TRIGGER_PX = 60;
const LOOP_LOCK_MS = 600;

export default function Testimonials() {
  const { lang } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const items = testimonials as Testimonial[];
  const railHeight = useActiveSlideHeight(scrollRef, currentIndex, "(max-width: 1023px)");
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const isLoopingRef = useRef(false);

  const updateScrollProgress = () => {
    const el = scrollRef.current;
    if (!el) return;

    const firstCard = el.children[0] as HTMLElement | undefined;
    if (firstCard) {
      const gap = 24;
      const cardStep = firstCard.offsetWidth + gap;
      const index = Math.round(el.scrollLeft / cardStep);
      setCurrentIndex(Math.max(0, Math.min(items.length - 1, index)));
    }
  };

  const isAtEnd = () => {
    const el = scrollRef.current;
    if (!el) return false;
    const maxScroll = el.scrollWidth - el.clientWidth;
    return maxScroll > 0 && el.scrollLeft >= maxScroll - 2;
  };

  const loopToStart = () => {
    const el = scrollRef.current;
    if (!el || isLoopingRef.current) return;
    isLoopingRef.current = true;
    const prevOverflow = el.style.overflowX;
    el.style.overflowX = "hidden";
    el.scrollTo({ left: 0, behavior: "smooth" });
    window.setTimeout(() => {
      el.style.overflowX = prevOverflow;
      isLoopingRef.current = false;
    }, LOOP_LOCK_MS);
  };

  const goTo = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const next = (index + items.length) % items.length;
    el.scrollTo({ left: (el.children[next] as HTMLElement).offsetLeft, behavior: "smooth" });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || e.deltaX <= 0 || !isAtEnd()) {
      wheelAccumRef.current = 0;
      return;
    }
    wheelAccumRef.current += e.deltaX;
    if (wheelResetTimerRef.current) clearTimeout(wheelResetTimerRef.current);
    wheelResetTimerRef.current = setTimeout(() => {
      wheelAccumRef.current = 0;
    }, 400);
    if (wheelAccumRef.current > LOOP_TRIGGER_PX) {
      wheelAccumRef.current = 0;
      loopToStart();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const delta = touchStartXRef.current - e.changedTouches[0].clientX;
    touchStartXRef.current = null;
    if (delta > 40 && isAtEnd()) {
      loopToStart();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="min-w-0"
    >
      <div className="relative min-w-0 rounded-3xl border border-white/10 bg-gradient-to-br from-black/80 via-[#0a141f]/80 to-black/80 backdrop-blur-xl shadow-2xl overflow-hidden p-6 md:px-10 md:py-9">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A66C2]/5 via-transparent to-violet-500/5 pointer-events-none" />
        <Quote className="absolute top-8 right-10 hidden h-8 w-8 text-fuchsia-400 md:block" />

        <div
          ref={scrollRef}
          onScroll={updateScrollProgress}
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{ height: railHeight }}
          className="relative grid grid-flow-col [grid-auto-columns:100%] items-start lg:items-stretch gap-6 overflow-y-hidden transition-[height] duration-300 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, index) => (
            <div key={item.name} className="snap-start min-w-0">
              <TestimonialContent item={item} active={index === currentIndex} />
            </div>
          ))}
        </div>

        <div className="relative mt-6 lg:mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <a
            href={RECOMMENDATIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            title={tr(lang, { pt: "Ver recomendações no LinkedIn", en: "View recommendations on LinkedIn" })}
            aria-label={tr(lang, { pt: "Ver recomendações no LinkedIn", en: "View recommendations on LinkedIn" })}
            className="group inline-flex h-11 w-11 items-center justify-start"
          >
            <FaLinkedinIn
              aria-hidden="true"
              className="h-9 w-9 rounded-lg bg-[#0A66C2] p-2 text-white transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none"
            />
          </a>

          <div className="order-last w-full md:order-none md:w-auto md:max-w-md md:flex-1">
            <SegmentedProgress total={items.length} current={currentIndex} />
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => goTo(currentIndex - 1)}
              aria-label={tr(lang, { pt: "Recomendação anterior", en: "Previous recommendation" })}
              className={ARROW_CLASS}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <p
              className="w-11 text-center text-lg font-semibold leading-none tabular-nums"
              style={{ fontFamily: "var(--font-space-grotesk)", color: "#e879f9" }}
              aria-live="polite"
            >
              {currentIndex + 1}/{items.length}
            </p>
            <button
              type="button"
              onClick={() => goTo(currentIndex + 1)}
              aria-label={tr(lang, { pt: "Próxima recomendação", en: "Next recommendation" })}
              className={ARROW_CLASS}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
