"use client";

import { RESUME_DATA } from "@/data/resume-data";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const github = RESUME_DATA.contact.social.find((s) => s.icon === "github")?.url || "#";
  const linkedin = RESUME_DATA.contact.social.find((s) => s.icon === "linkedin")?.url || "#";
  const x = RESUME_DATA.contact.social.find((s) => s.icon === "x")?.url || "#";

  return (
    <footer className="w-full py-unit border-t border-circuit-grey bg-void-black">
      <div className="flex flex-col md:flex-row justify-between items-center px-margin-edge py-8 max-w-container-max mx-auto gap-4">
        <div className="font-label-caps text-label-caps text-terminal-dim">
          SYS.STATUS: OPERATIONAL // © {currentYear} {RESUME_DATA.name.toUpperCase()}
        </div>
        <div className="flex gap-8 font-code-snippet text-code-snippet">
          <a
            className="text-terminal-dim hover:text-logic-teal underline decoration-dotted transition-colors duration-300"
            href={github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB
          </a>
          <a
            className="text-terminal-dim hover:text-logic-teal underline decoration-dotted transition-colors duration-300"
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN
          </a>
          <a
            className="text-terminal-dim hover:text-logic-teal underline decoration-dotted transition-colors duration-300"
            href={x}
            target="_blank"
            rel="noopener noreferrer"
          >
            X
          </a>
        </div>
      </div>
    </footer>
  );
}
