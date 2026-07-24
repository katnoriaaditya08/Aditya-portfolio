"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type EffectMode = "none" | "normal" | "snow" | "cyber";

interface EffectContextType {
  effectMode: EffectMode;
  setEffectMode: (mode: EffectMode) => void;
}

const EffectContext = createContext<EffectContextType>({
  effectMode: "none",
  setEffectMode: () => {},
});

// --- 3D METALLIC SILVER SHUTTLE SVG ---
function SilverMetallicSpaceship(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 500 240" className="w-52 h-24 sm:w-64 sm:h-32 drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)]" {...props}>
      <defs>
        <linearGradient id="chromeBody" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#cbd5e1" />
          <stop offset="70%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="glassCanopy" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#0284c7" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.95" />
        </linearGradient>
        <radialGradient id="cyanThruster" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="60%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#083344" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="40" cy="120" rx="35" ry="18" fill="url(#cyanThruster)" className="animate-pulse" />
      <path d="M 460,120 Q 320,40 120,70 L 60,120 L 120,170 Q 320,200 460,120 Z" fill="url(#chromeBody)" stroke="#94a3b8" strokeWidth="2" />
      <path d="M 180,50 Q 280,35 340,65 L 180,80 Z" fill="url(#chromeBody)" stroke="#475569" />
      <path d="M 180,190 Q 280,205 340,175 L 180,160 Z" fill="url(#chromeBody)" stroke="#475569" />
      <path d="M 280,100 Q 380,85 410,120 Q 380,155 280,140 Q 240,120 280,100 Z" fill="url(#glassCanopy)" stroke="#7dd3fc" strokeWidth="2" />
      <path d="M 310,105 Q 370,95 390,118" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
    </svg>
  );
}

// --- ADVANCED SCI-FI ORANGE FIGHTER SVG ---
function SciFiOrangeFighter(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 450 250" className="w-48 h-24 sm:w-60 sm:h-30 drop-shadow-[0_12px_22px_rgba(249,115,22,0.4)]" {...props}>
      <defs>
        <linearGradient id="darkMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <radialGradient id="orangeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffedd5" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#c2410c" />
        </radialGradient>
      </defs>

      <circle cx="280" cy="80" r="14" fill="url(#orangeGlow)" className="animate-pulse" />
      <circle cx="280" cy="170" r="14" fill="url(#orangeGlow)" className="animate-pulse" />
      <path d="M 420,125 L 240,40 L 80,80 L 30,125 L 80,170 L 240,210 Z" fill="url(#darkMetal)" stroke="#f97316" strokeWidth="2" />
      <path d="M 220,50 L 140,10 L 80,30 L 160,70 Z" fill="url(#darkMetal)" stroke="#fb923c" strokeWidth="1.5" />
      <path d="M 220,200 L 140,240 L 80,220 L 160,180 Z" fill="url(#darkMetal)" stroke="#fb923c" strokeWidth="1.5" />
      <path d="M 380,125 Q 280,95 220,125 Q 280,155 380,125 Z" fill="#0284c7" opacity="0.85" stroke="#38bdf8" strokeWidth="2" />
    </svg>
  );
}

// --- ALIEN UFO SAUCER SVG ---
function AlienUfoSaucer(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 120" className="w-24 h-16 drop-shadow-[0_8px_16px_rgba(52,211,153,0.5)]" {...props}>
      <defs>
        <linearGradient id="saucerBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <radialGradient id="ufoDome" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="60%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </radialGradient>
      </defs>

      <path d="M 60,60 C 60,20 140,20 140,60 Z" fill="url(#ufoDome)" opacity="0.9" stroke="#7dd3fc" strokeWidth="2" />
      <ellipse cx="100" cy="65" rx="90" ry="22" fill="url(#saucerBody)" stroke="#334155" strokeWidth="2" />
      <circle cx="40" cy="72" r="5" fill="#fef08a" className="animate-ping" />
      <circle cx="80" cy="78" r="5" fill="#fef08a" className="animate-ping" />
      <circle cx="120" cy="78" r="5" fill="#fef08a" className="animate-ping" />
      <circle cx="160" cy="72" r="5" fill="#fef08a" className="animate-ping" />
      <rect x="60" y="82" width="8" height="14" fill="#334155" rx="2" />
      <rect x="96" y="86" width="8" height="14" fill="#334155" rx="2" />
      <rect x="132" y="82" width="8" height="14" fill="#334155" rx="2" />
    </svg>
  );
}

