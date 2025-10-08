"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Slide = {
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaLabel: string;
  ctaHref: string;
};

const slides: Slide[] = [
  {
    title: "Live in Luxury",
    subtitle: "Discover premium homes in the heart of the city.",
    imageUrl:
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=1974&auto=format&fit=crop",
    ctaLabel: "Browse Listings",
    ctaHref: "#listings",
  },
  {
    title: "Find Your Perfect Home",
    subtitle: "Handpicked properties that match your lifestyle.",
    imageUrl:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1974&auto=format&fit=crop",
    ctaLabel: "Get Started",
    ctaHref: "#search",
  },
  {
    title: "Modern Spaces, Timeless Design",
    subtitle: "Step into homes crafted for comfort and style.",
    imageUrl:
      "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=1974&auto=format&fit=crop",
    ctaLabel: "Meet Agents",
    ctaHref: "#agents",
  },
];

export default function BannerSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (idx: number) => setActive(idx);
  const prev = () => setActive((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setActive((i) => (i + 1) % slides.length);

  return (
    <section className="relative h-[60vh] sm:h-[70vh] overflow-hidden" aria-label="Featured properties">
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-700 ${idx === active ? "opacity-100" : "opacity-0"}`}
          aria-hidden={idx !== active}
        >
          <Image
            src={slide.imageUrl}
            alt={slide.title}
            fill
            priority={idx === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="relative z-10 h-full flex items-center">
            <div className="mx-auto max-w-7xl px-6 w-full">
              <div className="max-w-xl">
                <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                  {slide.title}
                </h1>
                <p className="mt-3 text-white/80 text-sm sm:text-base">
                  {slide.subtitle}
                </p>
                <div className="mt-6">
                  <Link
                    href={slide.ctaHref}
                    className="inline-flex items-center rounded-full bg-blue-600 text-white px-5 py-3 text-sm font-medium shadow-lg hover:bg-blue-700 transition-colors"
                  >
                    {slide.ctaLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-6 z-10">
        <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => goTo(i)}
                className={`h-2 w-7 rounded-full transition-all ${i === active ? "bg-white" : "bg-white/50"}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="Previous slide"
              onClick={prev}
              className="rounded-full bg-white/80 hover:bg-white text-black px-3 py-2 text-xs"
            >
              Prev
            </button>
            <button
              aria-label="Next slide"
              onClick={next}
              className="rounded-full bg-white/80 hover:bg-white text-black px-3 py-2 text-xs"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

