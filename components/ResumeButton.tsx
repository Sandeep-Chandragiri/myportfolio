"use client";

import { Download, Info } from "lucide-react";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";

interface ResumeButtonProps {
  resumeAvailable: boolean;
  label: string;
}

export function ResumeButton({ resumeAvailable, label }: ResumeButtonProps) {
  const [showPendingNote, setShowPendingNote] = useState(false);

  if (resumeAvailable) {
    return (
      <a
        href={portfolioData.profile.resume.path}
        download={portfolioData.profile.resume.downloadFilename}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent/50 hover:bg-surface-elevated"
      >
        <Download className="h-4 w-4 text-accent" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <div className="relative inline-flex flex-col items-start">
      <button
        type="button"
        onClick={() => setShowPendingNote((prev) => !prev)}
        aria-expanded={showPendingNote}
        className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/15 bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent/50 hover:bg-surface-elevated"
      >
        <Download className="h-4 w-4 text-accent" aria-hidden="true" />
        <span>{label}</span>
      </button>
      {showPendingNote ? (
        <p
          role="status"
          aria-live="polite"
          className="mt-2 flex items-center gap-1.5 rounded-md border border-white/10 bg-surface-elevated px-3 py-1.5 text-xs text-muted"
        >
          <Info className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
          <span>
            Resume PDF not added yet — place your file at{" "}
            <code className="font-mono text-foreground">public/resume.pdf</code>.
          </span>
        </p>
      ) : null}
    </div>
  );
}
