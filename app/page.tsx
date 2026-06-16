"use client";

import { useMemo, useState } from "react";
import { HistoryPanel } from "@/components/HistoryPanel";
import { InputPanel } from "@/components/InputPanel";
import { OutputPanel } from "@/components/OutputPanel";
import { examples } from "@/data/examples";
import { generateVideoPlan } from "@/lib/generateVideoPlan";
import {
  clearGenerationHistory,
  deleteGenerationHistoryRecord,
  prependGenerationHistory,
  readGenerationHistory,
} from "@/lib/historyStorage";
import type { GenerationHistoryRecord } from "@/types/history";
import type { GenerateVideoPlanInput, VideoPlan } from "@/types/videoPlan";

const defaultInput: Required<GenerateVideoPlanInput> = {
  joke: examples[0],
  platform: "抖音",
  style: "真人短剧",
  duration: "30 秒",
  tone: "反转强",
};

export default function Home() {
  const [input, setInput] = useState<Required<GenerateVideoPlanInput>>(defaultInput);
  const [plan, setPlan] = useState<VideoPlan | undefined>();
  const [history, setHistory] = useState<GenerationHistoryRecord[]>(() => readGenerationHistory());

  const canGenerate = useMemo(() => input.joke.trim().length > 0, [input.joke]);

  function handleGenerate() {
    if (!canGenerate) {
      return;
    }

    const normalizedInput = {
      ...input,
      joke: input.joke.trim(),
    };
    const output = generateVideoPlan(normalizedInput);
    const record: GenerationHistoryRecord = {
      id: createHistoryId(),
      createdAt: new Date().toISOString(),
      input: normalizedInput,
      output,
    };

    setInput(normalizedInput);
    setPlan(output);
    setHistory(prependGenerationHistory(record));
  }

  function handleClearInput() {
    setInput({
      joke: "",
      platform: "抖音",
      style: "真人短剧",
      duration: "30 秒",
      tone: "反转强",
    });
    setPlan(undefined);
  }

  function handleRestore(record: GenerationHistoryRecord) {
    setInput(record.input);
    setPlan(record.output);
  }

  function handleDeleteHistory(id: string) {
    setHistory(deleteGenerationHistoryRecord(id));
  }

  function handleClearHistory() {
    clearGenerationHistory();
    setHistory([]);
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-5 py-8 sm:px-8">
      <header className="flex flex-col gap-3 border-b border-ink/15 pb-6">
        <p className="text-sm font-semibold text-tomato">Joke-to-Short-Video Pre-Production Tool</p>
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold tracking-normal text-ink sm:text-5xl">梗工厂</h1>
          <p className="max-w-2xl text-base leading-7 text-ink/70">
            把一句生活梗，变成可执行的短视频方案。
          </p>
        </div>
      </header>

      <section className="grid gap-5 xl:grid-cols-[360px_minmax(0,1fr)_320px]">
        <div className="grid content-start gap-5">
          <InputPanel
            value={input}
            onChange={setInput}
            onGenerate={handleGenerate}
            onClear={handleClearInput}
          />
        </div>

        <OutputPanel plan={plan} />

        <HistoryPanel
          records={history}
          onRestore={handleRestore}
          onDelete={handleDeleteHistory}
          onClear={handleClearHistory}
        />
      </section>
    </main>
  );
}

function createHistoryId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
