"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import {
  Mail,
  ExternalLink,
  Code2,
  Sparkles,
  Terminal,
  Send,
  ArrowUpRight,
  Briefcase,
  Layers,
  HeartHandshake,
  Menu,
  Sun,
  Moon,
  MessageSquare,
  Gamepad2,
  Snowflake,
  Waves,
  Video,
  Utensils,
  Compass,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useEffectMode } from "@/components/effect-provider";

// --- CUSTOM SVG BRAND ICONS ---
function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function YoutubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.016 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

// --- CUSTOM LANGUAGE CODE ICONS (SVG) ---
function JavaIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.03 21.05c-3.15 0-5.74-.71-7.05-1.78-.45-.37-.09-.92.42-.71 3.23 1.35 8.16 1.35 11.26 0 .51-.21.87.34.42.71-1.31 1.07-3.9 1.78-7.05 1.78zm0-4.47c-2.42 0-4.41-.53-5.42-1.33-.37-.3-.08-.75.34-.58 2.37.95 7.82.95 10.16 0 .42-.17.71.28.34.58-1.01.8-3 1.33-5.42 1.33zm1.18-4.14c-1.89 0-3.46-.41-4.24-1.03-.3-.24-.07-.61.27-.47 1.78.75 6.07.75 7.85 0 .34-.14.57.23.27.47-.78.62-2.35 1.03-4.15 1.03zm-1.18-3.79c-1.36 0-2.49-.29-3.05-.73-.24-.19-.05-.48.22-.37 1.28.53 4.36.53 5.64 0 .27-.11.46.18.22.37-.56.44-1.69.73-3.03.73zM13.2 2c.11.13.12.33.02.48-.68 1.02-2.22 3.42-2.22 4.96 0 1.21.57 2.02 1.39 2.59-.14-.23-.22-.49-.22-.77 0-1.28 1.74-3.56 2.37-4.62.14-.24.08-.55-.13-.71-.74-.59-1.06-.6-1.21.33z" />
    </svg>
  );
}

function JavaScriptIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M3 3h18v18H3V3zm15.34 13.56c.39-.23.65-.54.78-.93l-1.52-.63c-.15.36-.37.6-.67.73-.3.13-.64.2-1.02.2-.62 0-1.1-.15-1.44-.45-.34-.3-.51-.73-.51-1.3v-4.14h-1.8v4.22c0 .93.26 1.66.78 2.2.52.54 1.25.81 2.2.81.76 0 1.41-.18 1.95-.54.54-.36.9-.84 1.08-1.44l1.45.6c-.36.92-.92 1.63-1.68 2.14-.76.51-1.66.77-2.7.77-1.17 0-2.13-.36-2.88-1.08-.75-.72-1.13-1.68-1.13-2.88V11.2c0-1.2.38-2.16 1.14-2.88.76-.72 1.72-1.08 2.88-1.08 1.02 0 1.88.27 2.58.81.7.54 1.16 1.3 1.38 2.28l-1.56.45c-.18-.75-.54-1.32-1.08-1.71-.54-.39-1.2-.58-1.98-.58-.72 0-1.32.21-1.8.63-.48.42-.72 1.02-.72 1.8v3.42c0 .78.24 1.38.72 1.8.48.42 1.08.63 1.8.63.78 0 1.44-.21 1.98-.63z" />
    </svg>
  );
}

function PythonIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M11.95 2C8.68 2 8.5 3.47 8.5 3.47v2.03h7.02v1H6.5s-3 .15-3 3.5v3c0 3.35 2.65 3.47 2.65 3.47h1.6v-2.03s-.08-2.03 2.03-2.03h4.03s2.03.05 2.03-2.03V6.5S16.02 2 11.95 2zM10.15 4.5a1 1 0 110 2 1 1 0 010-2z" />
      <path d="M12.05 22c3.27 0 3.45-1.47 3.45-1.47v-2.03H8.48v-1h9.02s3-.15 3-3.5v-3c0-3.35-2.65-3.47-2.65-3.47h-1.6v2.03s.08 2.03-2.03 2.03H10.2s-2.03-.05-2.03 2.03v3.47s.48 4.5 4.55 4.5zM13.85 19.5a1 1 0 110-2 1 1 0 010 2z" />
    </svg>
  );
}

function TypeScriptIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M3 3h18v18H3V3zm10.98 11.94c0 .87-.24 1.55-.72 2.04-.48.49-1.14.73-1.98.73-.78 0-1.42-.21-1.92-.63-.5-.42-.78-1.02-.84-1.8h1.74c.06.39.21.69.45.9.24.21.57.32.99.32.42 0 .74-.11.96-.33.22-.22.33-.52.33-.9 0-.39-.12-.7-.36-.93-.24-.23-.65-.45-1.23-.66l-.75-.27c-.84-.3-1.47-.72-1.89-1.26-.42-.54-.63-1.22-.63-2.04 0-.81.27-1.46.81-1.95.54-.49 1.25-.73 2.13-.73.78 0 1.41.2 1.89.6.48.4.77.96.87 1.68h-1.68c-.06-.3-.19-.54-.39-.72-.2-.18-.46-.27-.78-.27-.36 0-.64.09-.84.27-.2.18-.3.42-.3.72 0 .3.12.55.36.75.24.2.66.41 1.26.63l.75.27c.9.33 1.56.77 1.98 1.32.42.55.63 1.24.63 2.07zm5.52.87v-5.25h1.5v-1.32h-1.5V6.84h-1.65v1.38h-1.05v1.32h1.05v4.5c0 .48.12.84.36 1.08.24.24.6.36 1.08.36.15 0 .3-.02.45-.06z" />
    </svg>
  );
}

function CppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19.3 12.35h-1.9v-1.9h-1.35v1.9h-1.9v1.35h1.9v1.9h1.35v-1.9h1.9v-1.35zm3.15 0h-1.9v-1.9h-1.35v1.9h-1.9v1.35h1.9v1.9h1.35v-1.9h1.9v-1.35zM11.65 8.1c-.93 0-1.74.34-2.43 1.02-.69.68-1.03 1.5-1.03 2.43 0 .93.34 1.74 1.03 2.42.69.68 1.5 1.02 2.43 1.02.72 0 1.38-.2 1.98-.6.6-.4 1.04-.95 1.32-1.65h-1.59c-.21.4-.48.71-.81.93-.33.22-.72.33-1.17.33-.54 0-1-.19-1.38-.57-.38-.38-.57-.84-.57-1.38 0-.54.19-1 .57-1.38.38-.38.84-.57 1.38-.57.45 0 .84.11 1.17.33.33.22.6.53.81.93h1.59c-.28-.7-.72-1.25-1.32-1.65-.6-.4-1.26-.6-1.98-.6zM5.5 8.1c-.93 0-1.74.34-2.43 1.02C2.38 9.8 2.04 10.62 2.04 11.55c0 .93.34 1.74 1.03 2.42.69.68 1.5 1.02 2.43 1.02.72 0 1.38-.2 1.98-.6.6-.4 1.04-.95 1.32-1.65H7.21c-.21.4-.48.71-.81.93-.33.22-.72.33-1.17.33-.54 0-1-.19-1.38-.57-.38-.38-.57-.84-.57-1.38 0-.54.19-1 .57-1.38.38-.38.84-.57 1.38-.57.45 0 .84.11 1.17.33.33.22.6.53.81.93h1.59c-.28-.7-.72-1.25-1.32-1.65-.6-.4-1.26-.6-1.98-.6z" />
    </svg>
  );
}

function useAnimatedCounter(target: number, duration: number = 1800) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime: number | null = null;

          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOut * target));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [target, duration]);

  return { count, elementRef };
}

const skillsData = [
  { language: "Java", performance: 95 },
  { language: "JavaScript", performance: 90 },
  { language: "Python", performance: 85 },
  { language: "TypeScript", performance: 80 },
  { language: "C++", performance: 75 },
];

const chartConfig = {
  performance: {
    label: "Proficiency (%)",
    color: "#38bdf8",
  },
};

// CUSTOM RECHARTS BAR TOP ICON RENDERER
const CustomBarTopIconLabel = (props: { x?: number; y?: number; width?: number; value?: number; index?: number }) => {
  const { x = 0, y = 0, width = 0, index = 0 } = props;
  const lang = skillsData[index]?.language;

  const renderIcon = () => {
    switch (lang) {
      case "Java":
        return <JavaIcon className="w-5 h-5 text-red-500" />;
      case "JavaScript":
        return <JavaScriptIcon className="w-5 h-5 text-yellow-400" />;
      case "Python":
        return <PythonIcon className="w-5 h-5 text-blue-400" />;
      case "TypeScript":
        return <TypeScriptIcon className="w-5 h-5 text-sky-400" />;
      case "C++":
        return <CppIcon className="w-5 h-5 text-indigo-400" />;
      default:
        return null;
    }
  };

  return (
    <g transform={`translate(${x + width / 2 - 10},${y - 28})`}>
      <foreignObject width="20" height="20">
        <div className="flex items-center justify-center w-full h-full drop-shadow-md">
          {renderIcon()}
        </div>
      </foreignObject>
    </g>
  );
};

const projects = [
  {
    title: "AI-Powered Workspace",
    description:
      "A real-time collaborative workspace featuring AI auto-summarization and custom workflow automation.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI API", "Prisma"],
    link: "/projects/ai-workspace",
    github: "https://github.com/katnoriaaditya08",
    featured: true,
  },
  {
    title: "High-Throughput Analytics Dashboard",
    description:
      "Data visualization engine designed for processing live streams with customizable widget grids.",
    tags: ["React", "Recharts", "Node.js", "Redis", "WebSocket"],
    link: "/projects/analytics-dashboard",
    github: "https://github.com/katnoriaaditya08",
    featured: true,
  },
  {
    title: "E-Commerce Microservices Suite",
    description:
      "Scalable backend services handling inventory management, payment processing, and order routing.",
    tags: ["Java", "Spring Boot", "Docker", "PostgreSQL", "Kafka"],
    link: "/projects/ecommerce-suite",
    github: "https://github.com/katnoriaaditya08",
    featured: false,
  },
];

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Tech Solutions Inc.",
    period: "2024 - Present",
    description:
      "Architected and deployed enterprise Next.js applications, improving page performance by 40% and leading frontend modularization.",
  },
  {
    role: "Software Engineering Intern",
    company: "Innovate AI Lab",
    period: "2023 - 2024",
    description:
      "Integrated LLM endpoints into client workflows, built data pipelines in Python, and crafted responsive UI components.",
  },
];