// --- REALISTIC SANTA HAT SNOWMAN SVG ---
function RealisticSantaSnowman(props: React.SVGProps<SVGSVGElement>) {
  return (
    <div className="animate-snowman-walk flex items-end">
      <div className="animate-snowman-waddle">
        <svg viewBox="0 0 200 240" className="w-20 h-24 sm:w-24 sm:h-28 drop-shadow-xl" {...props}>
          <defs>
            <radialGradient id="snowSphereGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="70%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </radialGradient>
            <linearGradient id="redScarf" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>

          <circle cx="100" cy="170" r="58" fill="url(#snowSphereGrad)" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="100" cy="85" r="38" fill="url(#snowSphereGrad)" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="88" cy="78" r="4" fill="#0f172a" />
          <circle cx="112" cy="78" r="4" fill="#0f172a" />
          <path d="M 85,98 Q 100,112 115,98" stroke="#0f172a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <polygon points="100,85 132,90 100,95" fill="#f97316" stroke="#c2410c" strokeWidth="1" />
          <path d="M 68,105 Q 100,122 132,105 Q 140,140 120,155 Q 100,125 68,105 Z" fill="url(#redScarf)" stroke="#b91c1c" strokeWidth="1" />
          <circle cx="40" cy="150" r="14" fill="#dc2626" />
          <circle cx="160" cy="150" r="14" fill="#dc2626" />
          <path d="M 65,65 Q 100,20 135,65 Z" fill="#dc2626" />
          <rect x="60" y="58" width="80" height="14" fill="#ffffff" rx="7" />
          <circle cx="100" cy="12" r="10" fill="#ffffff" />
          <circle cx="100" cy="145" r="4.5" fill="#dc2626" />
          <circle cx="100" cy="165" r="4.5" fill="#dc2626" />
          <circle cx="100" cy="185" r="4.5" fill="#dc2626" />
        </svg>
      </div>
    </div>
  );
}

// --- DEEP BLUE OCEAN CORAL REEF SVG ---
function VectorCoralReef(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 1200 160" className="w-full h-28 sm:h-36 drop-shadow-md" preserveAspectRatio="none" {...props}>
      {/* Deep Ocean Blue Seabed */}
      <path d="M 0,100 Q 300,80 600,110 Q 900,80 1200,100 L 1200,160 L 0,160 Z" fill="#0369a1" opacity="0.6" />

      {/* Seaweed Strands Left */}
      <path d="M 80,160 Q 60,100 90,40 Q 70,10 85,0" stroke="#0284c7" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M 110,160 Q 130,90 100,30 Q 120,5 110,-10" stroke="#38bdf8" strokeWidth="10" fill="none" strokeLinecap="round" />

      {/* Blue Coral Structures Center */}
      <path d="M 450,160 C 430,110 470,80 450,50 C 480,80 510,110 490,160 Z" fill="#0c4a6e" />
      <path d="M 520,160 C 500,120 540,90 530,70 C 550,100 570,130 550,160 Z" fill="#0284c7" />

      {/* Seaweed Strands Right */}
      <path d="M 1050,160 Q 1080,90 1040,30 Q 1070,0 1060,-15" stroke="#0369a1" strokeWidth="12" fill="none" strokeLinecap="round" />
    </svg>
  );
}

