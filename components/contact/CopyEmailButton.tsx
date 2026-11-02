"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <Button
      type="button"
      variant="secondary"
      onClick={handleCopy}
      className="gap-2"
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

