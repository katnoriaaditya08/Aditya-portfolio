"use client";

import React, { useState, useEffect } from "react";
import { RotateCcw, Trophy, ArrowLeft, Users, Play, Volume2, VolumeX, Snowflake, Sparkles, Bot, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { useEffectMode } from "@/components/effect-provider";
import { getBestLudoMove, Pawn, PlayerColor } from "@/lib/ludo-ai";

// Crypto-Uniform Random Dice Roll Generator (1-6)
const getRandomDiceRoll = (): number => {
  if (typeof window !== "undefined" && window.crypto && window.crypto.getRandomValues) {
    const array = new Uint32Array(1);
    let randomNum;
    do {
      window.crypto.getRandomValues(array);
      randomNum = array[0];
    } while (randomNum >= Math.floor(4294967296 / 6) * 6);
    return (randomNum % 6) + 1;
  }
  return Math.floor(Math.random() * 6) + 1;
};

function MoonIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function FireworksOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden bg-black/40 backdrop-blur-xs">
      <div className="relative w-full h-full">
        {Array.from({ length: 32 }).map((_, i) => {
          const angle = (i * 360) / 32;
          const rad = (angle * Math.PI) / 180;
          const distance = 160 + (i % 4) * 35;
          const tx = Math.cos(rad) * distance;
          const ty = Math.sin(rad) * distance;
          const colors = ["#38bdf8", "#34d399", "#fbbf24", "#f472b6", "#a855f7", "#ef4444"];
          const color = colors[i % colors.length];

          return (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 w-3.5 h-3.5 rounded-full animate-real-firework shadow-[0_0_14px_currentColor]"
              style={{
                backgroundColor: color,
                color: color,
                ["--fx-tx" as unknown as string]: `${tx}px`,
                ["--fx-ty" as unknown as string]: `${ty}px`,
                animationDelay: `${(i % 4) * 0.12}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

class RealisticLudoAudio {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  private init() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  }

  playDiceRoll() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    for (let i = 0; i < 7; i++) {
      const delay = i * 0.06 + Math.random() * 0.02;
      const bufferSize = this.ctx.sampleRate * 0.04;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let j = 0; j < bufferSize; j++) {
        data[j] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(800 + Math.random() * 600, now + delay);
      filter.Q.setValueAtTime(3, now + delay);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.6, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.01, now + delay + 0.04);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start(now + delay);
      noise.stop(now + delay + 0.04);
    }
  }

  playHop() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(650, now + 0.1);

    gain.gain.setValueAtTime(0.55, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  playCapture() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.3);

    gain.gain.setValueAtTime(0.65, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.3);
  }

  playVictory() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const notes = [261.63, 329.63, 392.0, 523.25, 659.25];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = "square";
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.25);
      }, idx * 130);
    });
  }
}

const audioFX = new RealisticLudoAudio();

function VisualDice({ value, isRolling }: { value: number | null; isRolling: boolean }) {
  const renderPips = (num: number) => {
    switch (num) {
      case 1:
        return <div className="col-start-2 row-start-2 w-2.5 h-2.5 bg-red-600 rounded-full shadow-inner" />;
      case 2:
        return (
          <>
            <div className="col-start-1 row-start-1 w-2 h-2 bg-slate-800 rounded-full" />
            <div className="col-start-3 row-start-3 w-2 h-2 bg-slate-800 rounded-full" />
          </>
        );
      case 3:
        return (
          <>
            <div className="col-start-1 row-start-1 w-2 h-2 bg-slate-800 rounded-full" />
            <div className="col-start-2 row-start-2 w-2 h-2 bg-slate-800 rounded-full" />
            <div className="col-start-3 row-start-3 w-2 h-2 bg-slate-800 rounded-full" />
          </>
        );
      case 4:
        return (
          <>
            <div className="col-start-1 row-start-1 w-2 h-2 bg-slate-800 rounded-full" />
            <div className="col-start-3 row-start-1 w-2 h-2 bg-slate-800 rounded-full" />
            <div className="col-start-1 row-start-3 w-2 h-2 bg-slate-800 rounded-full" />
            <div className="col-start-3 row-start-3 w-2 h-2 bg-slate-800 rounded-full" />
          </>
        );
      case 5:
        return (
          <>
            <div className="col-start-1 row-start-1 w-2 h-2 bg-slate-800 rounded-full" />
            <div className="col-start-3 row-start-1 w-2 h-2 bg-slate-800 rounded-full" />
            <div className="col-start-2 row-start-2 w-2 h-2 bg-slate-800 rounded-full" />
            <div className="col-start-1 row-start-3 w-2 h-2 bg-slate-800 rounded-full" />
            <div className="col-start-3 row-start-3 w-2 h-2 bg-slate-800 rounded-full" />
          </>
        );
      case 6:
        return (
          <>
            <div className="col-start-1 row-start-1 w-1.5 h-1.5 bg-slate-800 rounded-full" />
            <div className="col-start-3 row-start-1 w-1.5 h-1.5 bg-slate-800 rounded-full" />
            <div className="col-start-1 row-start-2 w-1.5 h-1.5 bg-slate-800 rounded-full" />
            <div className="col-start-3 row-start-2 w-1.5 h-1.5 bg-slate-800 rounded-full" />
            <div className="col-start-1 row-start-3 w-1.5 h-1.5 bg-slate-800 rounded-full" />
            <div className="col-start-3 row-start-3 w-1.5 h-1.5 bg-slate-800 rounded-full" />
          </>
        );
      default:
        return <div className="col-start-2 row-start-2 text-base font-black text-slate-400">🎲</div>;
    }
  };

  return (
    <div
      className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-white via-slate-100 to-slate-200 border-2 border-slate-300 shadow-md p-1 grid grid-cols-3 grid-rows-3 items-center justify-items-center transition-transform ${
        isRolling ? "animate-spin scale-105" : ""
      }`}
    >
      {renderPips(value || 0)}
    </div>
  );
}

function LocationPinPawn({ color, glow }: { color: string; glow: string }) {
  return (
    <svg
      viewBox="0 0 24 32"
      className="w-4 h-6 sm:w-5 sm:h-7 drop-shadow-[0_3px_5px_rgba(0,0,0,0.5)] pointer-events-none transform-none"
      style={{ filter: glow ? `drop-shadow(0 0 6px ${glow})` : undefined }}
    >
      <path
        d="M12 0C5.37 0 0 5.37 0 12c0 8.5 12 20 12 20s12-11.5 12-20c0-6.63-5.37-12-12-12z"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1"
      />
      <circle cx="12" cy="11" r="7" fill={color} />
      <circle cx="10" cy="9" r="2.5" fill="#ffffff" opacity="0.4" />
    </svg>
  );
}

function TicTacToe() {
  const [board, setBoard] = useState<Array<string | null>>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [showFireworks, setShowFireworks] = useState(false);

  const calculateWinner = (squares: Array<string | null>) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every((square) => square !== null);

  const handleClick = (index: number) => {
    if (board[index] || winner) return;
    audioFX.playHop();
    const nextBoard = [...board];
    nextBoard[index] = isXNext ? "X" : "O";
    setBoard(nextBoard);
    setIsXNext(!isXNext);

    const nextWinner = calculateWinner(nextBoard);
    if (nextWinner) {
      audioFX.playVictory();
      setShowFireworks(true);
      setTimeout(() => setShowFireworks(false), 3800);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setShowFireworks(false);
  };

  return (
    <div className="flex flex-col items-center gap-4 py-2 relative">
      {showFireworks && <FireworksOverlay />}

      <Badge variant="outline" className="border-sky-500/30 text-sky-400 bg-sky-500/10 text-xs py-1 px-4 font-bold">
        {winner
          ? `Winner: ${winner} 🎉`
          : isDraw
          ? "Game Draw! 🤝"
          : `Next Player: ${isXNext ? "X" : "O"}`}
      </Badge>

      <div className="grid grid-cols-3 gap-2.5 w-full max-w-[240px] aspect-square p-2.5 rounded-3xl bg-white/30 dark:bg-white/5 border border-white/40 dark:border-white/15 backdrop-blur-xl shadow-xl">
        {board.map((value, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(idx)}
            className="w-full h-full rounded-2xl bg-white/50 dark:bg-black/40 border border-white/60 dark:border-white/10 hover:border-sky-400/50 flex items-center justify-center font-black text-3xl transition-all active:scale-95 shadow-sm"
          >
            <span
              className={
                value === "X"
                  ? "text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                  : value === "O"
                  ? "text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]"
                  : ""
              }
            >
              {value}
            </span>
          </button>
        ))}
      </div>

      <Button
        onClick={resetGame}
        variant="outline"
        size="sm"
        className="rounded-xl border-white/40 dark:border-white/20 bg-white/40 dark:bg-white/10 text-sky-500 dark:text-sky-300 font-bold hover:bg-sky-500 hover:text-white transition-all gap-2"
      >
        <RotateCcw className="h-3.5 w-3.5" /> Reset Match
      </Button>
    </div>
  );
}

const GLOBAL_TRACK: [number, number][] = [
  [6, 1], [6, 2], [6, 3], [6, 4], [6, 5],
  [5, 6], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6],
  [0, 7],
  [0, 8], [1, 8], [2, 8], [3, 8], [4, 8], [5, 8],
  [6, 9], [6, 10], [6, 11], [6, 12], [6, 13], [6, 14],
  [7, 14],
  [8, 14], [8, 13], [8, 12], [8, 11], [8, 10], [8, 9],
  [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8],
  [14, 7],
  [14, 6], [13, 6], [12, 6], [11, 6], [10, 6], [9, 6],
  [8, 5], [8, 4], [8, 3], [8, 2], [8, 1], [8, 0],
  [7, 0], [6, 0]
];

const COLOR_TRACK_OFFSET: Record<PlayerColor, number> = {
  red: 0,
  green: 13,
  yellow: 26,
  blue: 39,
};

const SAFE_INDICES = [0, 8, 13, 21, 26, 34, 39, 47];

const HOME_STRETCH: Record<PlayerColor, [number, number][]> = {
  red: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5], [7, 6]],
  green: [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7]],
  yellow: [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9], [7, 8]],
  blue: [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7], [8, 7]],
};

