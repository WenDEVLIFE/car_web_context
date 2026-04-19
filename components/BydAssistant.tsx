"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { askBydAssistant } from "@/app/actions/ai-actions";
import GlassCard from "./GlassCard";

export default function BydAssistant() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim() || isTyping) return;

    const userMessage = query.trim();
    setQuery("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsTyping(true);

    try {
      const response = await askBydAssistant(userMessage);
      if (response.error) {
        setMessages((prev) => [...prev, { role: "assistant", content: `Error: ${response.error}` }]);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", content: response.answer || "I couldn't find a specific answer for that." }]);
      }
    } catch (err) {
      setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, I encountered an error connecting to the intelligence module." }]);
    } finally {
      setIsTyping(false);
    }
  }

  return (
    <GlassCard className="flex flex-col h-[500px] border-primary/20 bg-primary/5">
      <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
        <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
          <Sparkles className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="font-heading font-bold text-lg">ATTO 2 Assistant</h3>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
            Llama 3.2 3B Intelligence
          </p>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-white/10"
      >
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center p-6 space-y-4">
            <Bot className="h-12 w-12 text-primary/40" />
            <p className="text-sm text-muted-foreground">
              Ask me anything about the BYD ATTO 2. <br />
              I have access to the official technical manuals.
            </p>
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((message, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div 
                className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                  message.role === "user" 
                    ? "bg-primary text-primary-foreground ml-4" 
                    : "bg-white/5 border border-white/5 mr-4"
                }`}
              >
                {message.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-white/5 border border-white/5 rounded-2xl p-3 flex gap-1">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span className="text-xs text-muted-foreground">Thinking...</span>
            </div>
          </motion.div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about ATTO 2 maintenance..."
          className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:border-primary/50 transition-colors"
        />
        <button
          type="submit"
          disabled={!query.trim() || isTyping}
          className="absolute right-2 top-1.5 h-9 w-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground disabled:opacity-50 transition-all hover:bg-primary/90"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </GlassCard>
  );
}
