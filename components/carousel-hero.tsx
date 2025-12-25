"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export function CarouselHero() {
  const [current, setCurrent] = useState(0);

  const slides = [
    {
      title: "The Goat of",
      highlight: "ONLINE BOOK",
      bonus: "600% WELCOME BONUS",
      image: "/gaming-hero-with-cards-and-woman.jpg",
    },
    {
      title: "WELCOME 2025",
      subtitle: "With a",
      amount: "₹2026",
      description: "Signup Bonus",
      image: "/yellow-promotional-gaming-banner.jpg",
    },
  ];

  /* ---------------- Auto Slide ---------------- */
  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const next = () =>
    setCurrent((prev) => (prev + 1) % slides.length);

  const prev = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[current]; // ✅ SINGLE SOURCE OF TRUTH

  return (
    <>
      {/* ================= TEXT CONTENT ================= */}
      <div className="relative z-10 w-full flex items-center justify-center px-6 py-8 bg-black cursor-pointer">
        <div className="text-center max-w-3xl transition-all duration-500">
          {slide.title && (
            <h1 className="text-2xl sm:text-4xl font-bold text-white mb-2">
              {slide.title}
            </h1>
          )}

          {slide.highlight && (
            <h2 className="text-3xl sm:text-6xl font-bold text-yellow-500 mb-4">
              {slide.highlight}
            </h2>
          )}

          {slide.subtitle && (
            <p className="text-xl sm:text-2xl text-white mb-2">
              {slide.subtitle}
            </p>
          )}

          {slide.amount && (
            <div className="text-5xl sm:text-7xl font-bold text-yellow-500 mb-2">
              {slide.amount}
            </div>
          )}

          {slide.description && (
            <p className="text-lg sm:text-xl text-yellow-500 font-bold">
              {slide.description}
            </p>
          )}

          {slide.bonus && (
            <p className="text-lg sm:text-2xl text-white font-bold mt-4">
              {slide.bonus}
            </p>
          )}
        </div>
      </div>

      {/* ================= IMAGE CAROUSEL ================= */}
      <section className="relative w-full h-96 sm:h-[500px] bg-black overflow-hidden">
        {slides.map((s, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={s.image}
              alt="Carousel slide"
              fill
              priority={idx === current}
              className="object-cover opacity-50"
            />
          </div>
        ))}

        {/* Arrows */}
        <button
          onClick={prev}
          className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 bg-yellow-500/20 hover:bg-yellow-500/40 text-yellow-500 p-2 sm:p-3 rounded-full"
          aria-label="Previous slide"
        >
          <FaChevronLeft className="text-xl sm:text-2xl" />
        </button>

        <button
          onClick={next}
          className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 bg-yellow-500/20 hover:bg-yellow-500/40 text-yellow-500 p-2 sm:p-3 rounded-full"
          aria-label="Next slide"
        >
          <FaChevronRight className="text-xl sm:text-2xl" />
        </button>
      </section>

      {/* ================= DOTS ================= */}
      <div className="flex justify-center gap-2 py-6 bg-black">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2 sm:h-3 rounded-full transition-all ${
              idx === current
                ? "bg-yellow-500 w-8 sm:w-10"
                : "bg-gray-600 w-2 sm:w-3"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </>
  );
}
