"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/home/Navigation";
import { Footer } from "@/components/home/Footer";
import { RESUME_DATA } from "@/data/resume-data";

export default function TimelinePage() {
  const [typedTitle, setTypedTitle] = useState("");
  const titleText = "LOG_LEVEL: STABLE // ENTITY: PROFESSIONAL_JOURNEY";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < titleText.length) {
        setTypedTitle((prev) => prev + titleText.charAt(index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 35);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative bg-void-black text-on-surface min-h-screen font-body-md selection:bg-logic-teal selection:text-void-black scroll-smooth">
      {/* Self-contained styling */}
      <style dangerouslySetInnerHTML={{__html: `
        .timeline-line {
          background: linear-gradient(to bottom, var(--logic-teal) 0%, var(--circuit-grey) 100%);
        }
        .node-dot {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .group:hover .node-dot {
          box-shadow: 0 0 15px var(--logic-teal);
          transform: scale(1.2);
          border-color: var(--logic-teal);
        }
      `}} />

      {/* Scanline background */}
      <div className="scanline-bg fixed inset-0 pointer-events-none opacity-50 z-0 bg-[linear-gradient(to_bottom,rgba(10,10,10,0)_50%,rgba(194,101,42,0.02)_50%)] bg-[size:100%_4px]"></div>
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(#1A1A1A_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <Navigation />

      <main className="relative z-10 pt-32 pb-24 px-gutter max-w-container-max mx-auto">
        {/* Page Header */}
        <div className="mb-20 border-l-4 border-logic-teal pl-6">
          <h1 className="font-headline-xl text-4xl sm:text-headline-xl text-data-white mb-2 uppercase break-words sm:break-normal">
            System_History
          </h1>
          <p className="font-code-snippet text-code-snippet text-terminal-dim text-xs min-h-[1.5rem]">
            {typedTitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Work Experience Section */}
          <section className="lg:col-span-8 relative">
            <div className="flex items-center gap-4 mb-12">
              <span className="material-symbols-outlined text-logic-teal">terminal</span>
              <h2 className="font-headline-lg text-headline-lg text-data-white uppercase">
                /usr/bin/experience
              </h2>
            </div>
            
            <div className="relative pl-8 md:pl-12">
              {/* Vertical Line */}
              <div className="absolute left-0 top-0 bottom-0 w-px timeline-line opacity-30"></div>

              {/* Experience Block 0: Meridien Engine */}
              <div className="relative mb-16 group">
                <div className="absolute -left-[36px] md:-left-[52px] top-1.5 w-4 h-4 bg-void-black border border-circuit-grey node-dot z-10"></div>
                <div className="flex flex-col gap-4 border border-circuit-grey p-6 bg-surface-container-lowest hover:border-logic-teal/50 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <h3 className="font-code-snippet text-logic-teal text-base font-bold uppercase">
                      [MERIDIEN-ENGINE] - Backend & AI Systems Engineer
                    </h3>
                    <span className="font-label-caps text-label-caps text-terminal-dim text-[10px]">
                      2025.09 - PRESENT
                    </span>
                  </div>
                  <div className="border-t border-circuit-grey pt-4 text-sm">
                    <p className="text-on-surface-variant font-body-md leading-relaxed mb-4">
                      Architecting a high-performance modular monorepo in Go with gRPC service boundaries (ERP, Synapse, RAG, and Mera Brain). Developing zero-trust PostgreSQL database row-level security isolation and structured interaction traces for autonomous agent reasoning steps.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        GOLANG
                      </span>
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        GRPC
                      </span>
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        POSTGRES_RLS
                      </span>
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        REACT_AGENTS
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Experience Block 1: Freelance Cloud Systems */}
              <div className="relative mb-16 group">
                <div className="absolute -left-[36px] md:-left-[52px] top-1.5 w-4 h-4 bg-void-black border border-circuit-grey node-dot z-10"></div>
                <div className="flex flex-col gap-4 border border-circuit-grey p-6 bg-surface-container-lowest hover:border-logic-teal/50 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <h3 className="font-code-snippet text-logic-teal text-base font-bold uppercase">
                      [FREELANCE] - Fullstack & Cloud Systems Engineer
                    </h3>
                    <span className="font-label-caps text-label-caps text-terminal-dim text-[10px]">
                      2024.08 - 2025.08
                    </span>
                  </div>
                  <div className="border-t border-circuit-grey pt-4 text-sm">
                    <p className="text-on-surface-variant font-body-md leading-relaxed mb-4">
                      Architected dynamic CI/CD deployment pipelines on AWS EC2 using Spot Instances to slash build costs by 70%. Engineered high-performance Electron desktop apps and optimized media workflows with custom FFmpeg and S3 integrations.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        AWS_EC2
                      </span>
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        DOCKER
                      </span>
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        ELECTRON
                      </span>
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        FFMPEG
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Experience Block 2: Bella Egypt Support AI */}
              <div className="relative mb-16 group">
                <div className="absolute -left-[36px] md:-left-[52px] top-1.5 w-4 h-4 bg-void-black border border-circuit-grey node-dot z-10"></div>
                <div className="flex flex-col gap-4 border border-circuit-grey p-6 bg-surface-container-lowest hover:border-logic-teal/50 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <h3 className="font-code-snippet text-logic-teal text-base font-bold uppercase">
                      [BELLA-EGYPT] - AI Backend Engineer
                    </h3>
                    <span className="font-label-caps text-label-caps text-terminal-dim text-[10px]">
                      2024.02 - 2025.11
                    </span>
                  </div>
                  <div className="border-t border-circuit-grey pt-4 text-sm">
                    <p className="text-on-surface-variant font-body-md leading-relaxed mb-4">
                      Integrated Google Gemini AI to build an autonomous customer support chatbot system, increasing qualified lead generation by 25%. Managed, scaled, and optimized PostgreSQL database structures and core API services.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        GEMINI_AI
                      </span>
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        NODE.JS
                      </span>
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        POSTGRESQL
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Experience Block 3: Bella Egypt Founder */}
              <div className="relative mb-16 group">
                <div className="absolute -left-[36px] md:-left-[52px] top-1.5 w-4 h-4 bg-void-black border border-circuit-grey node-dot z-10"></div>
                <div className="flex flex-col gap-4 border border-circuit-grey p-6 bg-surface-container-lowest hover:border-logic-teal/50 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <h3 className="font-code-snippet text-logic-teal text-base font-bold uppercase">
                      [BELLA-EGYPT] - Founder & Lead Systems Developer
                    </h3>
                    <span className="font-label-caps text-label-caps text-terminal-dim text-[10px]">
                      2023.02 - 2024.02
                    </span>
                  </div>
                  <div className="border-t border-circuit-grey pt-4 text-sm">
                    <p className="text-on-surface-variant font-body-md leading-relaxed mb-4">
                      Architected and built a custom full-stack MERN ERP/CRM system from the ground up to automate resource planning and customer cycles. Integrated real-time analytics data visualizations for sales metrics.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        MONGODB
                      </span>
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        EXPRESS
                      </span>
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        REACT
                      </span>
                      <span className="px-2 py-1 bg-circuit-grey border border-circuit-grey text-logic-teal font-label-caps text-[10px]">
                        RECHARTS
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Sidebar / Education & Details */}
          <aside className="lg:col-span-4 space-y-12 relative z-10">
            {/* Education Card */}
            <div className="border border-circuit-grey bg-surface-container-low/40 p-6">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-logic-teal">school</span>
                <h2 className="font-headline-md text-headline-md text-data-white uppercase text-base">
                  /mnt/education
                </h2>
              </div>
              
              <div className="space-y-8 text-sm">
                <div className="border-l-2 border-circuit-grey pl-4">
                  <p className="font-code-snippet text-logic-teal font-bold uppercase">
                    Suez Canal University
                  </p>
                  <p className="text-on-surface-variant text-xs mt-1">
                    B.Sc. Computer & Control Systems Engineering
                  </p>
                  <p className="font-label-caps text-terminal-dim mt-2 text-[10px]">
                    CLASS_OF_2023
                  </p>
                </div>
                
                {/* Terminal Stats Block */}
                <div className="bg-void-black border border-circuit-grey p-4 font-code-snippet text-xs">
                  <div className="flex justify-between mb-2">
                    <span className="text-terminal-dim">CORE_THESIS:</span>
                    <span className="text-logic-teal">MALWARE_ML</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-terminal-dim">SYSTEMS_STABILITY:</span>
                    <span className="text-logic-teal">99.9%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Certifications */}
            <div className="border border-circuit-grey p-6 bg-surface-container-lowest">
              <h3 className="font-label-caps text-label-caps text-terminal-dim mb-6 text-[10px]">
                VALIDATED_CREDENTIALS
              </h3>
              <ul className="space-y-4 font-code-snippet text-xs text-on-surface">
                <li className="flex items-start gap-3">
                  <span className="text-logic-teal font-bold">&gt;&gt;</span>
                  <span>ITI Information Technology Institute Cybersecurity specialization (60 hours)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-logic-teal font-bold">&gt;&gt;</span>
                  <span>Malware Static & Dynamic Patterns Analysis Certificate</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-logic-teal font-bold">&gt;&gt;</span>
                  <span>AWS Architecture & Cloud Automation Specialist</span>
                </li>
              </ul>
            </div>

            {/* System Diagnostic Asset */}
            <div className="relative h-48 border border-circuit-grey overflow-hidden group bg-surface-container-lowest/50 flex flex-col justify-center items-center">
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(45,212,191,0.05),transparent)] animate-pulse"></div>
              <div className="relative z-10 flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-logic-teal animate-spin-slow text-3xl">
                  sync_saved_locally
                </span>
                <span className="font-label-caps text-[10px] bg-void-black/80 px-3 py-1 border border-logic-teal text-logic-teal">
                  SYSTEM_STATUS_NORMAL
                </span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
