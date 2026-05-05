// src/components/MedicalChatbot.jsx
// Drop-in chatbot component for your MediAI / Doctor-Patient Portal
// Uses Tailwind CSS (consistent with your project style)

import { useState, useRef, useEffect } from "react";
import { askMedicalAI, checkBackendHealth } from "../services/medicalChatService";

const DISCLAIMER =
  "⚠️ This AI provides general medical information only. Always consult a qualified physician for diagnosis and treatment.";

function ConfidenceBadge({ score }) {
  const pct = Math.round(score * 100);
  const color =
    pct >= 60 ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
  : pct >= 35 ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
  :             "bg-red-500/20 text-red-400 border-red-500/30";

  return (
    <span className={`text-xs border rounded-full px-2 py-0.5 ${color}`}>
      {pct}% match
    </span>
  );
}

export default function MedicalChatbot() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm your AI Medical Assistant. Describe your symptoms and I'll provide guidance based on medical knowledge. Remember: always consult a real doctor for official diagnosis.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [online, setOnline]     = useState(null); // null = checking
  const bottomRef               = useRef(null);

  // Check backend health on mount
  useEffect(() => {
    checkBackendHealth().then(setOnline);
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    const question = input.trim();
    if (!question || loading) return;

    // Add user message
    setMessages((prev) => [
      ...prev,
      { role: "user", text: question, timestamp: new Date() },
    ]);
    setInput("");
    setLoading(true);

    try {
      const result = await askMedicalAI(question);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: result.answer,
          confidence: result.confidence,
          matchedQuestion: result.matched_question,
          status: result.status,
          timestamp: new Date(),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `Sorry, I couldn't process your request. ${err.message}`,
          status: "error",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-gray-900">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-lg font-bold">
            ✚
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">MediAI Assistant</h1>
            <p className="text-xs text-gray-400">Powered by 112K+ medical Q&amp;A</p>
          </div>
        </div>

        {/* Backend status */}
        <div className="flex items-center gap-2 text-xs">
          <span
            className={`w-2 h-2 rounded-full ${
              online === null ? "bg-yellow-400 animate-pulse"
            : online         ? "bg-emerald-400"
            :                  "bg-red-400"
            }`}
          />
          <span className="text-gray-400">
            {online === null ? "Connecting…" : online ? "AI Online" : "Backend Offline"}
          </span>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="px-6 py-2 bg-yellow-900/20 border-b border-yellow-700/30 text-yellow-400 text-xs text-center">
        {DISCLAIMER}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-blue-600 text-white rounded-br-sm"
                  : "bg-gray-800 text-gray-100 rounded-bl-sm"
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.text}</p>

              {/* Metadata for AI replies */}
              {msg.role === "assistant" && msg.confidence !== undefined && (
                <div className="mt-2 flex items-center gap-2 flex-wrap">
                  <ConfidenceBadge score={msg.confidence} />
                  {msg.matchedQuestion && (
                    <span className="text-xs text-gray-500 italic truncate max-w-xs">
                      Similar: "{msg.matchedQuestion}"
                    </span>
                  )}
                </div>
              )}

              <p className="text-right text-[10px] text-gray-500 mt-1">
                {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-800 rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex gap-1 items-center">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="px-6 py-4 border-t border-gray-800 bg-gray-900">
        <div className="flex gap-3 items-end">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading || !online}
            placeholder={
              online === false
                ? "Backend offline — start Flask server first"
                : "Describe your symptoms in detail… (Enter to send)"
            }
            rows={3}
            className="flex-1 resize-none bg-gray-800 text-gray-100 placeholder-gray-500 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim() || !online}
            className="px-5 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-xl font-medium text-sm transition-colors"
          >
            {loading ? "…" : "Send"}
          </button>
        </div>
        <p className="text-xs text-gray-600 mt-2 text-center">
          Shift+Enter for new line · Enter to send
        </p>
      </div>
    </div>
  );
}
