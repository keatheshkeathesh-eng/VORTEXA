import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Bot, User, RefreshCw, AlertTriangle, Info, ShieldAlert, FileText, Heart, ShieldQuestion } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init_1",
      sender: "bot",
      text: "Hello! I am your sanctuary wellness AI. I can clarify clinical terms, blood test levels, active compounds, compound interaction indexes, dietary guidance, or list questions to ask during your upcoming practitioners appointments.\n\n*Please remember: database insights help guide, but true diagnostic evaluation relies on a medical professional.*",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const SUGGESTION_CHIPS = [
    { label: "CBC Normal Ranges", text: "What are the typical normal reference ranges of Complete Blood Count (CBC) elements?" },
    { label: "Statin Interactions", text: "Are there any food restrictions or interactions with high blood pressure statins?" },
    { label: "Vitamin D3 Guidelines", text: "What is an optimal level of Vitamin D3 and what are healthy dietary options to restore it?" },
    { label: "Cardiologist Prep", text: "Create a list of vital questions to ask my doctor during a standard cardiac evaluation." },
  ];

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: ChatMessage = {
      id: "user_" + Date.now().toString(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          chatHistory: messages
        })
      });

      const data = await res.json();
      const botMessage: ChatMessage = {
        id: "bot_" + Date.now().toString(),
        sender: "bot",
        text: data.text || "I was unable to retrieve a response from my medical engines. Please check your network.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (e) {
      console.error(e);
      const errorMessage: ChatMessage = {
        id: "err_" + Date.now().toString(),
        sender: "bot",
        text: "I met an unexpected communication slip. Please review your server configs or wait.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="bg-white border border-border rounded-3xl h-[600px] flex flex-col overflow-hidden shadow-sm" id="ai-chat-module">
      
      {/* Bot Window Header */}
      <div className="p-4 bg-secondary/60 border-b border-border flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center">
            <Bot className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-xs text-foreground uppercase tracking-wider">Wellness AI Explainer</h3>
            <span className="text-[10px] text-primary font-mono flex items-center gap-1 font-semibold uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              Secured Connection
            </span>
          </div>
        </div>
        <button
          onClick={() => {
            setMessages([
              {
                id: "init_1",
                sender: "bot",
                text: "Hello! I am your companion medical AI. I can clarify clinical terms, blood test levels, chemical interactions, nutrient guidelines, and draft perfect schedules for your upcoming appointments.",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              }
            ]);
          }}
          className="px-3 h-8 rounded-full bg-white hover:bg-secondary text-muted hover:text-primary transition-all text-[10px] font-bold uppercase tracking-wide flex items-center gap-1 border border-border cursor-pointer font-sans"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Reset Session</span>
        </button>
      </div>

      {/* Messages Scroll Port */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#FAF7F2]/40">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isBot = msg.sender === "bot";
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex gap-3 max-w-[85%] ${isBot ? "" : "ml-auto flex-row-reverse"}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isBot ? "bg-secondary text-primary border border-border" : "bg-primary text-background"}`}>
                  {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                <div className="flex flex-col gap-1">
                  <div className={`p-4 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap font-sans ${
                    isBot 
                      ? "bg-secondary/70 text-foreground border border-border" 
                      : "bg-primary text-background shadow-sm"
                  }`}>
                    {msg.text}
                  </div>
                  <span className={`text-[9.5px] font-mono text-muted ${isBot ? "pl-1" : "text-right pr-1"}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </motion.div>
            );
          })}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3 items-center"
            >
              <div className="w-8 h-8 rounded-full bg-secondary text-primary border border-border flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="flex gap-1.5 p-3.5 bg-secondary rounded-2xl border border-border">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }}></span>
              </div>
            </motion.div>
          )}

          <div ref={scrollRef} />
        </AnimatePresence>
      </div>

      {/* Suggestion Chips block */}
      <div className="px-5 py-3 border-t border-border bg-secondary/35 flex gap-2 overflow-x-auto no-scrollbar scroll-smooth">
        {SUGGESTION_CHIPS.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(chip.text)}
            className="flex-shrink-0 h-9 px-4 bg-white hover:bg-secondary text-muted hover:text-primary border border-border rounded-full text-[10px] font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <ShieldQuestion className="w-3.5 h-3.5 text-primary" />
            <span>{chip.label}</span>
          </button>
        ))}
      </div>

      {/* Inputs tray */}
      <div className="p-4 bg-white border-t border-border flex gap-2">
        <input
          type="text"
          placeholder="Ask about active compounds, properties, or blood reference lines..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSendMessage(inputText);
          }}
          className="flex-1 h-12 bg-white border border-border focus:border-primary rounded-xl px-4 text-xs outline-none text-foreground focus:ring-1 focus:ring-primary/20 transition-all font-sans"
        />
        <button
          onClick={() => handleSendMessage(inputText)}
          disabled={!inputText.trim() || isTyping}
          className="w-12 h-12 bg-primary rounded-xl text-background flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-sm transition-all"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
