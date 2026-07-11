"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/home/Navigation";
import { Footer } from "@/components/home/Footer";

const loopDiagLogs = [
  "[SUCCESS] API Gateway authenticated request.",
  "[INFO] Spinning up ephemeral Kubernetes worker for task 92A...",
  "[INFO] Redis cache hit (99.8% accuracy).",
  "[SYSTEM] Memory usage at 14.2% // CPU Temperature stable at 45°C.",
  "[NETWORK] Pinging peer node 10.0.0.12... [ACK Received]",
  "[AGENT] CrewAI 'Researcher' agent retrieved 21 new data points.",
  "[LOG] Commit hashed: a7f82b1 // Deployment verified.",
  "[SUCCESS] Stack integrity check complete.",
  "[DEBUG] Garbage collection executed in 0.2ms.",
];

export default function StackPage() {
  const [diagLogs, setDiagLogs] = useState<string[]>([
    "[SUCCESS] Core kernel modules loaded.",
    "[INFO] Initializing Go runtime environment...",
    "[INFO] Syncing PostgreSQL shards in US-EAST-1...",
    "[WARN] CrewAI Agent 'Lead_Dev' initiated recursive logic loop. Corrected.",
    "[INFO] Memory safety checks complete (Valgrind exit code: 0).",
    "[INFO] Neural weights loaded for LLM local inference.",
    "[READY] All systems operational.",
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextLog = loopDiagLogs[Math.floor(Math.random() * loopDiagLogs.length)];
      setDiagLogs((prev) => {
        const next = [...prev, nextLog];
        if (next.length > 9) {
          return next.slice(next.length - 9);
        }
        return next;
      });
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative bg-void-black text-on-surface min-h-screen font-body-md selection:bg-logic-teal selection:text-void-black scroll-smooth">
      {/* Self-contained marquee style */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          white-space: nowrap;
          animation: marquee 30s linear infinite;
        }
        .animate-pulse-subtle {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .4; }
        }
      `}} />

      {/* Scanline background */}
      <div className="scanline"></div>

      <Navigation />

      <main className="relative z-10 pt-32 pb-20">
        <section className="max-w-container-max mx-auto px-margin-edge">
          {/* HEADER */}
          <div className="mb-16 border-l-4 border-logic-teal pl-6">
            <div className="flex items-center gap-4 mb-2">
              <span className="font-label-caps text-label-caps text-logic-teal text-[10px]">
                SYSTEM_RESOURCES
              </span>
              <div className="h-px flex-grow bg-circuit-grey"></div>
            </div>
            <h1 className="font-headline-xl text-headline-xl uppercase text-data-white">
              Technical Arsenal
            </h1>
            <p className="font-code-snippet text-code-snippet text-terminal-dim max-w-2xl mt-4 text-sm">
              Execution performance at the silicon level. Full-stack orchestration from bare-metal systems to distributed AI agent swarms. Current operational status: <span className="text-logic-teal">OPTIMIZED</span>.
            </p>
          </div>

          {/* MARQUEE BAR */}
          <div className="w-full bg-circuit-grey py-2 mb-12 overflow-hidden border-y border-logic-teal/30">
            <div className="animate-marquee flex gap-12 font-code-snippet text-label-caps text-logic-teal/70 text-[10px]">
              <span>DEP_CHECK: PASSED // GOLANG_ENV: STABLE // AWS_REGION: US-EAST-1 // CREWAI_AGENTS: ACTIVE</span>
              <span>POSTGRESQL_TPS: 15K // C_OPTIMIZER: ENABLED // SYSTEM_LATENCY: 4ms // KUBERNETES_NODES: 12</span>
              <span>DEP_CHECK: PASSED // GOLANG_ENV: STABLE // AWS_REGION: US-EAST-1 // CREWAI_AGENTS: ACTIVE</span>
              <span>POSTGRESQL_TPS: 15K // C_OPTIMIZER: ENABLED // SYSTEM_LATENCY: 4ms // KUBERNETES_NODES: 12</span>
            </div>
          </div>

          {/* BENTO GRID STACK */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            
            {/* LANGUAGES SECTION */}
            <div className="md:col-span-8 border border-circuit-grey bg-surface-container-lowest/50 p-6 flex flex-col gap-6 group hover:border-logic-teal transition-colors duration-500">
              <div className="flex justify-between items-center border-b border-circuit-grey pb-4">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-logic-teal">code</span>
                  <h3 className="font-headline-md text-headline-md text-data-white">LANGUAGES</h3>
                </div>
                <span className="font-label-caps text-label-caps text-terminal-dim text-[10px]">
                  PRIMARY_INTERFACE
                </span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  {/* Go */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-code-snippet text-on-surface text-sm">Go (Golang)</span>
                      <span className="font-code-snippet text-logic-teal text-[10px]">98% COMPILING</span>
                    </div>
                    <div className="h-2 bg-circuit-grey relative">
                      <div className="absolute inset-0 bg-logic-teal w-[98%] shadow-[0_0_8px_rgba(45,212,191,0.5)]"></div>
                    </div>
                    <p className="text-[11px] font-code-snippet text-terminal-dim mt-2">Concurrency, Cloud Services, High-Performance Backends</p>
                  </div>
                  
                  {/* Python */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-code-snippet text-on-surface text-sm">Python</span>
                      <span className="font-code-snippet text-logic-teal text-[10px]">92% RUNTIME</span>
                    </div>
                    <div className="h-2 bg-circuit-grey relative">
                      <div className="absolute inset-0 bg-logic-teal w-[92%]"></div>
                    </div>
                    <p className="text-[11px] font-code-snippet text-terminal-dim mt-2">AI Orchestration, Scripting, Data Engineering</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* JavaScript/TS */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-code-snippet text-on-surface text-sm">TypeScript / JS</span>
                      <span className="font-code-snippet text-logic-teal text-[10px]">90% STRICT_TYPE</span>
                    </div>
                    <div className="h-2 bg-circuit-grey relative">
                      <div className="absolute inset-0 bg-logic-teal w-[90%]"></div>
                    </div>
                    <p className="text-[11px] font-code-snippet text-terminal-dim mt-2">Complex UI, Full-Stack Node.js, Next.js</p>
                  </div>

                  {/* SQL */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-code-snippet text-on-surface text-sm">SQL & relational modeling</span>
                      <span className="font-code-snippet text-logic-teal text-[10px]">95% EFFICIENCY</span>
                    </div>
                    <div className="h-2 bg-circuit-grey relative">
                      <div className="absolute inset-0 bg-logic-teal w-[95%]"></div>
                    </div>
                    <p className="text-[11px] font-code-snippet text-terminal-dim mt-2">Database Indexing, Query Optimization, Sharding</p>
                  </div>
                </div>
              </div>
            </div>

            {/* AI/ML SECTION */}
            <div className="md:col-span-4 border border-circuit-grey bg-surface-container-lowest/50 p-6 flex flex-col group hover:border-logic-teal transition-colors duration-500">
              <div className="flex justify-between items-center border-b border-circuit-grey pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-logic-teal">psychology</span>
                  <h3 className="font-headline-md text-headline-md text-data-white">AI / ML</h3>
                </div>
              </div>
              <ul className="space-y-4 font-code-snippet text-code-snippet text-on-surface-variant text-xs">
                <li className="flex items-start gap-3">
                  <span className="text-logic-teal font-bold">&gt;&gt;</span>
                  <div>
                    <span className="text-on-surface block font-bold text-sm">CrewAI & LangChain</span>
                    <span className="text-xs">Multi-agent system orchestration</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-logic-teal font-bold">&gt;&gt;</span>
                  <div>
                    <span className="text-on-surface block font-bold text-sm">OpenAI & Gemini APIs</span>
                    <span className="text-xs">Model fine-tuning, RAG, tool use</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-logic-teal font-bold">&gt;&gt;</span>
                  <div>
                    <span className="text-on-surface block font-bold text-sm">Vector DBs (pgvector)</span>
                    <span className="text-xs">Semantic search & high-speed cache</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-logic-teal font-bold">&gt;&gt;</span>
                  <div>
                    <span className="text-on-surface block font-bold text-sm">Local LLM Inference</span>
                    <span className="text-xs">Orchestration & structured outputs</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* CLOUD/DEVOPS SECTION */}
            <div className="md:col-span-6 border border-circuit-grey bg-surface-container-lowest/50 p-6 group hover:border-logic-teal transition-colors duration-500">
              <div className="flex justify-between items-center border-b border-circuit-grey pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-logic-teal">cloud_sync</span>
                  <h3 className="font-headline-md text-headline-md text-data-white">CLOUD & DEVOPS</h3>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 border border-circuit-grey bg-void-black text-xs font-code-snippet text-on-surface hover:border-logic-teal transition-colors">AWS (EC2, S3)</span>
                <span className="px-3 py-1 border border-circuit-grey bg-void-black text-xs font-code-snippet text-on-surface hover:border-logic-teal transition-colors">Docker & Containerization</span>
                <span className="px-3 py-1 border border-circuit-grey bg-void-black text-xs font-code-snippet text-on-surface hover:border-logic-teal transition-colors">CI/CD (GitHub Actions)</span>
                <span className="px-3 py-1 border border-circuit-grey bg-void-black text-xs font-code-snippet text-on-surface hover:border-logic-teal transition-colors">Nginx Proxy & Gateways</span>
                <span className="px-3 py-1 border border-circuit-grey bg-void-black text-xs font-code-snippet text-on-surface hover:border-logic-teal transition-colors">Cybersecurity Hardening</span>
              </div>
            </div>

            {/* BACKEND & SYSTEMS SECTION */}
            <div className="md:col-span-6 border border-circuit-grey bg-surface-container-lowest/50 p-6 group hover:border-logic-teal transition-colors duration-500">
              <div className="flex justify-between items-center border-b border-circuit-grey pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-logic-teal">database</span>
                  <h3 className="font-headline-md text-headline-md text-data-white">BACKEND & DATA</h3>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-circuit-grey/30 p-4 border-l-2 border-logic-teal">
                  <span className="font-label-caps text-[10px] text-terminal-dim block">RELATIONAL</span>
                  <p className="font-code-snippet text-on-surface font-bold text-sm">PostgreSQL</p>
                </div>
                <div className="bg-circuit-grey/30 p-4 border-l-2 border-logic-teal">
                  <span className="font-label-caps text-[10px] text-terminal-dim block">CACHE</span>
                  <p className="font-code-snippet text-on-surface font-bold text-sm">Redis</p>
                </div>
                <div className="bg-circuit-grey/30 p-4 border-l-2 border-logic-teal">
                  <span className="font-label-caps text-[10px] text-terminal-dim block">SERVER_RUNTIME</span>
                  <p className="font-code-snippet text-on-surface font-bold text-sm">Node.js / Bun</p>
                </div>
                <div className="bg-circuit-grey/30 p-4 border-l-2 border-logic-teal">
                  <span className="font-label-caps text-[10px] text-terminal-dim block">DOCUMENT_DB</span>
                  <p className="font-code-snippet text-on-surface font-bold text-sm">MongoDB</p>
                </div>
              </div>
            </div>

            {/* DIAGNOSTICS LOGS */}
            <div className="md:col-span-12 border border-circuit-grey bg-void-black overflow-hidden flex flex-col h-64">
              <div className="bg-circuit-grey px-4 py-2 flex items-center justify-between border-b border-circuit-grey">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-error/50"></div>
                  <div className="w-3 h-3 rounded-full bg-warning-amber/50"></div>
                  <div className="w-3 h-3 rounded-full bg-logic-teal/50"></div>
                </div>
                <span className="font-label-caps text-label-caps text-terminal-dim text-[10px]">
                  SYS_DIAGNOSTICS_LOGS
                </span>
              </div>
              
              <div className="p-4 font-code-snippet text-xs text-terminal-dim overflow-y-auto space-y-1">
                {diagLogs.map((log, idx) => {
                  let colorClass = "text-terminal-dim";
                  if (log.includes("SUCCESS") || log.includes("READY")) {
                    colorClass = "text-logic-teal";
                  } else if (log.includes("WARN")) {
                    colorClass = "text-warning-amber";
                  }
                  return (
                    <div key={idx} className={colorClass}>
                      {log}
                    </div>
                  );
                })}
                <div className="inline-block w-2 h-4 bg-logic-teal animate-pulse-subtle align-middle"></div>
              </div>
            </div>
          </div>

          {/* PHILOSOPHY SECTION */}
          <div className="mt-24 mb-16 max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2 uppercase text-data-white">
                Systems Thinker Philosophy
              </h2>
              <div className="h-1 w-20 bg-logic-teal mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-sm">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex-shrink-0 bg-logic-teal/10 border border-logic-teal flex items-center justify-center">
                    <span className="material-symbols-outlined text-logic-teal">memory</span>
                  </div>
                  <h4 className="font-headline-md text-headline-md text-data-white text-base">Efficiency First</h4>
                </div>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  I don&apos;t just build features; I architect throughput. Every line of code is an instruction to silicon. If it can be done with 100ms less latency, it should be.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex-shrink-0 bg-logic-teal/10 border border-logic-teal flex items-center justify-center">
                    <span className="material-symbols-outlined text-logic-teal">settings_input_component</span>
                  </div>
                  <h4 className="font-headline-md text-headline-md text-data-white text-base">Component Modularity</h4>
                </div>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  The best systems are composed of small, robust, and swappable agents. I build decoupled architectures that survive failure and scale independently.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex-shrink-0 bg-logic-teal/10 border border-logic-teal flex items-center justify-center">
                    <span className="material-symbols-outlined text-logic-teal">verified_user</span>
                  </div>
                  <h4 className="font-headline-md text-headline-md text-data-white text-base">Operational Stability</h4>
                </div>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  Design for the &quot;3 AM PagerDuty call.&quot; Production-grade means comprehensive logging, observable metrics, and failure recovery as a first-class citizen.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex-shrink-0 bg-logic-teal/10 border border-logic-teal flex items-center justify-center">
                    <span className="material-symbols-outlined text-logic-teal">auto_awesome</span>
                  </div>
                  <h4 className="font-headline-md text-headline-md text-data-white text-base">Augmented Intelligence</h4>
                </div>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  AI is not a replacement for engineering; it&apos;s a new layer of the stack. I treat LLMs like stochastic compilers that need rigorous orchestration.
                </p>
              </div>
            </div>
          </div>

          {/* CTA SECTION */}
          <div className="bg-circuit-grey p-8 border border-logic-teal/30 flex flex-col md:flex-row justify-between items-center gap-6 mt-16">
            <div>
              <h3 className="font-headline-md text-headline-md mb-2 text-data-white text-lg uppercase">
                Build something high-performance?
              </h3>
              <p className="font-code-snippet text-code-snippet text-terminal-dim text-xs">
                Let&apos;s discuss architecture, throughput, and scale.
              </p>
            </div>
            <a 
              href="mailto:muhammadal@proton.me"
              className="bg-logic-teal text-void-black px-8 py-3 font-code-snippet font-bold text-sm hover:bg-primary-fixed transition-all group active:scale-95 flex items-center gap-2"
            >
              INITIATE_HANDSHAKE
              <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
