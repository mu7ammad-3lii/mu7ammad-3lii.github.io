"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/home/Navigation";
import { Footer } from "@/components/home/Footer";

const loopLogs = [
  "[LOG] Request handled in 8ms on erp.orders.v1 [gRPC]",
  "[SYSTEM] Auto-scaling event triggered in region: eu-west-1",
  "[GIT] Push detected on branch: feature/react-agent-traces",
  "[AI] Model weight update complete for reconciliation-crew-v3",
  "[SYS] Memory usage at 18.4% // CPU Temp 42°C // Systems healthy",
  "[SUCCESS] Double-entry ledger audit check: balanced (zero discrepancy)",
];

export default function ProjectsPage() {
  // Live logs in bottom terminal
  const [shellLogs, setShellLogs] = useState<string[]>([
    "[SYSTEM] Initializing global monitoring...",
    "[AUTH] Token validated. Welcome, M.ALI",
    "[INFO] Fetching latest commit data from primary repositories...",
    "> git clone https://github.com/mu7ammad-3li/meridien-engine.git",
    "Cloning into 'meridien-engine'...",
    "remote: Enumerating objects: 3849, done.",
    "remote: Counting objects: 100% (3849/3849), done.",
    "Receiving objects: 100% (3849/3849), 4.12 MiB | 9.45 MiB/s, done.",
    "> analyze --depth 2 ./meridien-engine",
    "Analysis complete. Service boundaries verified: erp, synapse, knowledge, brain [100% OK]",
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextLog = loopLogs[Math.floor(Math.random() * loopLogs.length)];
      setShellLogs((prev) => {
        const next = [...prev, nextLog];
        if (next.length > 12) {
          return next.slice(next.length - 12);
        }
        return next;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative bg-void-black text-on-surface min-h-screen font-body-md selection:bg-logic-teal selection:text-void-black scroll-smooth">
      {/* Scanline background overlay */}
      <div className="scanline"></div>

      <Navigation />

      <main className="pt-32 pb-24 px-margin-edge max-w-container-max mx-auto relative z-10">
        {/* Page Header */}
        <section className="mb-16 border-l border-logic-teal pl-6">
          <h1 className="font-headline-xl text-4xl sm:text-headline-xl mb-4 uppercase text-data-white break-words sm:break-normal">
            Flagship_Systems
          </h1>
          <p className="font-code-snippet text-on-surface-variant max-w-2xl text-sm">
            A repository of high-performance architectures, automated reconciliation platforms, and AI-driven triage systems. Built for scale, optimized for precision.
          </p>
        </section>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Project 01: Meridien Engine */}
          <div className="md:col-span-8 flex flex-col group">
            <div className="border border-circuit-grey bg-void-black p-0 overflow-hidden glow-hover transition-all duration-300">
              {/* Card Header */}
              <div className="flex justify-between items-center px-6 py-3 border-b border-circuit-grey bg-surface-container-lowest">
                <span className="font-label-caps text-label-caps text-logic-teal text-[10px]">
                  PROJECT_01 // ENTERPRISE_CORE
                </span>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-circuit-grey"></div>
                  <div className="w-2 h-2 rounded-full bg-circuit-grey"></div>
                  <div className="w-2 h-2 rounded-full bg-logic-teal animate-pulse"></div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 border-r border-circuit-grey">
                  <h3 className="font-headline-lg text-headline-lg text-data-white mb-4">
                    Meridien Engine
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 text-sm">
                    A next-generation modular enterprise monolith in Go. Combines a gRPC-powered ERP/CRM core with pgvector semantic search and a secure ReAct agent loop for customer analytics.
                  </p>
                  
                  <div className="space-y-3 mb-8 text-xs font-code-snippet text-on-surface">
                    <div className="flex items-start gap-3">
                      <span className="text-logic-teal font-bold">&gt;&gt;</span>
                      <span>Database-level multi-tenant isolation via PostgreSQL Row-Level Security.</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-logic-teal font-bold">&gt;&gt;</span>
                      <span>Decoupled gRPC internal services (ERP, Synapse, RAG, Mera Brain).</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-logic-teal font-bold">&gt;&gt;</span>
                      <span>Comprehensive tracing of prompts, vector chunks, thoughts, and tool actions.</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                      GO
                    </span>
                    <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                      GRPC
                    </span>
                    <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                      POSTGRESQL
                    </span>
                    <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                      PGVECTOR
                    </span>
                  </div>
                </div>

                {/* Simulated live node diagnostics */}
                <div className="bg-surface-container-lowest p-6 flex flex-col justify-center items-center relative min-h-[300px]">
                  <div 
                    className="absolute inset-0 opacity-15 grayscale hover:grayscale-0 transition-all duration-500 bg-cover bg-center" 
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJsJeeOhKt4sq8O-lVKAIOqjk1QbtSC2xEBOydCaUBOE1fCFPttz__aXvU_mHixXMF7xfv_eEqRAGlZt4yr2gjmQAiejP4uEfLFlGhdg8oTOwUbzBTEdEtQQliL0OCeMavQhwzfeh3TGH8aye4VM_peknkL3SOjr-USgTwbMS7wmblSQ1trTWPO-6w1vpRf3vbp79XJM0yJnqcEi0cNkgsbR99i0ew9-hCHXF3eKOUFdtPIoeZGj2X')" }}
                  ></div>
                  <div className="relative z-10 w-full font-code-snippet text-xs text-logic-teal/80 bg-void-black/95 p-4 border border-circuit-grey shadow-2xl terminal-scroll max-h-48 overflow-y-auto">
                    <div className="text-logic-teal font-bold">Initializing Meridien Core Monolith...</div>
                    <div className="mt-1 text-terminal-dim">[OK] erp: listening on internal gRPC</div>
                    <div className="mt-1 text-terminal-dim">[OK] synapse: session storage online</div>
                    <div className="mt-1 text-terminal-dim">[OK] knowledge: pgvector RAG ready</div>
                    <div className="mt-1 text-warning-amber">[WARN] ReAct trace sync mirror slow</div>
                    <div className="mt-1">Mera Brain orchestrator live. Listening on :50051</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Project 02: Reconciliation Platform */}
          <div className="md:col-span-4 flex flex-col group">
            <div className="flex-1 border border-circuit-grey bg-void-black p-8 glow-hover transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="font-label-caps text-label-caps text-logic-teal mb-6 block text-[10px]">
                  PROJECT_02 // AGENTIC_FINTECH
                </span>
                <h3 className="font-headline-md text-headline-md text-data-white mb-4">
                  Reconciliation Platform
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 text-sm">
                  An enterprise multi-agent reconciliation engine. Employs CrewAI agents to fuzzy-match statements against gRPC ledgers, raising discrepancies to a Next.js Human-in-the-loop dashboard.
                </p>
              </div>

              <div>
                <div className="border-t border-circuit-grey pt-6 mb-6">
                  <div className="flex justify-between items-center text-label-caps text-[10px] mb-2">
                    <span className="text-terminal-dim">DETERMINISTIC_FUZZY_MATCHING</span>
                    <span className="text-logic-teal">99.9%</span>
                  </div>
                  <div className="w-full bg-circuit-grey h-1.5">
                    <div className="bg-logic-teal h-1.5 w-[99.9%]"></div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                    CREWAI
                  </span>
                  <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                    GO_GRPC
                  </span>
                  <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                    NEXT.JS
                  </span>
                  <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                    GEMINI
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Project 03: Triage-AI */}
          <div className="md:col-span-6 flex flex-col group">
            <div className="border border-circuit-grey bg-void-black p-8 glow-hover transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 border border-logic-teal flex items-center justify-center">
                  <span className="material-symbols-outlined text-logic-teal text-xl">troubleshoot</span>
                </div>
                <div>
                  <span className="font-label-caps text-label-caps text-logic-teal text-[10px]">
                    PROJECT_03 // ROUTING_ORCHESTRATOR
                  </span>
                  <h3 className="font-headline-md text-headline-md text-data-white">
                    Triage-AI
                  </h3>
                </div>
              </div>
              
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 text-sm">
                FastAPI support routing engine implementing ChromaDB semantic vector clustering. Cleans sensitive details with Microsoft Presidio PII firewall to route tickets securely with sub-second decision latency.
              </p>

              <div className="bg-surface-container-lowest p-4 font-code-snippet text-xs text-on-surface-variant border border-circuit-grey mb-6">
                <div className="text-logic-teal">$ python triage.py --analyze logs/prod_err.log</div>
                <div>Ingesting ticket stream... Semantically clustered: Incident_82</div>
                <div>Presidio: PII Redacted // Escalating route severity [OK]</div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                  FASTAPI
                </span>
                <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                  CHROMADB
                </span>
                <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                  PRESIDIO
                </span>
                <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                  SQLITE
                </span>
              </div>
            </div>
          </div>

          {/* Project 04: Banking-Ledger */}
          <div className="md:col-span-6 flex flex-col group">
            <div className="border border-circuit-grey bg-void-black p-8 glow-hover transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 border border-logic-teal flex items-center justify-center">
                  <span className="material-symbols-outlined text-logic-teal text-xl">account_balance</span>
                </div>
                <div>
                  <span className="font-label-caps text-label-caps text-logic-teal text-[10px]">
                    PROJECT_04 // TRANSACTION_LEDGER
                  </span>
                  <h3 className="font-headline-md text-headline-md text-data-white">
                    Banking-Ledger
                  </h3>
                </div>
              </div>
              
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 text-sm">
                Production-grade double-entry payment ledger in Go. Enforces strict transactional consistency, idempotency key guarantees, and database transaction locking patterns.
              </p>

              <div className="bg-surface-container-lowest p-4 font-code-snippet text-xs text-on-surface-variant border border-circuit-grey mb-6">
                <div className="text-logic-teal">SYS_CHECK: ledger-go</div>
                <div>Double-entry invariant: assets = liabilities + equity [BALANCED]</div>
                <div>Money formats: BIGINT (minor units) // Balance: Computed-on-the-fly</div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                  GO
                </span>
                <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                  POSTGRESQL
                </span>
                <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                  IDEMPOTENCY
                </span>
                <span className="bg-circuit-grey text-logic-teal px-3 py-1 font-label-caps text-[10px] border border-logic-teal/30">
                  DOCKER
                </span>
              </div>
            </div>
          </div>

          {/* GitHub CTA */}
          <div className="md:col-span-12 flex flex-col group">
            <div className="border border-circuit-grey bg-void-black p-8 glow-hover transition-all duration-300 border-dashed flex flex-col items-center justify-center text-center opacity-85">
              <span className="material-symbols-outlined text-4xl mb-4 text-terminal-dim">add_circle</span>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Expanding the Cluster</h3>
              <p className="font-body-md text-on-surface-variant max-w-xs text-sm">
                Multiple systems and AI experiments currently in active pipeline. View more source code on GitHub.
              </p>
              <a 
                className="mt-6 text-logic-teal font-code-snippet hover:underline font-bold text-xs" 
                href="https://github.com/mu7ammad-3li"
                target="_blank"
                rel="noopener noreferrer"
              >
                VIEW_GITHUB_REPOSITORIES &gt;&gt;
              </a>
            </div>
          </div>
        </div>

        {/* Global Terminal feed */}
        <section className="mt-24 border border-circuit-grey bg-void-black p-0 overflow-hidden">
          <div className="bg-circuit-grey px-4 py-2 flex justify-between items-center border-b border-circuit-grey">
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]/50"></span>
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]/50"></span>
              <span className="w-3 h-3 rounded-full bg-[#27C93F]/50"></span>
            </div>
            <span className="font-label-caps text-label-caps text-terminal-dim text-[10px]">
              SHELL_ACCESS // LIVE_LOGS
            </span>
          </div>
          <div className="p-6 font-code-snippet text-xs h-64 overflow-y-auto terminal-scroll text-terminal-dim space-y-1">
            {shellLogs.map((log, index) => {
              let colorClass = "text-terminal-dim";
              if (log.includes("[SUCCESS]") || log.includes("[AUTH]") || log.includes("stability:")) {
                colorClass = "text-logic-teal";
              } else if (log.startsWith(">")) {
                colorClass = "text-data-white";
              } else if (log.includes("Cloning") || log.includes("remote:") || log.includes("Receiving")) {
                colorClass = "text-on-surface-variant";
              }
              return (
                <div key={index} className={colorClass}>
                  {log}
                </div>
              );
            })}
            <div className="animate-pulse text-logic-teal">&gt; _</div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
