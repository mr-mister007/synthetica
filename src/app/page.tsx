"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Loader2, BrainCircuit, Activity } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState<string[]>([]);
  const [result, setResult] = useState<any>(null);

  const startDebate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setProgress([]);
    setResult(null);

    const res = await fetch("/api/debate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic }),
    });

    if (!res.body) {
      setLoading(false);
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const parts = buffer.split("\n\n");
      buffer = parts.pop() || ""; // Keep the last partial line in the buffer

      for (const part of parts) {
        if (part.startsWith("data: ")) {
          const dataStr = part.replace("data: ", "").trim();
          if (dataStr === "[DONE]") {
            setLoading(false);
            continue;
          }
          
          try {
            const parsed = JSON.parse(dataStr);
            if (parsed.type === 'progress') {
              setProgress(p => [...p, parsed.message]);
            } else if (parsed.type === 'result') {
              setResult(parsed.data);
            } else if (parsed.type === 'error') {
              setProgress(p => [...p, `Error: ${parsed.message}`]);
            }
          } catch (e) {
            console.error("Failed to parse SSE data:", dataStr);
          }
        }
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans">
      <main className="max-w-4xl mx-auto p-6 pt-24 pb-24">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent flex items-center justify-center gap-4 mb-4">
            <BrainCircuit className="w-12 h-12 text-emerald-400" />
            Synthetica
          </h1>
          <p className="text-xl text-neutral-400">
            The multi-agent debating researcher. Enter a complex topic.
          </p>
        </header>

        <form onSubmit={startDebate} className="relative mb-12">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Should universal basic income be implemented?"
            className="w-full bg-neutral-900 border border-neutral-800 rounded-2xl py-4 px-6 text-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all shadow-xl"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !topic.trim()}
            className="absolute right-2 top-2 bottom-2 bg-emerald-500 hover:bg-emerald-600 text-neutral-950 font-semibold px-6 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Analyze"}
          </button>
        </form>

        {(progress.length > 0 && (!result || loading)) && (
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 mb-8 shadow-lg">
            <h3 className="text-sm font-semibold text-neutral-400 mb-4 flex items-center gap-2 uppercase tracking-wider">
              <Activity className="w-4 h-4 text-emerald-500" />
              Live Process
            </h3>
            <div className="space-y-3 font-mono text-sm text-neutral-300">
              {progress.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex gap-3"
                >
                  <span className="text-emerald-500">&gt;</span>
                  <span>{msg}</span>
                </motion.div>
              ))}
              {loading && (
                <div className="flex gap-3 text-neutral-500 animate-pulse">
                  <span>&gt;</span>
                  <span>Working...</span>
                </div>
              )}
            </div>
          </div>
        )}

        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-neutral-900 border border-neutral-800 rounded-3xl p-10 shadow-2xl prose prose-invert prose-emerald max-w-none"
          >
            <ReactMarkdown>{result.synthesis}</ReactMarkdown>
          </motion.div>
        )}
      </main>
    </div>
  );
}
