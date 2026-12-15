"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "@/lib/utils";

// Small button that copies `value` to the clipboard and briefly shows a tick.
export function CopyButton({
  value,
  label,
  className,
}: {
  value: string;
  // What is being copied, for screen readers, e.g. "IFSC code".
  label: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can be unavailable (e.g. insecure context); fail quietly.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className={cn(
        "hover:text-primary hover:bg-primary/8 inline-flex size-8 items-center justify-center rounded-md text-gray-400 transition-colors",
        className
      )}
    >
      {copied ? (
        <Check className="text-moss size-4" />
      ) : (
        <Copy className="size-4" />
      )}
    </button>
  );
}
