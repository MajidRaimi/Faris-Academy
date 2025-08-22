"use client";

import { useCallback } from "react";
import SplitText from "@/components/SplitText";
import MemoizedGalaxy from "@/components/MemoizedGalaxy";
import WaitlistForm from "@/components/WaitlistForm";

// Static text content - won't change during component lifecycle
const TITLE_TEXT = "FARIS ACADEMY";
const SUBTITLE_TEXT = "Master AI & Machine Learning Through Real-World Projects";
const DESCRIPTION_TEXT = "Join the next generation of AI engineers. Learn Computer Vision, Large Language Models, Audio Generation, and End-to-End ML Systems from industry experts.";

export default function Home() {
  const handleAnimationComplete = useCallback(() => {
  console.log('All letters have animated!');
  }, []);

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Galaxy Background */}
      <div className="fixed inset-0 w-full h-full">
        <MemoizedGalaxy 
          mouseRepulsion={true}
          mouseInteraction={true}
          density={1.2}
          glowIntensity={0.4}
          saturation={0.3}
          hueShift={240}
          speed={0.5}
          twinkleIntensity={0.4}
          rotationSpeed={0.05}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="space-y-6">
            <SplitText
              text={TITLE_TEXT}
              className="text-6xl md:text-8xl font-bold text-white tracking-wider"
              // style={{ fontFamily: 'var(--font-ibm-plex-sans-arabic), sans-serif' }}
              delay={50}
              duration={0.8}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 60, rotationX: -90 }}
              to={{ opacity: 1, y: 0, rotationX: 0 }}
              threshold={0.1}
              rootMargin="-50px"
              textAlign="center"
              onLetterAnimationComplete={handleAnimationComplete}
            />
            
            <SplitText
              text={SUBTITLE_TEXT}
              className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto leading-relaxed"
              delay={30}
              duration={0.6}
              ease="power2.out"
              splitType="words"
              from={{ opacity: 0, y: 30 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-50px"
              textAlign="center"
            />
          </div>

          {/* Coming Soon Badge */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-3 rounded-full font-medium text-lg">
              <span className="text-2xl">🚀</span>
              <span>Coming Soon</span>
            </div>
          </div>

          {/* Description */}
          <div className="max-w-2xl mx-auto">
            <SplitText
              text={DESCRIPTION_TEXT}
              className="text-lg text-gray-300/90 leading-relaxed"
              delay={20}
              duration={0.5}
              ease="power2.out"
              splitType="words"
              from={{ opacity: 0, y: 20 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-50px"
              textAlign="center"
            />
          </div>

          {/* Waitlist Form */}
          <WaitlistForm />

        

          {/* Footer Link */}
          <div className="mt-8">
            <a 
              href="https://fhijazi.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
            >
              <span>Learn more about Faris</span>
              <svg 
                className="w-4 h-4" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
