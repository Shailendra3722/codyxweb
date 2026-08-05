"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  X,
  Send,
  Cpu,
  Mic,
  Paperclip,
  Languages,
  History,
  FileText,
  Trash2,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type Message = {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  attachmentName?: string;
};

type Language = "EN" | "ES" | "DE" | "FR";

export function AiAssistantButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [language, setLanguage] = useState<Language>("EN");
  const [isRecording, setIsRecording] = useState(false);
  const [attachedFile, setAttachedFile] = useState<string | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "bot",
      text: "Hello! I am CodyxWeb AI. How can I assist you with your web applications, ERP systems, UI/UX design, or software engineering goals today?",
      timestamp: "Just now",
    },
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const quickPrompts: Record<Language, string[]> = {
    EN: [
      "What is your cloud migration process?",
      "How do you enforce SOC2 compliance?",
      "Estimate Next.js 15 migration timeline",
      "Schedule a technical audit",
    ],
    ES: [
      "¿Cuál es su proceso de migración a la nube?",
      "¿Cómo garantizan el cumplimiento de SOC2?",
      "Estimar tiempo de migración a Next.js 15",
    ],
    DE: [
      "Wie läuft die Cloud-Migration ab?",
      "Wie wird SOC2-Compliance sichergestellt?",
    ],
    FR: [
      "Quel est votre processus de migration Cloud?",
      "Comment garantissez-vous la conformité SOC2?",
    ],
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() && !attachedFile) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: query || (attachedFile ? `Attached file: ${attachedFile}` : ""),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      attachmentName: attachedFile || undefined,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setAttachedFile(null);
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "Our principal architects can analyze your infrastructure and prepare a custom engineering proposal within 4 hours.";

      const lower = (query || "").toLowerCase();
      if (lower.includes("cloud") || lower.includes("nube") || lower.includes("migration")) {
        replyText = "We execute zero-downtime cloud migrations on AWS & GCP using Terraform IaC, Kubernetes, and automated rollback triggers.";
      } else if (lower.includes("soc2") || lower.includes("security") || lower.includes("compliance")) {
        replyText = "We enforce SOC2 Type II compliance readiness with end-to-end encryption, IAM RBAC controls, and automated continuous scanning.";
      } else if (lower.includes("next") || lower.includes("timeline") || lower.includes("estimate")) {
        replyText = "Typical enterprise Next.js 15 migrations range from 2 to 6 weeks depending on microservices integration and state complexity.";
      } else if (lower.includes("audit") || lower.includes("schedule") || lower.includes("contact")) {
        replyText = "Great! You can schedule an engineering audit directly at teamwebweb@gmail.com or use our meeting scheduler on the Contact page.";
      }

      if (language === "ES") replyText = `[ES] ${replyText}`;
      if (language === "DE") replyText = `[DE] ${replyText}`;
      if (language === "FR") replyText = `[FR] ${replyText}`;

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 750);
  };

  const handleSimulatedFileUpload = () => {
    setAttachedFile("architecture-spec-v1.pdf");
  };

  const toggleVoiceRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setInput("How do you handle zero-downtime AWS ECS deployments?");
        setIsRecording(false);
      }, 2500);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-zinc-950 text-white shadow-xl hover:bg-zinc-800 transition-all border border-zinc-800 hover:scale-105 active:scale-95 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
          aria-label="Toggle AI Technical Assistant"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>

          <div className="flex items-center gap-1.5 font-semibold text-xs tracking-wide">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            <span>CodyxWeb AI</span>
          </div>
        </button>
      </div>

      {/* Floating Assistant Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-20 right-6 z-50 w-[92vw] sm:w-[400px] bg-white rounded-3xl border border-zinc-200 shadow-2xl overflow-hidden flex flex-col h-[520px]"
          >
            {/* Header */}
            <div className="p-3.5 bg-zinc-950 text-white flex items-center justify-between border-b border-zinc-800">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-xl bg-zinc-800 flex items-center justify-center border border-zinc-700">
                  <Cpu className="h-4 w-4 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-none">CodyxWeb AI</h4>
                  <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1 mt-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Online • Multilingual AI
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {/* Language Switcher */}
                <button
                  onClick={() => {
                    const langs: Language[] = ["EN", "ES", "DE", "FR"];
                    const nextIdx = (langs.indexOf(language) + 1) % langs.length;
                    setLanguage(langs[nextIdx]);
                  }}
                  className="px-2 py-1 rounded-md bg-zinc-800 text-[10px] font-mono text-zinc-300 hover:text-white flex items-center gap-1 border border-zinc-700"
                  title="Switch Language"
                >
                  <Languages className="h-3 w-3 text-emerald-400" />
                  <span>{language}</span>
                </button>

                {/* History Toggle */}
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                  title="Toggle History"
                >
                  <History className="h-4 w-4" />
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                  aria-label="Close assistant"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* History Overlay Drawer */}
            {showHistory ? (
              <div className="flex-1 p-4 bg-zinc-900 text-white overflow-y-auto space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                  <span className="text-xs font-bold text-zinc-300">Conversation History</span>
                  <button
                    onClick={() => {
                      setMessages([
                        {
                          id: "1",
                          sender: "bot",
                          text: "History cleared. How can CodyxWeb AI assist you today?",
                          timestamp: "Just now",
                        },
                      ]);
                      setShowHistory(false);
                    }}
                    className="text-[10px] text-rose-400 hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="h-3 w-3" /> Clear History
                  </button>
                </div>
                <div className="space-y-2 text-xs">
                  {messages.map((m) => (
                    <div key={m.id} className="p-2 rounded-lg bg-zinc-800/60 border border-zinc-700/60">
                      <span className="text-[10px] text-zinc-400 font-mono block">{m.sender.toUpperCase()} • {m.timestamp}</span>
                      <p className="text-zinc-200 truncate">{m.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Chat Body */
              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-zinc-50/50 text-xs">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"
                      }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${msg.sender === "user"
                        ? "bg-zinc-950 text-white rounded-br-none shadow-2xs"
                        : "bg-white text-zinc-900 border border-zinc-200/90 rounded-bl-none shadow-2xs"
                        }`}
                    >
                      {msg.attachmentName && (
                        <div className="mb-1 p-1.5 rounded-lg bg-zinc-800 text-[10px] text-emerald-400 flex items-center gap-1.5 font-mono">
                          <FileText className="h-3 w-3" /> {msg.attachmentName}
                        </div>
                      )}
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-zinc-400 mt-1 px-1">{msg.timestamp}</span>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-center gap-1.5 p-2 bg-white border border-zinc-200 rounded-2xl w-20 text-zinc-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 animate-bounce" />
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:0.2s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                )}
              </div>
            )}

            {/* Quick Prompts */}
            {!showHistory && (
              <div className="px-3 py-2 bg-white border-t border-zinc-100 flex gap-1.5 overflow-x-auto no-scrollbar">
                {quickPrompts[language].map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(prompt)}
                    className="whitespace-nowrap px-2.5 py-1 rounded-full bg-zinc-100 text-zinc-700 hover:bg-zinc-950 hover:text-white text-[10px] font-medium transition-colors shrink-0"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* File Attachment Banner */}
            {attachedFile && (
              <div className="px-3 py-1.5 bg-emerald-50 border-t border-emerald-200 text-xs text-emerald-950 flex items-center justify-between">
                <span className="flex items-center gap-1 font-mono text-[11px]">
                  <FileText className="h-3.5 w-3.5 text-emerald-600" /> {attachedFile}
                </span>
                <button onClick={() => setAttachedFile(null)} className="text-emerald-700 hover:text-rose-600">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Voice Recording Active Banner */}
            {isRecording && (
              <div className="px-3 py-1.5 bg-rose-50 border-t border-rose-200 text-xs text-rose-950 flex items-center gap-2 animate-pulse">
                <span className="h-2 w-2 rounded-full bg-rose-600" />
                <span className="font-semibold text-[11px]">Listening... Speak your technical query</span>
              </div>
            )}

            {/* Input Controls */}
            <div className="p-3 bg-white border-t border-zinc-200 flex items-center gap-1.5">
              <button
                onClick={handleSimulatedFileUpload}
                className="p-2 rounded-full text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 transition-colors"
                title="Attach Architecture Spec (PDF / Image)"
              >
                <Paperclip className="h-4 w-4" />
              </button>

              <button
                onClick={toggleVoiceRecording}
                className={`p-2 rounded-full transition-colors ${isRecording
                  ? "bg-rose-600 text-white"
                  : "text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100"
                  }`}
                title="Voice Input"
              >
                <Mic className="h-4 w-4" />
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder={isRecording ? "Listening..." : "Ask technical question..."}
                className="flex-1 text-xs px-3.5 py-2 rounded-full border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-zinc-50"
              />

              <Button
                variant="primary"
                size="icon"
                onClick={() => handleSend()}
                className="h-8 w-8 shrink-0 rounded-full"
                aria-label="Send message"
              >
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