// --- CLOWNFISH SVG ---
function VectorClownfish(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 180 110" className="w-20 h-12 drop-shadow-md" {...props}>
      <path d="M 20,55 Q 80,0 160,55 Q 80,110 20,55 Z" fill="#f97316" stroke="#c2410c" strokeWidth="2" />
      <path d="M 60,18 Q 75,55 60,92 L 78,88 Q 92,55 78,22 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
      <path d="M 115,28 Q 125,55 115,82 L 128,78 Q 138,55 128,32 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
      <circle cx="142" cy="42" r="7" fill="#ffffff" />
      <circle cx="144" cy="42" r="3.5" fill="#0f172a" />
      <path d="M 20,55 L 0,20 Q 12,55 0,90 Z" fill="#f97316" stroke="#c2410c" strokeWidth="1.5" />
    </svg>
  );
}

// --- SEA TURTLE SVG ---
function VectorSeaTurtle(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 140" className="w-24 h-16 drop-shadow-lg" {...props}>
      <ellipse cx="100" cy="70" rx="55" ry="38" fill="#15803d" stroke="#166534" strokeWidth="3" />
      <ellipse cx="100" cy="70" rx="42" ry="28" fill="#22c55e" />
      <circle cx="162" cy="65" r="18" fill="#4ade80" stroke="#166534" strokeWidth="2" />
      <circle cx="168" cy="60" r="3.5" fill="#0f172a" />
      <path d="M 120,40 C 140,10 180,0 150,35 Z" fill="#22c55e" stroke="#166534" strokeWidth="2" />
      <path d="M 120,100 C 140,130 180,140 150,105 Z" fill="#22c55e" stroke="#166534" strokeWidth="2" />
    </svg>
  );
}

// --- BLUE WHALE SVG ---
function VectorBlueWhale(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 320 160" className="w-48 h-24 sm:w-64 sm:h-32 drop-shadow-xl" {...props}>
      <defs>
        <linearGradient id="whaleBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="60%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>

      <path d="M 300,80 Q 200,10 60,60 Q 10,80 40,120 Q 180,160 300,80 Z" fill="url(#whaleBody)" stroke="#0c4a6e" strokeWidth="2" />
      <path d="M 120,110 Q 200,135 280,95" stroke="#bae6fd" strokeWidth="3" fill="none" opacity="0.8" />
      <path d="M 140,120 Q 210,140 270,105" stroke="#bae6fd" strokeWidth="2" fill="none" opacity="0.7" />
      <path d="M 40,90 Q 0,40 -20,30 Q 10,75 30,95 Z" fill="#0284c7" />
      <path d="M 40,90 Q 0,140 -20,150 Q 10,105 30,95 Z" fill="#0284c7" />
      <circle cx="250" cy="72" r="3.5" fill="#0f172a" />
    </svg>
  );
}

