"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
  compact?: boolean;
}

export function CopyEmailButton({ email, className, compact = false }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center justify-center p-1.5 rounded-md border border-ink/20 hover:border-ink/50 bg-white hover:bg-canvas text-ink transition-colors cursor-pointer shadow-2xs ${className || ""}`}
        aria-label="Copy Email Address"
        title="Copy email address"
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-cobalt" />
        ) : (
          <Copy className="w-3.5 h-3.5 text-ink-muted" />
        )}
        <span className="sr-only">Copy Email Address</span>
      </button>
    );
  }

  return (
    <Button
      type="button"
      variant="secondary"
      onClick={handleCopy}
      className={`gap-2 ${className || ""}`}
      aria-label="Copy email address to clipboard"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-ink" />
          <span>Copied to Clipboard!</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4" />
          <span>Copy Email Address</span>
        </>
      )}
    </Button>
  );
}