const YARD_COORDS: Record<PlayerColor, [number, number][]> = {
  red: [[1, 1], [1, 3], [3, 1], [3, 3]],
  green: [[1, 10], [1, 12], [3, 10], [3, 12]],
  yellow: [[10, 10], [10, 12], [12, 10], [12, 12]],
  blue: [[10, 1], [10, 3], [12, 1], [12, 3]],
};

const COLOR_THEMES: Record<PlayerColor, { name: string; fill: string; stroke: string; glow: string; text: string }> = {
  red: { name: "Red", fill: "#dc2626", stroke: "#991b1b", glow: "rgba(220, 38, 38, 0.7)", text: "text-red-500" },
  green: { name: "Green", fill: "#16a34a", stroke: "#116e34", glow: "rgba(22, 163, 74, 0.7)", text: "text-emerald-500" },
  yellow: { name: "Yellow", fill: "#eab308", stroke: "#a16207", glow: "rgba(234, 179, 8, 0.7)", text: "text-yellow-500" },
  blue: { name: "Blue", fill: "#0284c7", stroke: "#075985", glow: "rgba(2, 132, 199, 0.7)", text: "text-sky-500" },
};

function FullLudoGame() {
  const [playerCount, setPlayerCount] = useState<number | null>(null);
  const [isVsComputer, setIsVsComputer] = useState<boolean>(false);
  const [aiDifficulty, setAiDifficulty] = useState<"easy" | "hard">("hard");
  const [activePlayers, setActivePlayers] = useState<PlayerColor[]>([]);
  const [turnIndex, setTurnIndex] = useState<number>(0);
  const [diceVal, setDiceVal] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const [isMoving, setIsMoving] = useState<boolean>(false);
  const [movingPawnId, setMovingPawnId] = useState<number | null>(null);
  const [statusMsg, setStatusMsg] = useState<string>("");
  const [gameWinner, setGameWinner] = useState<string | null>(null);
  const [showFireworks, setShowFireworks] = useState<boolean>(false);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);

  const [pawns, setPawns] = useState<Pawn[]>([]);

  const startGame = (count: number, vsAi: boolean = false) => {
    setPlayerCount(count);
    setIsVsComputer(vsAi);
    let selected: PlayerColor[] = [];
    if (count === 2) selected = ["red", "yellow"];
    else if (count === 3) selected = ["red", "green", "yellow"];
    else selected = ["red", "green", "yellow", "blue"];

    setActivePlayers(selected);
    setTurnIndex(0);
    setDiceVal(null);
    setStatusMsg("");
    setGameWinner(null);
    setShowFireworks(false);
    setIsMoving(false);
    setMovingPawnId(null);

    const newPawns: Pawn[] = [];
    selected.forEach((col, playerIdx) => {
      for (let i = 0; i < 4; i++) {
        newPawns.push({ id: playerIdx * 4 + i, color: col, step: -1 });
      }
    });
    setPawns(newPawns);
  };

  const currentColor = activePlayers[turnIndex];
  const isComputerTurn = isVsComputer && currentColor !== "red";

  useEffect(() => {
    if (isComputerTurn && !isRolling && !isMoving && diceVal === null && !gameWinner) {
      const timer = setTimeout(() => {
        handleCornerDiceClick(currentColor);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [turnIndex, diceVal, isRolling, isMoving, isVsComputer, gameWinner]);

  const handleCornerDiceClick = (playerColor: PlayerColor) => {
    if (playerColor !== currentColor || isRolling || isMoving || diceVal !== null || gameWinner) return;

    audioFX.playDiceRoll();
    setIsRolling(true);
    setStatusMsg("");

    let count = 0;
    const interval = setInterval(() => {
      setDiceVal(getRandomDiceRoll());
      count++;
      if (count > 8) {
        clearInterval(interval);
        const finalRoll = getRandomDiceRoll();
        setDiceVal(finalRoll);
        setIsRolling(false);

        const playerPawns = pawns.filter((p) => p.color === currentColor);
        const validPawns = playerPawns.filter((p) => {
          if (p.step === -1) return finalRoll === 6;
          if (p.step + finalRoll <= 56) return true;
          return false;
        });

        if (validPawns.length === 0) {
          setStatusMsg(`No valid moves! Passing turn...`);
          setTimeout(() => {
            passTurn(finalRoll === 6);
          }, 800);
        } else {
          if (isComputerTurn) {
            const bestMove = getBestLudoMove(validPawns, pawns, finalRoll, aiDifficulty);
            if (bestMove) {
              setTimeout(() => {
                animateHopPawn(bestMove, finalRoll);
              }, 500);
            }
          } else {
            // STRICT HUMAN MANUAL SELECTION: No Auto Move! Player must tap their token.
            setStatusMsg(`Select a token to move ${finalRoll} step(s)`);
          }
        }
      }
    }, 50);
  };

  const animateHopPawn = (pawn: Pawn, steps: number) => {
    if (pawn.step === -1 && steps !== 6) return;

    setIsMoving(true);
    setMovingPawnId(pawn.id);

    if (pawn.step === -1 && steps === 6) {
      audioFX.playHop();
      updateSinglePawnStep(pawn.id, 0);
      setIsMoving(false);
      setMovingPawnId(null);
      finishMove(pawn, 0, true);
      return;
    }

    let currentStep = pawn.step;
    let remaining = steps;

    const walkInterval = setInterval(() => {
      currentStep++;
      audioFX.playHop();
      updateSinglePawnStep(pawn.id, currentStep);
      remaining--;

      if (remaining <= 0 || currentStep >= 56) {
        clearInterval(walkInterval);
        setIsMoving(false);
        setMovingPawnId(null);
        finishMove(pawn, currentStep, steps === 6);
      }
    }, 220);
  };

  const updateSinglePawnStep = (pawnId: number, step: number) => {
    setPawns((prev) => prev.map((p) => (p.id === pawnId ? { ...p, step } : p)));
  };

  const finishMove = (pawn: Pawn, finalStep: number, rolledSix: boolean) => {
    let hasCaptured = false;
    let reachedHome = finalStep === 56 && pawn.step !== 56;

    if (finalStep >= 0 && finalStep <= 50) {
      const targetGlobalIdx = (COLOR_TRACK_OFFSET[pawn.color] + finalStep) % 52;
      const isSafe = SAFE_INDICES.includes(targetGlobalIdx);

      if (!isSafe) {
        const victim = pawns.find((p) => {
          if (p.color === pawn.color || p.step < 0 || p.step > 50) return false;
          return (COLOR_TRACK_OFFSET[p.color] + p.step) % 52 === targetGlobalIdx;
        });

        if (victim) {
          audioFX.playCapture();
          setPawns((prev) => prev.map((p) => (p.id === victim.id ? { ...p, step: -1 } : p)));
          hasCaptured = true;
          setStatusMsg(`${COLOR_THEMES[currentColor].name} captured an opponent! Extra turn!`);
        }
      }
    }

    const playerFinished = pawns
      .filter((p) => p.color === currentColor)
      .every((p) => (p.id === pawn.id ? finalStep === 56 : p.step === 56));

    if (playerFinished) {
      audioFX.playVictory();
      setGameWinner(COLOR_THEMES[currentColor].name);
      setShowFireworks(true);
      setTimeout(() => setShowFireworks(false), 4500);
      return;
    }

    if (reachedHome && !hasCaptured) {
      setStatusMsg(`${COLOR_THEMES[currentColor].name} reached Home Triangle! Bonus turn!`);
    }

    const grantExtra = rolledSix || hasCaptured || reachedHome;
    passTurn(grantExtra);
  };

  const passTurn = (extraTurn: boolean) => {
    setDiceVal(null);
    if (!extraTurn) {
      setTurnIndex((prev) => (prev + 1) % activePlayers.length);
      setStatusMsg("");
    } else {
      setStatusMsg(`${COLOR_THEMES[currentColor]?.name || ""} gets another roll!`);
    }
  };

  const getPawnCoords = (pawn: Pawn): [number, number] => {
    if (pawn.step === -1) {
      const idx = pawn.id % 4;
      return YARD_COORDS[pawn.color][idx];
    }
    if (pawn.step <= 50) {
      const globalIdx = (COLOR_TRACK_OFFSET[pawn.color] + pawn.step) % 52;
      return GLOBAL_TRACK[globalIdx];
    }
    const stretchIdx = pawn.step - 51;
    return HOME_STRETCH[pawn.color][stretchIdx];
  };

  if (!playerCount) {
    return (
      <div className="flex flex-col items-center justify-center py-6 px-4 text-center space-y-6 max-w-sm mx-auto">
        <div className="space-y-2">
          <Badge className="bg-sky-500/20 text-sky-400 border border-sky-500/30 font-bold px-3 py-0.5 text-xs">
            Ludo Game Settings
          </Badge>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">
            Select Game Mode
          </h2>
        </div>

        <div className="w-full flex items-center justify-center gap-2 p-1.5 rounded-2xl bg-white/20 dark:bg-black/40 border border-white/20 backdrop-blur-xl">
          <span className="text-xs font-bold text-sky-400 mr-1 flex items-center gap-1">
            <Bot className="h-3.5 w-3.5" /> AI Level:
          </span>
          <Button
            onClick={() => setAiDifficulty("easy")}
            variant="ghost"
            size="sm"
            className={`h-7 text-xs font-bold rounded-xl px-3 ${aiDifficulty === "easy" ? "bg-sky-500 text-white" : "text-sky-300"}`}
          >
            Easy
          </Button>
          <Button
            onClick={() => setAiDifficulty("hard")}
            variant="ghost"
            size="sm"
            className={`h-7 text-xs font-bold rounded-xl px-3 ${aiDifficulty === "hard" ? "bg-sky-500 text-white" : "text-sky-300"}`}
          >
            Hard
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3 w-full">
          <Button
            onClick={() => startGame(2, true)}
            className="h-14 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-extrabold text-base shadow-lg flex items-center justify-between px-5 active:scale-95 transition-all"
          >
            <span className="flex items-center gap-2">
              <Cpu className="h-5 w-5" /> vs Computer (You: Red)
            </span>
            <Play className="h-4 w-4" />
          </Button>

          <Button
            onClick={() => startGame(2, false)}
            className="h-14 rounded-2xl bg-gradient-to-r from-red-500 to-yellow-500 text-white font-extrabold text-base shadow-lg flex items-center justify-between px-5 active:scale-95 transition-all"
          >
            <span className="flex items-center gap-2">
              <Users className="h-5 w-5" /> 2 Players Pass & Play
            </span>
            <Play className="h-4 w-4" />
          </Button>

          <Button
            onClick={() => startGame(4, false)}
            className="h-14 rounded-2xl bg-gradient-to-r from-sky-500 via-emerald-500 to-red-500 text-white font-extrabold text-base shadow-lg flex items-center justify-between px-5 active:scale-95 transition-all"
          >
            <span className="flex items-center gap-2">
              <Users className="h-5 w-5" /> 4 Players Pass & Play
            </span>
            <Play className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2 py-1 w-full select-none max-w-[500px] mx-auto overflow-hidden relative">
      {showFireworks && <FireworksOverlay />}

      <div className="flex items-center justify-between w-full px-1">
        <Badge
          variant="outline"
          className={`border-white/20 font-black text-xs px-3 py-1 ${COLOR_THEMES[currentColor]?.text || ""} bg-white/10 backdrop-blur-md`}
        >
          {gameWinner
            ? `🎉 Winner: ${gameWinner}!`
            : `Turn: ${COLOR_THEMES[currentColor]?.name || ""}${isComputerTurn ? " (Bot)" : ""}`}
        </Badge>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => {
              setSoundMuted(!soundMuted);
              audioFX.enabled = soundMuted;
            }}
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-xl border border-white/20 text-sky-400"
          >
            {soundMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </Button>

          <Button
            onClick={() => setPlayerCount(null)}
            variant="ghost"
            size="sm"
            className="rounded-xl border border-white/20 text-sky-400 hover:bg-sky-500/10 gap-1 text-xs font-bold h-8 px-2.5"
          >
            <RotateCcw className="h-3 w-3" /> Mode
          </Button>
        </div>
      </div>

      <div className="h-6 min-h-[24px] text-center flex items-center justify-center">
        {statusMsg && (
          <div className="text-[11px] font-bold text-sky-400 bg-sky-500/10 border border-sky-500/20 px-3 py-0.5 rounded-full">
            {statusMsg}
          </div>
        )}
      </div>

      <div className="md:hidden flex flex-col items-center justify-center mb-1">
        <button
          onClick={() => handleCornerDiceClick(currentColor)}
          disabled={isRolling || isMoving || diceVal !== null || isComputerTurn}
          className={`flex items-center gap-3 px-4 py-2 rounded-2xl border-2 backdrop-blur-xl transition-all shadow-lg ${
            currentColor === "red"
              ? "border-red-500 bg-red-500/30 text-red-400 shadow-red-500/20"
              : currentColor === "green"
              ? "border-emerald-500 bg-emerald-500/30 text-emerald-400 shadow-emerald-500/20"
              : currentColor === "yellow"
              ? "border-yellow-500 bg-yellow-500/30 text-yellow-400 shadow-yellow-500/20"
              : "border-sky-500 bg-sky-500/30 text-sky-400 shadow-sky-500/20"
          }`}
        >
          <div className="text-xs font-black uppercase tracking-wider">
            {COLOR_THEMES[currentColor].name}'s Turn
          </div>
          <VisualDice value={diceVal} isRolling={isRolling} />
        </button>
      </div>

      <div className="flex items-center justify-center gap-2 sm:gap-3 w-full">
        <div className="hidden md:flex flex-col justify-between h-[300px] sm:h-[340px]">
          {activePlayers.includes("red") ? (
            <button
              onClick={() => handleCornerDiceClick("red")}
              disabled={currentColor !== "red" || isRolling || isMoving || diceVal !== null || isComputerTurn}
              className={`flex flex-col items-center p-1.5 rounded-2xl border-2 backdrop-blur-xl transition-all ${
                currentColor === "red"
                  ? "border-red-500 bg-red-500/30 shadow-[0_0_18px_rgba(220,38,38,0.7)] scale-105 cursor-pointer"
                  : "border-white/20 bg-black/50 opacity-40 cursor-not-allowed"
              }`}
            >
              <div className="text-[10px] font-black text-red-400 uppercase pb-1">Red</div>
              <VisualDice value={currentColor === "red" ? diceVal : null} isRolling={currentColor === "red" && isRolling} />
            </button>
          ) : <div className="w-12 h-12" />}

          {activePlayers.includes("blue") ? (
            <button
              onClick={() => handleCornerDiceClick("blue")}
              disabled={currentColor !== "blue" || isRolling || isMoving || diceVal !== null || isComputerTurn}
              className={`flex flex-col items-center p-1.5 rounded-2xl border-2 backdrop-blur-xl transition-all ${
                currentColor === "blue"
                  ? "border-sky-500 bg-sky-500/30 shadow-[0_0_18px_rgba(2,132,199,0.7)] scale-105 cursor-pointer"
                  : "border-white/20 bg-black/50 opacity-40 cursor-not-allowed"
              }`}
            >
              <div className="text-[10px] font-black text-sky-400 uppercase pb-1">Blue</div>
              <VisualDice value={currentColor === "blue" ? diceVal : null} isRolling={currentColor === "blue" && isRolling} />
            </button>
          ) : <div className="w-12 h-12" />}
        </div>

        <div className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[340px] md:h-[340px] rounded-3xl border-2 border-slate-900 dark:border-white/20 bg-slate-950 shadow-2xl overflow-hidden relative flex-shrink-0">
          <svg viewBox="0 0 15 15" className="w-full h-full">
            <rect x="0" y="0" width="6" height="6" fill="#dc2626" />
            <rect x="0.8" y="0.8" width="4.4" height="4.4" fill="#ffffff" rx="0.6" />
            {YARD_COORDS.red.map(([r, c], i) => (
              <g key={i}>
                <circle cx={c + 0.5} cy={r + 0.5} r="0.65" fill="#ffffff" stroke="#dc2626" strokeWidth="0.12" />
                <circle cx={c + 0.5} cy={r + 0.5} r="0.45" fill="#fca5a5" />
              </g>
            ))}

            <rect x="9" y="0" width="6" height="6" fill="#16a34a" />
            <rect x="9.8" y="0.8" width="4.4" height="4.4" fill="#ffffff" rx="0.6" />
            {YARD_COORDS.green.map(([r, c], i) => (
              <g key={i}>
                <circle cx={c + 0.5} cy={r + 0.5} r="0.65" fill="#ffffff" stroke="#16a34a" strokeWidth="0.12" />
                <circle cx={c + 0.5} cy={r + 0.5} r="0.45" fill="#86efac" />
              </g>
            ))}

            <rect x="9" y="9" width="6" height="6" fill="#eab308" />
            <rect x="9.8" y="9.8" width="4.4" height="4.4" fill="#ffffff" rx="0.6" />
            {YARD_COORDS.yellow.map(([r, c], i) => (
              <g key={i}>
                <circle cx={c + 0.5} cy={r + 0.5} r="0.65" fill="#ffffff" stroke="#eab308" strokeWidth="0.12" />
                <circle cx={c + 0.5} cy={r + 0.5} r="0.45" fill="#fef08a" />
              </g>
            ))}

            <rect x="0" y="9" width="6" height="6" fill="#0284c7" />
            <rect x="0.8" y="9.8" width="4.4" height="4.4" fill="#ffffff" rx="0.6" />
            {YARD_COORDS.blue.map(([r, c], i) => (
              <g key={i}>
                <circle cx={c + 0.5} cy={r + 0.5} r="0.65" fill="#ffffff" stroke="#0284c7" strokeWidth="0.12" />
                <circle cx={c + 0.5} cy={r + 0.5} r="0.45" fill="#7dd3fc" />
              </g>
            ))}

            {Array(15).fill(0).map((_, r) =>
              Array(15).fill(0).map((_, c) => {
                if (
                  (r < 6 && c < 6) ||
                  (r < 6 && c > 8) ||
                  (r > 8 && c < 6) ||
                  (r > 8 && c > 8) ||
                  (r >= 6 && r <= 8 && c >= 6 && c <= 8)
                ) {
                  return null;
                }

                let cellFill = "#ffffff";
                if (r === 7 && c >= 1 && c <= 5) cellFill = "#dc2626";
                else if (r === 6 && c === 1) cellFill = "#dc2626";
                else if (c === 7 && r >= 1 && r <= 5) cellFill = "#16a34a";
                else if (r === 1 && c === 8) cellFill = "#16a34a";
                else if (r === 7 && c >= 9 && c <= 13) cellFill = "#eab308";
                else if (r === 8 && c === 13) cellFill = "#eab308";
                else if (c === 7 && r >= 9 && r <= 13) cellFill = "#0284c7";
                else if (r === 13 && c === 6) cellFill = "#0284c7";

                return (
                  <rect
                    key={`${r}-${c}`}
                    x={c}
                    y={r}
                    width="1"
                    height="1"
                    fill={cellFill}
                    stroke="#0f172a"
                    strokeWidth="0.04"
                  />
                );
              })
            )}

            <polygon points="6,6 7.5,7.5 6,9" fill="#dc2626" />
            <polygon points="6,6 7.5,7.5 9,6" fill="#16a34a" />
            <polygon points="9,6 7.5,7.5 9,9" fill="#eab308" />
            <polygon points="6,9 7.5,7.5 9,9" fill="#0284c7" />

            {[[2, 6], [1, 8], [6, 12], [8, 13], [12, 8], [13, 6], [8, 2], [6, 1]].map(([r, c], i) => (
              <text
                key={i}
                x={c + 0.5}
                y={r + 0.72}
                fontSize="0.55"
                textAnchor="middle"
                fill="#475569"
                fontWeight="bold"
              >
                ★
              </text>
            ))}
          </svg>

          {/* DYNAMIC PAWN OVERLAY */}
          <div className="absolute inset-0 grid grid-cols-15 grid-rows-15 pointer-events-none">
            {pawns.map((p) => {
              const [r, c] = getPawnCoords(p);
              const canMove = p.color === currentColor && diceVal !== null && !isMoving && !isComputerTurn && (p.step !== -1 || diceVal === 6);
              const isHopping = movingPawnId === p.id;
              const theme = COLOR_THEMES[p.color];

              return (
                <div
                  key={p.id}
                  style={{
                    gridRowStart: Math.floor(r) + 1,
                    gridColumnStart: Math.floor(c) + 1,
                  }}
                  className="pointer-events-auto flex items-center justify-center z-20"
                >
                  <button
                    onClick={() => animateHopPawn(p, diceVal!)}
                    disabled={!canMove}
                    className={`relative flex items-center justify-center transition-transform ${
                      canMove ? "animate-bounce cursor-pointer scale-110 z-30" : ""
                    } ${isHopping ? "-translate-y-3 scale-125 duration-200" : ""}`}
                  >
                    <LocationPinPawn color={theme.fill} glow={canMove ? theme.glow : ""} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hidden md:flex flex-col justify-between h-[300px] sm:h-[340px]">
          {activePlayers.includes("green") ? (
            <button
              onClick={() => handleCornerDiceClick("green")}
              disabled={currentColor !== "green" || isRolling || isMoving || diceVal !== null || isComputerTurn}
              className={`flex flex-col items-center p-1.5 rounded-2xl border-2 backdrop-blur-xl transition-all ${
                currentColor === "green"
                  ? "border-emerald-500 bg-emerald-500/30 shadow-[0_0_18px_rgba(22,163,74,0.7)] scale-105 cursor-pointer"
                  : "border-white/20 bg-black/50 opacity-40 cursor-not-allowed"
              }`}
            >
              <VisualDice value={currentColor === "green" ? diceVal : null} isRolling={currentColor === "green" && isRolling} />
              <div className="text-[10px] font-black text-emerald-400 uppercase pt-1">Green</div>
            </button>
          ) : <div className="w-12 h-12" />}

          {activePlayers.includes("yellow") ? (
            <button
              onClick={() => handleCornerDiceClick("yellow")}
              disabled={currentColor !== "yellow" || isRolling || isMoving || diceVal !== null || isComputerTurn}
              className={`flex flex-col items-center p-1.5 rounded-2xl border-2 backdrop-blur-xl transition-all ${
                currentColor === "yellow"
                  ? "border-yellow-500 bg-yellow-500/30 shadow-[0_0_18px_rgba(234,179,8,0.7)] scale-105 cursor-pointer"
                  : "border-white/20 bg-black/50 opacity-40 cursor-not-allowed"
              }`}
            >
              <VisualDice value={currentColor === "yellow" ? diceVal : null} isRolling={currentColor === "yellow" && isRolling} />
              <div className="text-[10px] font-black text-yellow-400 uppercase pt-1">Yellow</div>
            </button>
          ) : <div className="w-12 h-12" />}
        </div>

      </div>
    </div>
  );
}

export default function ArcadeGames() {
  const { effectMode, setEffectMode } = useEffectMode();

  return (
    <div className="w-full max-w-4xl mx-auto py-2 relative">
      <div className="relative z-10 flex items-center justify-between mb-3 px-2">
        <Link href="/">
          <Button variant="outline" size="sm" className="rounded-xl border-white/30 bg-white/10 text-sky-400 hover:bg-white/20 gap-2 font-bold text-xs">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
          </Button>
        </Link>

        <div className="flex items-center gap-1.5 bg-white/20 dark:bg-black/40 p-1 rounded-2xl border border-white/20 backdrop-blur-xl">
          <Button
            onClick={() => setEffectMode("snow")}
            variant="ghost"
            size="sm"
            className={`h-7 text-xs font-bold rounded-xl gap-1 px-2.5 ${effectMode === "snow" ? "bg-sky-500 text-white" : "text-sky-300"}`}
          >
            <Snowflake className="h-3.5 w-3.5" /> Snowfall
          </Button>
          <Button
            onClick={() => setEffectMode("cyber")}
            variant="ghost"
            size="sm"
            className={`h-7 text-xs font-bold rounded-xl gap-1 px-2.5 ${effectMode === "cyber" ? "bg-sky-500 text-white" : "text-sky-300"}`}
          >
            <MoonIcon className="h-3.5 w-3.5" /> Cyber
          </Button>
          <Button
            onClick={() => setEffectMode("normal")}
            variant="ghost"
            size="sm"
            className={`h-7 text-xs font-bold rounded-xl gap-1 px-2.5 ${effectMode === "normal" ? "bg-sky-500 text-white" : "text-sky-300"}`}
          >
            <Sparkles className="h-3.5 w-3.5" /> Sea Waves
          </Button>
        </div>
      </div>

      <Card className="relative z-10 border-white/50 dark:border-white/15 border-t-white/80 dark:border-t-white/30 bg-white/40 dark:bg-white/5 backdrop-blur-3xl rounded-3xl shadow-2xl shadow-sky-500/10 overflow-hidden">
        <CardHeader className="text-center border-b border-sky-500/20 pb-3 pt-4">
          <CardTitle className="text-2xl font-black text-sky-500 flex items-center justify-center gap-2">
            <Trophy className="h-6 w-6" /> Developer's Game Arcade
          </CardTitle>
          <CardDescription className="text-slate-600 dark:text-sky-200/70 text-xs">
            Tap your corner dice box to roll and play live!
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-3 pb-3">
          <Tabs defaultValue="ludo" className="w-full">
            <div className="flex justify-center mb-3">
              <TabsList className="grid grid-cols-2 w-full max-w-xs bg-white/30 dark:bg-white/5 border border-white/40 dark:border-white/15 p-1 rounded-2xl backdrop-blur-2xl">
                <TabsTrigger
                  value="ludo"
                  className="rounded-xl font-bold text-xs data-[state=active]:bg-sky-500 data-[state=active]:text-white transition-all"
                >
                  Classic Ludo
                </TabsTrigger>
                <TabsTrigger
                  value="tictactoe"
                  className="rounded-xl font-bold text-xs data-[state=active]:bg-sky-500 data-[state=active]:text-white transition-all"
                >
                  Tic-Tac-Toe
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="ludo" className="focus-visible:outline-none">
              <FullLudoGame />
            </TabsContent>

            <TabsContent value="tictactoe" className="focus-visible:outline-none">
              <TicTacToe />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}