// ============================================================================
// MAIN GLOBAL EFFECT PROVIDER COMPONENT
// ============================================================================
export function EffectProvider({ children }: { children: React.ReactNode }) {
  const [effectMode, setEffectMode] = useState<EffectMode>("none");
  const [snowflakes, setSnowflakes] = useState<
    Array<{ id: number; left: number; duration: number; delay: number; size: number }>
  >([]);

  useEffect(() => {
    // Negative random animation delay forces instant snowfall across the viewport!
    const flakes = Array.from({ length: 36 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 3.5 + Math.random() * 4,
      delay: -Math.random() * 5, // Immediate dispersion
      size: 10 + Math.random() * 14,
    }));
    setSnowflakes(flakes);
  }, []);

  return (
    <EffectContext.Provider value={{ effectMode, setEffectMode }}>
      {children}

      {/* --- 1. SNOW MODE: INSTANT FALLING SNOWFLAKES & WALKING SANTA SNOWMAN --- */}
      {effectMode === "snow" && (
        <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
          {snowflakes.map((flake) => (
            <div
              key={flake.id}
              className="fixed text-sky-200 dark:text-white select-none animate-snowfall drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]"
              style={{
                left: `${flake.left}%`,
                fontSize: `${flake.size}px`,
                animationDuration: `${flake.duration}s`,
                animationDelay: `${flake.delay}s`,
              }}
            >
              ❄
            </div>
          ))}

          {/* Settled Snowflake Scatter Dusting at the Bottom Ground */}
          <div className="fixed bottom-0 inset-x-0 flex justify-around items-end opacity-75 text-sky-100 dark:text-white/80 text-xs px-2 pointer-events-none">
            {Array.from({ length: 28 }).map((_, idx) => (
              <span key={idx} className="transform translate-y-1">❄</span>
            ))}
          </div>

          {/* Walking Santa Snowman along the Snow Bed */}
          <div className="fixed bottom-1 inset-x-0">
            <RealisticSantaSnowman />
          </div>
        </div>
      )}

      {/* --- 2. CYBER MODE: 3D METALLIC SHUTTLE, ORANGE FIGHTER & ALIEN UFO --- */}
      {effectMode === "cyber" && (
        <div className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden">
          {/* Twinkling Space Stars */}
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-cyan-300 animate-ping"
              style={{
                left: `${(i * 6) % 100}%`,
                top: `${(i * 11) % 100}%`,
                fontSize: `${8 + (i % 3) * 4}px`,
                animationDuration: `${2 + (i % 3)}s`,
              }}
            >
              ✦
            </div>
          ))}

          {/* Flying 3D Silver Metallic Shuttle */}
          <div className="absolute top-1/2 left-0 animate-3d-spaceship">
            <SilverMetallicSpaceship />
          </div>

          {/* Sci-Fi Orange Fighter Jet */}
          <div className="absolute top-1/3 right-0 animate-scifi-fighter" style={{ animationDelay: "4s" }}>
            <SciFiOrangeFighter />
          </div>

          {/* Alien UFO Saucer */}
          <div className="absolute top-1/4 animate-ufo-patrol">
            <AlienUfoSaucer />
          </div>
        </div>
      )}

      {/* --- 3. SEA WAVES MODE (OCEAN BLUE THEME) --- */}
      {effectMode === "normal" && (
        <div className="pointer-events-none fixed inset-0 z-[9997] overflow-hidden">
          {/* Rising Ocean Bubbles */}
          {Array.from({ length: 14 }).map((_, i) => (
            <div
              key={i}
              className="fixed rounded-full bg-sky-300/40 border border-white/60 animate-bubble-float backdrop-blur-xs"
              style={{
                left: `${(i * 7.5) % 100}%`,
                bottom: `-30px`,
                width: `${10 + (i % 4) * 8}px`,
                height: `${10 + (i % 4) * 8}px`,
                animationDuration: `${5 + (i % 5) * 2}s`,
                animationDelay: `${i * 0.4}s`,
              }}
            />
          ))}

          {/* Layer 1: Deep Ocean Back Wave */}
          <svg
            className="absolute bottom-0 w-[200%] h-28 text-sky-700/40 animate-sea-wave-1"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path d="M0,0 C150,90 350,-40 500,60 C650,160 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor" />
          </svg>

          {/* Layer 2: Ocean Front Wave */}
          <svg
            className="absolute bottom-0 w-[200%] h-24 text-sky-500/45 animate-sea-wave-2"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path d="M0,30 C200,80 400,-10 600,50 C800,110 1000,20 1200,60 L1200,120 L0,120 Z" fill="currentColor" />
          </svg>

          {/* Gliding Blue Whale */}
          <div className="absolute top-1/3 animate-blue-whale">
            <VectorBlueWhale />
          </div>

          {/* Swimming Sea Turtle */}
          <div className="absolute top-1/2 animate-sea-turtle">
            <VectorSeaTurtle />
          </div>

          {/* Swimming Clownfish */}
          <div className="absolute bottom-28 animate-clownfish">
            <VectorClownfish />
          </div>

          {/* Deep Blue Coral Reef Seabed Floor */}
          <div className="absolute bottom-0 inset-x-0">
            <VectorCoralReef />
          </div>
        </div>
      )}
    </EffectContext.Provider>
  );
}

export const useEffectMode = () => useContext(EffectContext);