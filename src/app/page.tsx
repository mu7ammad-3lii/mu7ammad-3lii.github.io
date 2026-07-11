"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navigation } from "@/components/home/Navigation";
import { Footer } from "@/components/home/Footer";

const logsPool = [
  "» Request handled in 42ms on Cluster-B [SUCCESS]",
  "» Spinning up ephemeral Kubernetes worker for task 92A... [INFO]",
  "» Redis cache hit (99.8% accuracy). [SUCCESS]",
  "» Memory usage at 14.2% // CPU Temperature stable at 45°C. [SYSTEM]",
  "» Pinging peer node 10.0.0.12... [ACK Received]",
  "» CrewAI 'Researcher' agent retrieved 21 new data points. [AGENT]",
  "» Commit hashed: a7f82b1 // Deployment verified. [LOG]",
  "» Stack integrity check complete. [SUCCESS]",
  "» Garbage collection executed in 0.2ms. [DEBUG]",
];

export default function HomePage() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Building high-concurrency backends and autonomous agent loops.";
  
  // Console state
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    "» Initializing system check...",
    "» Scanning node connectivity: ONLINE",
    "» Loading AI agent frameworks... [100%]",
    "» Cloud orchestration layers verified.",
    "» Warning: Latency detected in secondary mirror, re-routing.",
    "» Ready for deployment.",
  ]);

  // Typing effect
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText((prev) => prev + fullText.charAt(index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 40);
    return () => clearInterval(timer);
  }, []);

  // Live logs simulator
  useEffect(() => {
    const timer = setInterval(() => {
      const randomLog = logsPool[Math.floor(Math.random() * logsPool.length)];
      setConsoleLogs((prev) => {
        const next = [...prev, randomLog];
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
      {/* Scanline background */}
      <div className="scanline"></div>
      
      <Navigation />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden circuit-dots py-12">
          <div className="container-max mx-auto px-margin-edge grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-logic-teal/5 border border-logic-teal/20 rounded-full text-logic-teal font-label-caps text-[10px] mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-logic-teal animate-pulse"></span>
                NODE_STATUS: OPTIMAL
              </div>
              <h1 className="text-headline-xl font-headline-xl text-data-white mb-6 leading-tight uppercase">
                Systems & <br />
                <span className="text-logic-teal">AI Engineer.</span>
              </h1>
              <div className="max-w-xl p-6 bg-surface-container-low/40 backdrop-blur-md border border-circuit-grey/50 rounded-xl terminal-pulse">
                <p className="font-code-snippet text-on-surface-variant">
                  <span className="text-logic-teal mr-2">$</span>
                  <span className="cursor-blink">{typedText}</span>
                </p>
              </div>
              <div className="mt-12 flex items-center gap-8">
                <a
                  href="mailto:muhammadal@proton.me"
                  className="bg-logic-teal text-void-black px-8 py-4 rounded-lg font-label-caps font-bold hover:shadow-[0_0_20px_rgba(45,212,191,0.3)] transition-all active:scale-95"
                >
                  CONNECT_NODE
                </a>
                <Link
                  href="/projects"
                  className="text-on-surface-variant hover:text-logic-teal transition-colors font-label-caps flex items-center gap-2 group"
                >
                  VIEW_DATA
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
            
            {/* Profile */}
            <div className="lg:col-span-5">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-tr from-logic-teal/20 to-transparent rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-circuit-grey bg-surface-container-lowest">
                  <Image
                    alt="Muhammad Ali"
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
                    src="/me.png"
                    fill
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
                    <div className="font-label-caps text-[10px] text-logic-teal/60">SYSTEMS_ENGINEER_V4.0</div>
                    <div className="font-label-caps text-[10px] text-on-surface-variant">LOC: CAIRO_EGY</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Metrics Section */}
        <section className="py-32 border-y border-circuit-grey/50 bg-void-black">
          <div className="container-max mx-auto px-margin-edge">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
              <div className="space-y-4">
                <div className="text-4xl font-headline-xl text-logic-teal">70%</div>
                <p className="text-label-caps text-on-surface-variant tracking-widest text-[10px]">Cloud Infrastructure Savings</p>
                <div className="h-px w-full bg-circuit-grey overflow-hidden">
                  <div className="h-full bg-logic-teal/40 w-2/3"></div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-4xl font-headline-xl text-data-white">99.7%</div>
                <p className="text-label-caps text-on-surface-variant tracking-widest text-[10px]">Build Pipeline Efficiency</p>
                <div className="h-px w-full bg-circuit-grey overflow-hidden">
                  <div className="h-full bg-data-white/40 w-[99.7%]"></div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-4xl font-headline-xl text-warning-amber">93%</div>
                <p className="text-label-caps text-on-surface-variant tracking-widest text-[10px]">Malware Detection Accuracy</p>
                <div className="h-px w-full bg-circuit-grey overflow-hidden">
                  <div className="h-full bg-warning-amber/40 w-[93%]"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Competencies Section */}
        <section className="py-32">
          <div className="container-max mx-auto px-margin-edge">
            <div className="mb-20">
              <h2 className="text-headline-lg font-headline-lg text-data-white mb-4 uppercase">Core Competencies</h2>
              <div className="w-12 h-1 bg-logic-teal"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-10 rounded-2xl border border-circuit-grey/50 bg-surface-container-low/20 hover:border-logic-teal/30 hover:bg-surface-container-low/40 transition-all duration-500 group">
                <span className="material-symbols-outlined text-logic-teal text-3xl mb-8 group-hover:scale-110 transition-transform block">
                  account_balance
                </span>
                <h3 className="text-headline-md font-headline-md text-data-white mb-4 uppercase">Financial Systems</h3>
                <p className="text-body-md text-on-surface-variant leading-relaxed">
                  Designing low-latency trading infrastructure and high-concurrency transaction pipelines with cryptographic verification.
                </p>
              </div>
              <div className="p-10 rounded-2xl border border-circuit-grey/50 bg-surface-container-low/20 hover:border-logic-teal/30 hover:bg-surface-container-low/40 transition-all duration-500 group">
                <span className="material-symbols-outlined text-logic-teal text-3xl mb-8 group-hover:scale-110 transition-transform block">
                  memory
                </span>
                <h3 className="text-headline-md font-headline-md text-data-white mb-4 uppercase">AI Orchestration</h3>
                <p className="text-body-md text-on-surface-variant leading-relaxed">
                  Developing autonomous agent workflows and LLM-powered backend services for complex data orchestration.
                </p>
              </div>
              <div className="p-10 rounded-2xl border border-circuit-grey/50 bg-surface-container-low/20 hover:border-logic-teal/30 hover:bg-surface-container-low/40 transition-all duration-500 group">
                <span className="material-symbols-outlined text-logic-teal text-3xl mb-8 group-hover:scale-110 transition-transform block">
                  cloud_done
                </span>
                <h3 className="text-headline-md font-headline-md text-data-white mb-4 uppercase">Cloud Systems</h3>
                <p className="text-body-md text-on-surface-variant leading-relaxed">
                  Expertise in hyperscale Kubernetes environments and serverless architectures optimized for performance and cost.
                </p>
              </div>
              <div className="p-10 rounded-2xl border border-circuit-grey/50 bg-surface-container-low/20 hover:border-logic-teal/30 hover:bg-surface-container-low/40 transition-all duration-500 group">
                <span className="material-symbols-outlined text-logic-teal text-3xl mb-8 group-hover:scale-110 transition-transform block">
                  shield_person
                </span>
                <h3 className="text-headline-md font-headline-md text-data-white mb-4 uppercase">Security Architecture</h3>
                <p className="text-body-md text-on-surface-variant leading-relaxed">
                  Zero-trust implementations, automated threat detection, and robust system hardening for mission-critical apps.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Console Section */}
        <section className="py-32 bg-surface-container-lowest/50 border-t border-circuit-grey/50">
          <div className="container-max mx-auto px-margin-edge">
            <div className="bg-void-black rounded-xl overflow-hidden border border-circuit-grey/50 shadow-2xl">
              <div className="bg-surface-container-high/40 px-6 py-4 flex items-center justify-between border-b border-circuit-grey/50">
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-circuit-grey"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-circuit-grey"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-circuit-grey"></div>
                </div>
                <div className="text-[10px] font-label-caps text-on-surface-variant tracking-[0.2em]">
                  CONSOLE_OUTPUT_V4.LOG
                </div>
              </div>
              <div className="p-8 font-code-snippet text-sm space-y-3 min-h-[300px]">
                {consoleLogs.map((log, idx) => {
                  let colorClass = "text-on-surface-variant";
                  if (log.includes("[SUCCESS]")) {
                    colorClass = "text-logic-teal/80";
                  } else if (log.includes("[WARN]") || log.includes("Warning:")) {
                    colorClass = "text-warning-amber/80";
                  } else if (log.includes("ONLINE") || log.includes("verified") || log.includes("check...")) {
                    colorClass = "text-logic-teal/80";
                  }
                  return (
                    <p key={idx} className={colorClass}>
                      {log}
                    </p>
                  );
                })}
                <p className="animate-pulse text-logic-teal">_</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