const hobbies = [
  {
    name: "Making AI Videos",
    description: "Creating AI video content and experimental visual scripts.",
    icon: <Video className="h-5 w-5 text-sky-400" />,
  },
  {
    name: "Cooking",
    description: "Experimenting with global recipes and culinary arts.",
    icon: <Utensils className="h-5 w-5 text-emerald-400" />,
  },
  {
    name: "Hiking & Camping",
    description: "Exploring mountain trails, nature photography, and outdoors.",
    icon: <Compass className="h-5 w-5 text-amber-400" />,
  },
  {
    name: "Playing Football",
    description: "Playing weekend matches with friends and watching live games.",
    icon: <YoutubeIcon className="h-5 w-5 text-red-500" />,
  },
];

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Arcade", href: "/arcade" },
  { name: "Contact", href: "#contact" },
];

const faqs = [
  {
    q: "What technologies do you prefer for full-stack buildouts?",
    a: "My core stack includes Next.js, React, TypeScript, Tailwind CSS for frontend engineering, backed by Node.js or Java Spring Boot for backend microservices, paired with PostgreSQL or MongoDB.",
  },
  {
    q: "Are you open to full-time remote or freelance contract roles?",
    a: "Yes! I am actively available for high-impact full-time remote engineering roles as well as selective technical consulting/freelance buildouts.",
  },
  {
    q: "How do you optimize application performance and prevent UI lag?",
    a: "I prioritize GPU-accelerated CSS properties (`transform`, `opacity`), leverage React server components, optimize image delivery via Next.js `<Image />`, and maintain modular state architecture.",
  },
  {
    q: "Can you integrate AI API features into existing software platforms?",
    a: "Absolutely. I have experience connecting workflows to OpenAI, Anthropic, and custom LLM REST endpoints for automated content generation, smart search, and chat pipelines.",
  },
  {
    q: "What is your typical project delivery workflow?",
    a: "I follow an iterative agile approach: requirements mapping -> prototype architecture -> component assembly -> API integration -> performance audit -> deployment on Vercel or Cloud infra.",
  },
];

