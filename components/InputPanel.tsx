"use client";

import { examples } from "@/data/examples";
import type { GenerateVideoPlanInput } from "@/types/videoPlan";

const platforms = ["抖音", "小红书", "视频号", "B站"];
const styles = [
  "真人短剧",
  "动物拟人",
  "职场吐槽",
  "家庭对话",
  "情侣对话",
  "微信聊天截图",
  "动画短片",
  "脱口秀",
];
const durations = ["10 秒", "15 秒", "30 秒", "60 秒"];
const tones = ["冷幽默", "夸张", "接地气", "毒舌", "温和", "反转强"];

type InputPanelProps = {
  value: Required<GenerateVideoPlanInput>;
  onChange: (value: Required<GenerateVideoPlanInput>) => void;
  onGenerate: () => void;
  onClear: () => void;
};

function updateField(
  value: Required<GenerateVideoPlanInput>,
  key: keyof Required<GenerateVideoPlanInput>,
  fieldValue: string,
) {
  return {
    ...value,
    [key]: fieldValue,
  };
}

export function InputPanel({ value, onChange, onGenerate, onClear }: InputPanelProps) {
  const canGenerate = value.joke.trim().length > 0;

  return (
    <section className="rounded-lg border border-ink/15 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-ink">输入</h2>
      <button
        type="button"
        onClick={onClear}
        data-testid="clear-input-button"
        className="h-9 rounded-md border border-ink/15 px-3 text-sm text-ink/70 transition hover:border-tomato hover:text-tomato"
      >
          清空
        </button>
      </div>

      <label className="mt-5 block text-sm font-medium text-ink" htmlFor="joke-input">
        一句话梗
      </label>
      <textarea
        id="joke-input"
        data-testid="joke-input"
        value={value.joke}
        onChange={(event) => onChange(updateField(value, "joke", event.target.value))}
        rows={6}
        placeholder="例如：老板说要把公司当家，我说那我先回家躺会儿。"
        className="mt-2 min-h-36 w-full resize-y rounded-md border border-ink/15 bg-paper px-3 py-3 text-sm leading-6 text-ink outline-none transition placeholder:text-ink/40 focus:border-moss focus:bg-white"
      />

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <SelectField
          label="平台"
          value={value.platform}
          options={platforms}
          onChange={(next) => onChange(updateField(value, "platform", next))}
        />
        <SelectField
          label="风格"
          value={value.style}
          options={styles}
          onChange={(next) => onChange(updateField(value, "style", next))}
        />
        <SelectField
          label="时长"
          value={value.duration}
          options={durations}
          onChange={(next) => onChange(updateField(value, "duration", next))}
        />
        <SelectField
          label="语气"
          value={value.tone}
          options={tones}
          onChange={(next) => onChange(updateField(value, "tone", next))}
        />
      </div>

      <div className="mt-5 grid gap-2">
        <button
          type="button"
          onClick={onGenerate}
          disabled={!canGenerate}
          data-testid="generate-button"
          className="h-11 rounded-md bg-ink px-4 text-sm font-semibold text-white transition hover:bg-moss disabled:cursor-not-allowed disabled:bg-ink/25"
        >
          生成短视频方案
        </button>
        {!canGenerate ? <p className="text-sm text-tomato">先输入一句梗，再生成方案。</p> : null}
      </div>

      <div className="mt-5 grid gap-2">
        <p className="text-sm font-medium text-ink">示例</p>
        {examples.map((example, index) => (
          <button
            key={example}
            type="button"
            onClick={() => onChange({ ...value, joke: example })}
            data-testid={`example-button-${index + 1}`}
            className="rounded-md border border-ink/10 bg-paper px-3 py-2 text-left text-sm leading-5 text-ink/75 transition hover:border-sky hover:bg-white"
          >
            示例 {index + 1}
          </button>
        ))}
      </div>
    </section>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 rounded-md border border-ink/15 bg-white px-3 text-sm font-normal text-ink outline-none transition focus:border-moss"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
