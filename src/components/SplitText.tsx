/* eslint-disable */
"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  splitType?: "chars" | "words" | "lines";
  from?: Record<string, any>;
  to?: Record<string, any>;
  threshold?: number;
  rootMargin?: string;
  textAlign?: "left" | "center" | "right";
  onLetterAnimationComplete?: () => void;
}

export default function SplitText({
  text,
  className = "",
  delay = 0,
  duration = 0.6,
  ease = "power3.out",
  splitType = "chars",
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = "-100px",
  textAlign = "center",
  onLetterAnimationComplete,
}: SplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  useEffect(() => {
    if (!isVisible || !containerRef.current) return;

    const container = containerRef.current;
    const elements = container.querySelectorAll(".split-element");

    // Set initial state
    gsap.set(elements, from);

    // Animate to final state
    gsap.to(elements, {
      ...to,
      duration,
      ease,
      stagger: delay / 1000,
      onComplete: () => {
        onLetterAnimationComplete?.();
      },
    });
  }, [isVisible, delay, duration, ease, from, to, onLetterAnimationComplete]);

  const splitText = () => {
    if (splitType === "chars") {
      return text.split("").map((char, index) => (
        <span key={index} className="split-element inline-block">
          {char === " " ? "\u00A0" : char}
        </span>
      ));
    } else if (splitType === "words") {
      return text.split(" ").map((word, index) => (
        <span key={index} className="split-element inline-block mr-1">
          {word}
        </span>
      ));
    } else {
      return text.split("\n").map((line, index) => (
        <div key={index} className="split-element block">
          {line}
        </div>
      ));
    }
  };

  return (
    <div
      ref={containerRef}
      className={`${className}`}
      style={{ 
        textAlign,
        fontFamily: 'var(--font-ibm-plex-sans-arabic), -apple-system, BlinkMacSystemFont, sans-serif'
      }}
    >
      {splitText()}
    </div>
  );
}