export default function Home() {
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const { theme, setTheme } = useTheme();
  const { effectMode, setEffectMode } = useEffectMode();
  const [mounted, setMounted] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const projectsCounter = useAnimatedCounter(15, 1800);
  const javaCounter = useAnimatedCounter(95, 2000);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDirectEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const targetEmail = "katnoriaaditya08@gmail.com";
    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(
      emailSubject || "Hello from Portfolio Website"
    )}&body=${encodeURIComponent(emailBody)}`;
    
    window.location.href = mailtoUrl;
    setTimeout(() => {
      window.open(mailtoUrl, "_blank");
    }, 300);
  };

  const cycleModes = () => {
    if (theme === "dark" && effectMode === "none") {
      setTheme("light");
    } else if (theme === "light" && effectMode === "none") {
      setTheme("dark");
      setEffectMode("snow");
    } else if (effectMode === "snow") {
      setEffectMode("cyber");
    } else if (effectMode === "cyber") {
      setEffectMode("normal");
    } else {
      setTheme("dark");
      setEffectMode("none");
    }
  };

  const getModeLabel = () => {
    if (effectMode === "snow") return { label: "Snowfall", icon: <Snowflake className="h-4 w-4" /> };
    if (effectMode === "cyber") return { label: "Cyber", icon: <Sparkles className="h-4 w-4" /> };
    if (effectMode === "normal") return { label: "Sea Waves", icon: <Waves className="h-4 w-4" /> };
    if (theme === "light") return { label: "Light", icon: <Sun className="h-4 w-4" /> };
    return { label: "Dark", icon: <Moon className="h-4 w-4" /> };
  };

  const currentMode = getModeLabel();

  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-sky-100 transition-colors duration-300 relative overflow-x-hidden selection:bg-sky-500/30">
      
      {/* High-Vibrancy Ambient Background Orbs */}
      <div className="fixed top-[-100px] left-1/4 -translate-x-1/2 w-[700px] h-[700px] bg-sky-500/20 dark:bg-sky-500/25 blur-[150px] rounded-full pointer-events-none -z-10 animate-pulse duration-1000" />
      <div className="fixed top-[40%] right-[-150px] w-[600px] h-[600px] bg-blue-600/20 dark:bg-blue-600/20 blur-[160px] rounded-full pointer-events-none -z-10" />
      <div className="fixed bottom-[-100px] left-1/3 w-[650px] h-[650px] bg-cyan-500/15 dark:bg-cyan-500/20 blur-[170px] rounded-full pointer-events-none -z-10" />

      {/* --- FLOATING IOS REFLECTIVE GLASS NAVBAR --- */}
      <header className="fixed top-4 inset-x-0 z-50 mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div className="flex h-16 items-center justify-between rounded-2xl border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 backdrop-blur-2xl shadow-lg px-6 transition-all">
          <a href="#" className="flex items-center gap-2.5 font-bold tracking-tight text-lg group">
            <div className="p-1.5 rounded-xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-500 border border-sky-500/20 group-hover:bg-sky-500 group-hover:text-white transition-all shadow-sm">
              <Code2 className="h-5 w-5" />
            </div>
            <span className="bg-gradient-to-r from-sky-600 to-blue-600 dark:from-sky-400 dark:to-blue-500 bg-clip-text text-transparent font-extrabold text-xl">
              Aditya.dev
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700 dark:text-sky-200">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-sky-500 dark:hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {mounted && (
              <Button
                variant="outline"
                onClick={cycleModes}
                className="rounded-xl border-slate-300 dark:border-white/20 bg-slate-100 dark:bg-white/10 text-sky-600 dark:text-sky-300 backdrop-blur-md shadow-sm transition-all active:scale-95 text-xs font-bold gap-1.5 px-3 h-9"
              >
                {currentMode.icon} {currentMode.label}
              </Button>
            )}
            <a href="#contact">
              <Button size="sm" className="rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white border-none shadow-lg shadow-sky-500/25 px-5 font-bold active:scale-95 transition-transform">
                Hire Me
              </Button>
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            {mounted && (
              <Button
                variant="outline"
                size="sm"
                onClick={cycleModes}
                className="rounded-xl border-slate-300 dark:border-white/20 bg-slate-100 dark:bg-white/10 text-sky-600 dark:text-sky-300 text-xs font-bold gap-1 px-2.5"
              >
                {currentMode.icon} {currentMode.label}
              </Button>
            )}
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger className="inline-flex items-center justify-center rounded-xl p-2 text-sky-500 hover:bg-sky-500/10 transition-colors">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] max-w-sm border-l border-slate-200 dark:border-white/15 bg-white/95 dark:bg-black/90 backdrop-blur-3xl text-slate-900 dark:text-sky-100 p-6 flex flex-col justify-between shadow-2xl">
                <div>
                  <SheetHeader className="pb-6 border-b border-sky-500/20">
                    <SheetTitle className="text-left flex items-center gap-2.5 text-sky-500 font-extrabold text-xl">
                      <Code2 className="h-6 w-6" /> Aditya.dev
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="flex flex-col gap-3 pt-6">
                    {navLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsSheetOpen(false)}
                        className="text-base font-semibold text-slate-800 dark:text-sky-100 hover:text-sky-500 dark:hover:text-white transition-all p-3.5 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10"
                      >
                        {link.name}
                      </a>
                    ))}
                  </nav>
                </div>
                <div className="pt-6 border-t border-sky-500/20 space-y-4">
                  <a href="#contact" onClick={() => setIsSheetOpen(false)} className="w-full block">
                    <Button className="w-full rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold h-12 shadow-lg shadow-sky-500/25">
                      Hire Me
                    </Button>
                  </a>
                  <p className="text-xs text-center text-slate-500 dark:text-sky-300/60">
                    © {new Date().getFullYear()} Aditya. All rights reserved.
                  </p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* --- MAIN CONTAINER --- */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-36 pb-20 space-y-36">
        
        {/* --- HERO SECTION --- */}
        <section className="flex flex-col items-center text-center space-y-8 py-10 relative">
      

          
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-tight text-slate-900 dark:text-white">
              Crafting digital products with{" "}
              <span className="bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 dark:from-sky-400 dark:via-cyan-400 dark:to-blue-500 bg-clip-text text-transparent">
                precision & AI.
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-slate-700 dark:text-sky-200/90 leading-relaxed max-w-4xl font-light">
              Hi, I'm <span className="font-semibold text-sky-600 dark:text-sky-400">Aditya</span>. Full Stack Developer, AI Enthusiast, and Problem Solver passionate about modern web architecture and high-performance applications.
            </p>
            

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <div className="flex gap-4">
              <a href="#projects">
                <Button size="lg" className="rounded-2xl px-8 shadow-xl shadow-sky-500/25 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white border-none font-bold text-base h-12 active:scale-95 transition-transform">
                  View My Work <ArrowUpRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <a href="#contact">
                <Button size="lg" variant="outline" className="rounded-2xl px-8 border-slate-300 dark:border-white/20 text-slate-900 dark:text-white bg-white/80 dark:bg-white/10 backdrop-blur-xl font-bold text-base h-12 shadow-sm transition-all active:scale-95">
                  Contact Me
                </Button>
              </a>
            </div>

            <Separator orientation="vertical" className="hidden sm:block h-8 mx-2 bg-sky-500/20" />

            <div className="flex gap-2">
              <a href="https://github.com/katnoriaaditya08" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Button variant="ghost" size="icon" className="rounded-2xl border-slate-300 dark:border-white/20 text-slate-700 dark:text-sky-200 h-12 w-12 border bg-white/80 dark:bg-white/10 backdrop-blur-xl shadow-sm transition-all active:scale-95">
                  <GithubIcon className="h-5 w-5" />
                </Button>
              </a>
              <a href="https://www.linkedin.com/in/aditya-aditya-666403258/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Button variant="ghost" size="icon" className="rounded-2xl border-slate-300 dark:border-white/20 text-slate-700 dark:text-sky-200 h-12 w-12 border bg-white/80 dark:bg-white/10 backdrop-blur-xl shadow-sm transition-all active:scale-95">
                  <LinkedinIcon className="h-5 w-5" />
                </Button>
              </a>
              <a href="mailto:katnoriaaditya08@gmail.com" aria-label="Gmail">
                <Button variant="ghost" size="icon" className="rounded-2xl border-slate-300 dark:border-white/20 text-slate-700 dark:text-sky-200 h-12 w-12 border bg-white/80 dark:bg-white/10 backdrop-blur-xl shadow-sm transition-all active:scale-95">
                  <Mail className="h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* --- ABOUT SECTION --- */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-sky-500 uppercase bg-sky-500/10 border border-sky-500/20 px-3.5 py-1.5 rounded-full w-fit backdrop-blur-md">
              <Sparkles className="h-4 w-4" /> About Me
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Driven by curiosity, fueled by clean code.
            </h2>
            <p className="text-lg sm:text-xl leading-relaxed text-slate-700 dark:text-sky-200/90 font-light">
              I am deeply passionate about computer science, problem-solving, and pushing the boundaries of what's possible on the web. Whether I'm designing complex data structures, exploring digital electronics, or experimenting with the latest AI tools, I love turning complex challenges into elegant solutions.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div 
                ref={projectsCounter.elementRef} 
                className="group relative p-6 rounded-3xl bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/15 backdrop-blur-2xl shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 w-20 h-20 bg-sky-500/10 rounded-full blur-xl group-hover:bg-sky-500/20 transition-all" />
                <p className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-sky-500 to-blue-600 dark:from-sky-400 dark:to-blue-500 bg-clip-text text-transparent tracking-tight">
                  {projectsCounter.count}+
                </p>
                <p className="text-sm text-slate-600 dark:text-sky-300/90 font-bold pt-2 tracking-wide uppercase">
                  Completed Projects
                </p>
              </div>

              <div 
                ref={javaCounter.elementRef} 
                className="group relative p-6 rounded-3xl bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/15 backdrop-blur-2xl shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 w-20 h-20 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all" />
                <p className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-sky-500 to-blue-600 dark:from-sky-400 dark:to-blue-500 bg-clip-text text-transparent tracking-tight">
                  {javaCounter.count}%
                </p>
                <p className="text-sm text-slate-600 dark:text-sky-300/90 font-bold pt-2 tracking-wide uppercase">
                  Java Proficiency
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 w-full max-w-sm sm:max-w-md mx-auto relative px-4 sm:px-0">
            <div className="relative aspect-square w-full rounded-full p-2.5 bg-gradient-to-b from-slate-200 to-slate-100 dark:from-white/20 dark:to-white/5 backdrop-blur-2xl shadow-xl">
              <Carousel className="w-full h-full rounded-full overflow-hidden border-2 border-slate-300 dark:border-white/20 bg-slate-900">
                <CarouselContent className="h-full">
                  <CarouselItem className="h-full">
                    <div className="relative aspect-square w-full h-full rounded-full overflow-hidden">
                      <Image
                        src="/aditya1 (3).png"
                        alt="Aditya Profile"
                        fill
                        sizes="(max-width: 1024px) 100vw, 450px"
                        className="object-cover rounded-full"
                        priority
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem className="h-full">
                    <div className="relative aspect-square w-full h-full rounded-full overflow-hidden">
                      <Image
                        src="/aditya1 (1).png"
                        alt="Workspace Setup"
                        fill
                        sizes="(max-width: 1024px) 100vw, 450px"
                        className="object-cover rounded-full"
                      />
                    </div>
                  </CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="left-3 bg-black/70 text-sky-400 border-sky-500/30 hover:bg-sky-500 hover:text-white active:scale-90 transition-transform" />
                <CarouselNext className="right-3 bg-black/70 text-sky-400 border-sky-500/30 hover:bg-sky-500 hover:text-white active:scale-90 transition-transform" />
              </Carousel>
            </div>
          </div>
        </section>

        {/* --- SKILLS SECTION WITH EMBEDDED BAR TOP SVG ICONS --- */}
        <section id="skills" className="space-y-10">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-sky-500 uppercase bg-sky-500/10 border border-sky-500/20 px-3.5 py-1.5 rounded-full mx-auto backdrop-blur-md">
              <Terminal className="h-4 w-4" /> Core Competencies
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">Technical Proficiency</h2>
          </div>

          <Tabs defaultValue="chart" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid grid-cols-2 w-[340px] bg-slate-200/80 dark:bg-white/5 border border-slate-300 dark:border-white/15 p-1.5 rounded-2xl backdrop-blur-2xl">
                <TabsTrigger value="chart" className="rounded-xl font-bold data-[state=active]:bg-sky-500 data-[state=active]:text-white transition-all">
                  Performance Chart
                </TabsTrigger>
                <TabsTrigger value="grid" className="rounded-xl font-bold data-[state=active]:bg-sky-500 data-[state=active]:text-white transition-all">
                  Skill Categories
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="chart">
              <Card className="border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 backdrop-blur-2xl shadow-xl rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-extrabold text-sky-500">Language Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[420px] w-full mt-4 pt-4">
                    <ChartContainer config={chartConfig} className="h-full w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={skillsData} margin={{ top: 35, right: 10, left: -10, bottom: 15 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(56, 189, 248, 0.15)" />
                          <XAxis
                            dataKey="language"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={12}
                            className="text-xs sm:text-sm font-semibold fill-sky-600 dark:fill-sky-400"
                          />
                          <YAxis
                            tickLine={false}
                            axisLine={false}
                            tickMargin={12}
                            className="text-xs sm:text-sm font-semibold fill-sky-600 dark:fill-sky-400"
                          />
                          <ChartTooltip
                            cursor={{ fill: "rgba(56, 189, 248, 0.08)" }}
                            content={<ChartTooltipContent />}
                          />
                          <Bar
                            dataKey="performance"
                            fill="#38bdf8"
                            radius={[8, 8, 0, 0]}
                            barSize={58}
                          >
                            {/* Render Icons directly on top of every bar */}
                            <LabelList content={<CustomBarTopIconLabel />} />
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="grid">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 backdrop-blur-2xl shadow-lg rounded-3xl">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-sky-500">Languages</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2.5">
                    <Badge className="bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500 hover:text-white transition-all text-xs py-1.5 px-3 rounded-xl font-semibold flex items-center gap-1.5">
                      <JavaIcon className="w-4 h-4 text-red-500" /> Java
                    </Badge>
                    <Badge className="bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500 hover:text-white transition-all text-xs py-1.5 px-3 rounded-xl font-semibold flex items-center gap-1.5">
                      <JavaScriptIcon className="w-4 h-4 text-yellow-400" /> JavaScript
                    </Badge>
                    <Badge className="bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500 hover:text-white transition-all text-xs py-1.5 px-3 rounded-xl font-semibold flex items-center gap-1.5">
                      <TypeScriptIcon className="w-4 h-4 text-sky-400" /> TypeScript
                    </Badge>
                    <Badge className="bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500 hover:text-white transition-all text-xs py-1.5 px-3 rounded-xl font-semibold flex items-center gap-1.5">
                      <PythonIcon className="w-4 h-4 text-blue-400" /> Python
                    </Badge>
                    <Badge className="bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500 hover:text-white transition-all text-xs py-1.5 px-3 rounded-xl font-semibold flex items-center gap-1.5">
                      <CppIcon className="w-4 h-4 text-indigo-400" /> C++
                    </Badge>
                  </CardContent>
                </Card>

                <Card className="border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 backdrop-blur-2xl shadow-lg rounded-3xl">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-sky-500">Frameworks & Libraries</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2.5">
                    {["React", "Next.js", "Node.js", "Tailwind CSS", "Spring Boot", "Express"].map((fw) => (
                      <Badge key={fw} className="bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500 hover:text-white transition-all text-xs py-1.5 px-3 rounded-xl font-semibold">
                        {fw}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 backdrop-blur-2xl shadow-lg rounded-3xl">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-sky-500">Tools & Databases</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2.5">
                    {["Git", "Docker", "PostgreSQL", "MongoDB", "Redis", "VS Code", "Vercel"].map((tool) => (
                      <Badge key={tool} className="bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/30 hover:bg-sky-500 hover:text-white transition-all text-xs py-1.5 px-3 rounded-xl font-semibold">
                        {tool}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* --- PROJECTS SECTION --- */}
        <section id="projects" className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-sky-500 uppercase bg-sky-500/10 border border-sky-500/20 px-3.5 py-1.5 rounded-full mb-3 backdrop-blur-md">
                <Layers className="h-4 w-4" /> Portfolio
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">Featured Projects</h2>
            </div>
            <a href="https://github.com/katnoriaaditya08" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm" className="w-fit border-slate-300 dark:border-white/20 text-sky-600 dark:text-sky-300 bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl px-4 py-2 font-bold shadow-sm transition-all active:scale-95">
                View All on GitHub <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <Card key={idx} className="flex flex-col justify-between border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 backdrop-blur-2xl shadow-lg rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold flex items-center justify-between text-slate-900 dark:text-white">
                    <span>{project.title}</span>
                    {project.featured && (
                      <Badge className="bg-gradient-to-r from-sky-500 to-blue-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-lg border-none shadow-md">
                        Featured
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription className="pt-2 text-sm leading-relaxed text-slate-600 dark:text-sky-200/80 font-light">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-300 font-semibold rounded-lg">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="flex gap-3 border-t border-sky-500/10 pt-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="w-full">
                    <Button variant="ghost" size="sm" className="w-full text-xs gap-1.5 border border-slate-200 dark:border-white/15 text-slate-800 dark:text-sky-200 rounded-xl font-bold transition-all bg-slate-100 dark:bg-white/5 active:scale-95">
                      <GithubIcon className="h-4 w-4" /> Code
                    </Button>
                  </a>
                  <Link href={project.link} className="w-full">
                    <Button size="sm" className="w-full text-xs gap-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-bold active:scale-95">
                      <ExternalLink className="h-4 w-4" /> Launch App
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* --- EXPERIENCE & HOBBIES SECTION --- */}
        <section id="experience" className="space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-sky-500 uppercase bg-sky-500/10 border border-sky-500/20 px-3.5 py-1.5 rounded-full mx-auto backdrop-blur-md">
              <Briefcase className="h-4 w-4" /> Career & Personal Life
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">Experience & Hobbies</h2>
          </div>

          <div className="relative border-l-2 border-sky-500/30 ml-4 md:ml-32 space-y-12">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative pl-8 sm:pl-10">
                <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-sky-500 bg-white dark:bg-black shadow-md" />
                
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {exp.role} <span className="text-sky-500 font-normal">@ {exp.company}</span>
                  </h3>
                  <span className="text-xs font-mono font-semibold text-sky-600 dark:text-sky-300 bg-sky-500/10 border border-sky-500/20 px-3 py-1 rounded-lg w-fit">{exp.period}</span>
                </div>
                <p className="text-base sm:text-lg text-slate-700 dark:text-sky-200/90 leading-relaxed max-w-4xl font-light">
                  {exp.description}
                </p>
              </div>
            ))}

            {/* --- HOBBIES TIMELINE CARD WITH SHADCN UI AVATARS --- */}
            <div className="relative pl-8 sm:pl-10 pt-4">
              <div className="absolute -left-[9px] top-7 h-4 w-4 rounded-full border-2 border-emerald-500 bg-white dark:bg-black shadow-md" />
              
              <Card className="border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 backdrop-blur-2xl shadow-xl rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-10 w-10 border border-sky-500/30">
                    <AvatarImage src="/aditya1 (1).png" />
                    <AvatarFallback className="bg-sky-500 text-white font-bold text-xs">AD</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Beyond the Code</h3>
                    <p className="text-xs text-sky-500 font-semibold">My Personal Hobbies & Creative Pursuits</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                  {hobbies.map((hobby, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10"
                    >
                      <Avatar className="h-10 w-10 bg-white dark:bg-white/10 border border-slate-200 dark:border-white/15 flex items-center justify-center shrink-0">
                        {hobby.icon}
                      </Avatar>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{hobby.name}</p>
                        <p className="text-xs text-slate-600 dark:text-sky-200/70 font-light pt-0.5">{hobby.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* --- FAQ ACCORDION --- */}
        <section className="space-y-8 max-w-4xl mx-auto">
          <div className="text-center space-y-3">
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion
            {...({ defaultValue: ["item-1"] } as React.ComponentProps<typeof Accordion> & Record<string, unknown>)}
            className="w-full space-y-4"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index + 1}`}
                className="border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 backdrop-blur-2xl rounded-2xl px-6 shadow-md transition-all"
              >
                <AccordionTrigger className="text-slate-900 dark:text-white hover:text-sky-500 font-bold text-lg text-left py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-700 dark:text-sky-200/90 text-base leading-relaxed font-light pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* --- ARCADE TEASER SECTION --- */}
        <section className="space-y-8 max-w-4xl mx-auto pt-8">
          <Card className="border-slate-200 dark:border-white/15 bg-gradient-to-r from-sky-500/10 via-blue-600/10 to-cyan-500/10 backdrop-blur-3xl rounded-3xl shadow-2xl p-8 text-center space-y-6">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-sky-500/20 text-sky-500 dark:text-sky-400 border border-sky-500/30 flex items-center justify-center">
              <Gamepad2 className="h-8 w-8" />
            </div>
            <div className="space-y-2 max-w-xl mx-auto">
              <h2 className="text-3xl font-black text-slate-900 dark:text-white">Developer's Game Arcade</h2>
              <p className="text-slate-600 dark:text-sky-200/80 text-base font-light">
                Need a break from looking at code? Jump into the full-screen game room and play 4-Player Ludo or Tic-Tac-Toe!
              </p>
            </div>
            <div>
              <Link href="/arcade">
                <Button size="lg" className="rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold h-13 px-8 shadow-xl shadow-sky-500/25 gap-2 active:scale-95 transition-all text-base">
                  Launch Game Room <ArrowUpRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </Card>
        </section>

        {/* --- CONTACT SECTION --- */}
        <section id="contact" className="space-y-8 pt-8">
          <Card className="border-slate-200 dark:border-white/20 shadow-2xl shadow-sky-500/10 overflow-hidden bg-white/80 dark:bg-white/5 backdrop-blur-3xl rounded-3xl">
            <CardHeader className="text-center space-y-3 py-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500 mb-2 border border-sky-500/20 shadow-inner">
                <HeartHandshake className="h-8 w-8" />
              </div>
              <CardTitle className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white">Let's Work Together</CardTitle>
            </CardHeader>

            <CardContent className="max-w-2xl mx-auto pb-8">
              <form onSubmit={handleDirectEmail} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-sky-500 uppercase tracking-widest">Subject</label>
                  <Input
                    placeholder="Project Inquiry / Job Opportunity"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    required
                    className="border-slate-300 dark:border-white/20 bg-white/90 dark:bg-black/40 focus-visible:ring-sky-500 rounded-2xl h-12 text-base text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-sky-200/40 backdrop-blur-md"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-sky-500 uppercase tracking-widest">Message</label>
                  <Textarea
                    placeholder="Tell me about your project or idea..."
                    rows={5}
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    required
                    className="border-slate-300 dark:border-white/20 bg-white/90 dark:bg-black/40 focus-visible:ring-sky-500 rounded-2xl resize-none text-base text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-sky-200/40 backdrop-blur-md"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold text-lg h-14 shadow-xl shadow-sky-500/25 gap-2 border-none active:scale-95 transition-transform">
                  <Send className="h-5 w-5" /> Send via Email / Gmail
                </Button>
              </form>
            </CardContent>

            <CardFooter className="justify-center border-t border-sky-500/20 py-6 bg-sky-500/5 text-sm text-slate-600 dark:text-sky-300/80">
              Or email directly at: <a href="mailto:katnoriaaditya08@gmail.com" className="ml-1 underline font-semibold text-sky-500 hover:text-sky-400">katnoriaaditya08@gmail.com</a>
            </CardFooter>
          </Card>
        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="w-full border-t border-slate-200 dark:border-white/15 bg-white/80 dark:bg-white/5 backdrop-blur-3xl mt-32">
        <div className="w-full max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            <div className="space-y-4">
              <a href="#" className="flex items-center gap-2.5 font-bold tracking-tight text-xl">
                <div className="p-1.5 rounded-xl bg-sky-500/10 text-sky-500">
                  <Code2 className="h-6 w-6" />
                </div>
                <span className="bg-gradient-to-r from-sky-500 to-blue-600 dark:from-sky-400 dark:to-blue-500 bg-clip-text text-transparent font-extrabold">
                  Aditya.dev
                </span>
              </a>
              <p className="text-sm text-slate-700 dark:text-sky-200/80 leading-relaxed font-light">
                Crafting modern, high-throughput web applications with precision, clean code, and AI technology integrations.
              </p>
              <div className="flex gap-3 pt-2">
                <a href="https://github.com/katnoriaaditya08" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Button variant="outline" size="icon" className="rounded-xl border-slate-300 dark:border-white/20 text-slate-800 dark:text-sky-200 backdrop-blur-md transition-all active:scale-95">
                    <GithubIcon className="h-4 w-4" />
                  </Button>
                </a>
                <a href="https://www.linkedin.com/in/aditya-aditya-666403258/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Button variant="outline" size="icon" className="rounded-xl border-slate-300 dark:border-white/20 text-slate-800 dark:text-sky-200 backdrop-blur-md transition-all active:scale-95">
                    <LinkedinIcon className="h-4 w-4" />
                  </Button>
                </a>
                <a href="mailto:katnoriaaditya08@gmail.com" aria-label="Email">
                  <Button variant="outline" size="icon" className="rounded-xl border-slate-300 dark:border-white/20 text-slate-800 dark:text-sky-200 backdrop-blur-md transition-all active:scale-95">
                    <Mail className="h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold tracking-widest text-sky-500 uppercase">Navigation</h3>
              <ul className="space-y-2.5 text-sm font-semibold text-slate-700 dark:text-sky-200/90">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-sky-500 dark:hover:text-white transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold tracking-widest text-sky-500 uppercase">Core Stack</h3>
              <div className="flex flex-wrap gap-2">
                {["Java", "TypeScript", "Next.js", "React", "Python", "Tailwind", "Docker", "PostgreSQL"].map((tech) => (
                  <Badge key={tech} variant="outline" className="border-sky-500/20 bg-sky-500/10 text-sky-600 dark:text-sky-300 text-xs py-1 px-2.5 rounded-lg font-semibold">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold tracking-widest text-sky-500 uppercase">Get In Touch</h3>
              <p className="text-sm text-slate-700 dark:text-sky-200/80 font-light">
                Open for full-time software engineering roles and freelance software projects.
              </p>
              <div className="pt-2">
                <a href="mailto:katnoriaaditya08@gmail.com">
                  <Button className="w-full rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-600 dark:text-sky-300 hover:bg-sky-500 hover:text-white transition-all font-bold gap-2 active:scale-95">
                    <MessageSquare className="h-4 w-4" /> Send Email
                  </Button>
                </a>
              </div>
            </div>

          </div>

          <Separator className="bg-sky-500/20 my-8" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-sky-300/70">
            <p>© {new Date().getFullYear()} Aditya. All rights reserved.</p>
            <p>Designed with Next.js, Tailwind CSS & Apple iOS Glassmorphism.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}