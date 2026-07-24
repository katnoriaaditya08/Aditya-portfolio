"use client";

import React from "react";
import ArcadeGames from "@/components/arcade-games";

export default function ArcadePage() {
  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-sky-100 p-4 sm:p-8 relative overflow-x-hidden">
      {/* Background Ambient Glows */}
      <div className="fixed top-[-100px] left-1/4 -translate-x-1/2 w-[600px] h-[600px] bg-sky-500/20 blur-[150px] rounded-full pointer-events-none -z-10" />
      <div className="fixed bottom-[-100px] right-1/4 w-[600px] h-[600px] bg-blue-600/20 blur-[160px] rounded-full pointer-events-none -z-10" />

      <main className="max-w-7xl mx-auto pt-6">
        <ArcadeGames />
      </main>
    </div>
  );
}