"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Wand2,
  CheckCircle2,
  Plus,
  Trash2,
  FileText,
  Clock,
  Cpu,
  Layers,
  Bot,
  Copy,
  Download,
  Languages,
  Check,
  Zap,
  Tag,
  AlignLeft,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function KanbanIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3v18" /><path d="M12 3v18" /><path d="M18 3v18" />
      <rect width="4" height="7" x="4" y="5" rx="1" />
      <rect width="4" height="4" x="10" y="5" rx="1" />
      <rect width="4" height="10" x="10" y="12" rx="1" />
      <rect width="4" height="6" x="16" y="5" rx="1" />
    </svg>
  );
}

interface Task {
  id: number;
  title: string;
  category: string;
  estTime: string;
  status: "todo" | "in-progress" | "done";
}

export default function AiWorkspacePage() {
  const [activeTab, setActiveTab] = useState("doc1");
  const [documents, setDocuments] = useState<Record<string, string>>({
    doc1: "Weekly Project Sync:\nOur team met to plan the website update. Alex will finish the main design layouts by Wednesday. Sam will connect the contact form to our email server. Everyone should test the mobile layout before the final launch on Friday.",
    doc2: "Product Roadmap Q3:\nFeatures planned include multi-tenant organization workspaces, custom role-based access controls, and streaming AI assistant endpoints with low latency.",
    doc3: "Meeting Brainstorming:\n1. Ideas for improving site speed.\n2. Adding live chat support.\n3. Creating easy tutorial videos for new visitors.\n4. Organizing weekly feedback surveys.",
  });

  const [inputText, setInputText] = useState(documents["doc1"]);
  const [aiOutput, setAiOutput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tokensUsed, setTokensUsed] = useState(340);
  const [latencyMs, setLatencyMs] = useState(120);

  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Finish main website layouts (Alex)", category: "Design", estTime: "4h", status: "in-progress" },
    { id: 2, title: "Connect contact form to email server (Sam)", category: "Backend", estTime: "2h", status: "todo" },
    { id: 3, title: "Test mobile view responsiveness", category: "Testing", estTime: "1h", status: "todo" },
    { id: 4, title: "Setup dark mode color theme", category: "Frontend", estTime: "3h", status: "done" },
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskCategory, setNewTaskCategory] = useState("General");
  const [newTaskTime, setNewTaskTime] = useState("2h");
  const [taskFilter, setTaskFilter] = useState<"all" | "todo" | "in-progress" | "done">("all");
  const [taskSearchQuery, setTaskSearchQuery] = useState("");

  const handleTabSwitch = (docKey: string) => {
    setActiveTab(docKey);
    setInputText(documents[docKey] || "");
    setAiOutput("");
  };

  const handleDocChange = (txt: string) => {
    setInputText(txt);
    setDocuments((prev) => ({ ...prev, [activeTab]: txt }));
  };

  const handleAiAction = (action: "summarize" | "bullets" | "rewrite" | "translate") => {
    setIsProcessing(true);
    setAiOutput("");
    const start = performance.now();

    setTimeout(() => {
      let output = "";
      if (action === "summarize") {
        output = "📌 Quick Summary:\nThe team is updating the website with tasks assigned to Alex (Design) and Sam (Contact Form). All team members must complete mobile testing before Friday's launch.";
      } else if (action === "bullets") {
        output = "✅ Key Action Steps:\n• Alex: Complete main design layouts by Wednesday.\n• Sam: Link contact form to email server.\n• All Team: Perform mobile responsiveness check.\n• Final Deadline: Friday launch.";
      } else if (action === "rewrite") {
        output = "✨ Polished Professional Version:\nThe project team convened to outline deliverables for the upcoming web deployment. Primary focus areas include design finalization by Wednesday, backend email service integration, and comprehensive mobile QA testing prior to Friday's release.";
      } else {
        output = "🌐 Spanish Translation:\nNotas del proyecto semanal: Nuestro equipo se reunió para planificar la actualización del sitio web. Alex terminará los diseños principales para el miércoles. Sam conectará el formulario de contacto.";
      }

      setAiOutput(output);
      setIsProcessing(false);
      setTokensUsed((prev) => prev + Math.floor(Math.random() * 50 + 20));
      setLatencyMs(Math.floor(performance.now() - start));
    }, 500);
  };

  const handleCopy = () => {
    if (!aiOutput) return;
    navigator.clipboard.writeText(aiOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([`DOCUMENT:\n${inputText}\n\nAI RESULT:\n${aiOutput}`], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "ai-workspace-notes.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title: newTaskTitle, category: newTaskCategory, estTime: newTaskTime, status: "todo" },
    ]);
    setNewTaskTitle("");
  };

  const toggleTaskStatus = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextStatus = t.status === "todo" ? "in-progress" : t.status === "in-progress" ? "done" : "todo";
          return { ...t, status: nextStatus };
        }
        return t;
      })
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
  const charCount = inputText.length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const filteredTasks = tasks.filter((t) => {
    const matchesFilter = taskFilter === "all" ? true : t.status === taskFilter;
    const matchesSearch = t.title.toLowerCase().includes(taskSearchQuery.toLowerCase()) || t.category.toLowerCase().includes(taskSearchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="w-full min-h-screen bg-black text-sky-100 p-4 sm:p-6 selection:bg-sky-500/30">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <Link href="/">
            <Button variant="outline" className="rounded-xl border-white/20 bg-white/10 text-sky-400 hover:bg-white/20 gap-2 font-bold text-xs h-9">
              <ArrowLeft className="h-4 w-4" /> Portfolio
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Badge className="bg-sky-500/20 text-sky-400 border border-sky-500/30 font-bold text-xs px-2.5 py-1">
              AI Ready
            </Badge>
            <Badge className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold text-xs px-2.5 py-1">
              {latencyMs}ms
            </Badge>
          </div>
        </div>

        {/* Header Title */}
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-4xl font-black text-white flex items-center gap-2">
            <Sparkles className="h-7 w-7 text-sky-400 shrink-0" /> AI Workspace & Notes
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm max-w-2xl">
            Real-time document editor with instant AI context processing and task management.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Card className="border-white/10 bg-white/5 p-3 rounded-2xl">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Words</span>
            <p className="text-xl font-black text-sky-400">{wordCount}</p>
          </Card>
          <Card className="border-white/10 bg-white/5 p-3 rounded-2xl">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Characters</span>
            <p className="text-xl font-black text-emerald-400">{charCount}</p>
          </Card>
          <Card className="border-white/10 bg-white/5 p-3 rounded-2xl">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Read Time</span>
            <p className="text-xl font-black text-purple-400">{readingTime} min</p>
          </Card>
          <Card className="border-white/10 bg-white/5 p-3 rounded-2xl">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Tasks Left</span>
            <p className="text-xl font-black text-amber-400">{tasks.filter((t) => t.status !== "done").length}</p>
          </Card>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Editor (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <Card className="border-white/15 bg-white/5 rounded-2xl p-4 sm:p-6 space-y-4 shadow-xl">
              <Tabs value={activeTab} onValueChange={handleTabSwitch} className="w-full">
                <TabsList className="bg-black/60 border border-white/10 rounded-xl p-1 w-full justify-start overflow-x-auto">
                  <TabsTrigger value="doc1" className="rounded-lg text-xs font-bold data-[state=active]:bg-sky-500 data-[state=active]:text-white">Sync Notes</TabsTrigger>
                  <TabsTrigger value="doc2" className="rounded-lg text-xs font-bold data-[state=active]:bg-sky-500 data-[state=active]:text-white">Roadmap</TabsTrigger>
                  <TabsTrigger value="doc3" className="rounded-lg text-xs font-bold data-[state=active]:bg-sky-500 data-[state=active]:text-white">Brainstorm</TabsTrigger>
                </TabsList>
              </Tabs>

              <Textarea
                value={inputText}
                onChange={(e) => handleDocChange(e.target.value)}
                rows={7}
                className="bg-black/60 border-white/15 rounded-xl text-slate-100 p-3 font-mono text-xs sm:text-sm resize-none focus-visible:ring-sky-500"
              />

              <div className="flex flex-wrap gap-2 pt-1">
                <Button onClick={() => handleAiAction("summarize")} disabled={isProcessing} size="sm" className="rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs h-8">
                  <Wend2 className="h-3 w-3 mr-1" /> Summarize
                </Button>
                <Button onClick={() => handleAiAction("bullets")} disabled={isProcessing} size="sm" className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs h-8">
                  <CheckCircle2 className="h-3 w-3 mr-1" /> Extract Tasks
                </Button>
                <Button onClick={() => handleAiAction("rewrite")} disabled={isProcessing} size="sm" className="rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs h-8">
                  <Sparkles className="h-3.5 w-3.5 mr-1" /> Professional Tone
                </Button>
                <Button onClick={() => handleAiAction("translate")} disabled={isProcessing} size="sm" className="rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs h-8">
                  <Languages className="h-3.5 w-3.5 mr-1" /> Translate
                </Button>
              </div>

              {aiOutput && (
                <div className="p-4 rounded-xl bg-sky-950/50 border border-sky-500/40 text-sky-100 text-xs sm:text-sm leading-relaxed space-y-2">
                  <div className="flex items-center justify-between border-b border-sky-500/20 pb-2">
                    <span className="text-xs font-bold text-sky-400 uppercase">AI Output</span>
                    <div className="flex gap-1">
                      <Button onClick={handleCopy} size="sm" variant="ghost" className="h-6 text-[10px] text-sky-300 px-2">
                        {copied ? "Copied!" : "Copy"}
                      </Button>
                      <Button onClick={handleDownload} size="sm" variant="ghost" className="h-6 text-[10px] text-sky-300 px-2">
                        Export
                      </Button>
                    </div>
                  </div>
                  <p>{aiOutput}</p>
                </div>
              )}
            </Card>
          </div>

          {/* Right Column: Scrollable Task List (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Card className="border-white/15 bg-white/5 rounded-2xl p-4 sm:p-6 space-y-3 flex flex-col justify-between shadow-xl h-full">
              <div className="space-y-3">
                <CardHeader className="p-0">
                  <CardTitle className="text-lg font-bold text-sky-400 flex items-center gap-2">
                    <KanbanIcon className="h-4 w-4" /> Workflow Task List
                  </CardTitle>
                </CardHeader>

                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                  <Input
                    placeholder="Search tasks..."
                    value={taskSearchQuery}
                    onChange={(e) => setTaskSearchQuery(e.target.value)}
                    className="bg-black/50 border-white/20 rounded-xl pl-8 h-8 text-xs text-white"
                  />
                </div>

                <div className="flex items-center gap-1 bg-black/50 p-1 rounded-xl border border-white/10 text-xs font-bold">
                  <Button onClick={() => setTaskFilter("all")} size="sm" variant="ghost" className={`h-6 text-[10px] rounded-lg px-2 ${taskFilter === "all" ? "bg-sky-500 text-white" : "text-sky-300"}`}>All</Button>
                  <Button onClick={() => setTaskFilter("todo")} size="sm" variant="ghost" className={`h-6 text-[10px] rounded-lg px-2 ${taskFilter === "todo" ? "bg-sky-500 text-white" : "text-sky-300"}`}>Todo</Button>
                  <Button onClick={() => setTaskFilter("in-progress")} size="sm" variant="ghost" className={`h-6 text-[10px] rounded-lg px-2 ${taskFilter === "in-progress" ? "bg-sky-500 text-white" : "text-sky-300"}`}>Active</Button>
                  <Button onClick={() => setTaskFilter("done")} size="sm" variant="ghost" className={`h-6 text-[10px] rounded-lg px-2 ${taskFilter === "done" ? "bg-sky-500 text-white" : "text-sky-300"}`}>Done</Button>
                </div>

                <form onSubmit={addTask} className="flex gap-2">
                  <Input
                    placeholder="New task..."
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    className="bg-black/60 border-white/20 rounded-xl h-8 text-xs text-white"
                  />
                  <Button type="submit" size="sm" className="rounded-xl bg-sky-500 hover:bg-sky-600 text-white h-8 px-3 shrink-0">
                    <Plus className="h-4 w-4" />
                  </Button>
                </form>

                {/* --- FIXED HEIGHT SCROLLABLE TASK BOX --- */}
                <div className="max-h-[300px] overflow-y-auto custom-scrollbar space-y-2 pr-1">
                  {filteredTasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => toggleTaskStatus(task.id)}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-black/50 border border-white/10 hover:border-sky-500/40 cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <Badge className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${task.status === "done" ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-500/20 text-slate-300"}`}>
                          {task.status}
                        </Badge>
                        <span className={`text-xs font-semibold ${task.status === "done" ? "line-through text-slate-500" : "text-white"}`}>
                          {task.title}
                        </span>
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }} className="text-slate-500 hover:text-red-400 p-1">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                <span>Click task to advance status</span>
                <span>{tasks.filter((t) => t.status === "done").length}/{tasks.length} Done</span>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}

function Wend2(props: React.SVGProps<SVGSVGElement>) {
  return <Wand2 {...props} />;
}