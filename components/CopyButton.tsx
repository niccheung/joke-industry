"use client";

import { useEffect, useState } from "react";

type CopyState = "idle" | "copied" | "failed";

type CopyButtonProps = {
  value: string;
  label?: string;
};

export function CopyButton({ value, label = "复制" }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state === "idle") {
      return;
    }

    const timer = window.setTimeout(() => setState("idle"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  const stateLabel = state === "copied" ? "已复制" : state === "failed" ? "复制失败" : label;

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex h-9 items-center justify-center rounded-md border border-ink/15 bg-white px-3 text-sm font-medium text-ink transition hover:border-moss hover:text-moss"
    >
      {stateLabel}
    </button>
  );
}
