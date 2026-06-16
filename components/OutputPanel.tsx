"use client";

import type { VideoPlan } from "@/types/videoPlan";
import { CopyButton } from "@/components/CopyButton";
import type { ReactNode } from "react";

type OutputPanelProps = {
  plan?: VideoPlan;
};

export function OutputPanel({ plan }: OutputPanelProps) {
  if (!plan) {
    return (
      <section className="rounded-lg border border-dashed border-ink/20 bg-white p-8 text-center text-ink/60">
        输入一句生活梗，生成后这里会展示完整短视频方案。
      </section>
    );
  }

  return (
    <section className="grid gap-4">
      <PlanCard title="笑点分析" copyValue={toCopyText(plan.jokeAnalysis)}>
        <div className="grid gap-3 text-sm leading-6 text-ink/75">
          <p>
            <span className="font-medium text-ink">类型：</span>
            {plan.jokeAnalysis.jokeType.join("、")}
          </p>
          <p>
            <span className="font-medium text-ink">冲突：</span>
            {plan.jokeAnalysis.conflict}
          </p>
          <p>
            <span className="font-medium text-ink">反转：</span>
            {plan.jokeAnalysis.twist}
          </p>
          <p>
            <span className="font-medium text-ink">传播潜力：</span>
            {plan.jokeAnalysis.viralScore}/10
          </p>
          <TagList items={plan.jokeAnalysis.improvementSuggestions} />
        </div>
      </PlanCard>

      <PlanCard title="创意方向" copyValue={toCopyText(plan.creativeDirections)}>
        <div className="grid gap-3 md:grid-cols-3">
          {plan.creativeDirections.map((direction) => (
            <article key={direction.name} className="rounded-md bg-paper p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-ink">{direction.name}</h3>
                <span className="rounded-md bg-white px-2 py-1 text-xs font-semibold text-tomato">
                  {direction.score}/10
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-ink/70">{direction.format}</p>
              <p className="mt-2 text-sm text-ink/60">{direction.platform}</p>
              <TagList items={direction.pros} />
              <TagList items={direction.risks} muted />
            </article>
          ))}
        </div>
      </PlanCard>

      <PlanCard title="推荐脚本" copyValue={toCopyText(plan.recommendedScript)}>
        <div className="grid gap-3 text-sm leading-6 text-ink/75">
          <p className="text-base font-semibold text-ink">{plan.recommendedScript.title}</p>
          <p>{plan.recommendedScript.duration} · {plan.recommendedScript.scene}</p>
          <p>
            <span className="font-medium text-ink">角色：</span>
            {plan.recommendedScript.characters.join("、")}
          </p>
          <p>
            <span className="font-medium text-ink">开头钩子：</span>
            {plan.recommendedScript.hook}
          </p>
          <div className="grid gap-2">
            {plan.recommendedScript.dialogue.map((line, index) => (
              <p key={`${line.character}-${index}`} className="rounded-md bg-paper px-3 py-2">
                <span className="font-medium text-ink">{line.character}：</span>
                {line.line}
              </p>
            ))}
          </div>
          <p>
            <span className="font-medium text-ink">反转结尾：</span>
            {plan.recommendedScript.endingTwist}
          </p>
          <p>
            <span className="font-medium text-ink">屏幕大字：</span>
            {plan.recommendedScript.screenText}
          </p>
          <p>
            <span className="font-medium text-ink">BGM：</span>
            {plan.recommendedScript.bgmSuggestion}
          </p>
          <p>
            <span className="font-medium text-ink">节奏：</span>
            {plan.recommendedScript.pacing}
          </p>
        </div>
      </PlanCard>

      <PlanCard title="分镜表" copyValue={toCopyText(plan.storyboard)}>
        <div className="grid gap-3">
          {plan.storyboard.map((shot) => (
            <article key={shot.shotNumber} className="rounded-md border border-ink/10 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-ink px-2 py-1 text-xs font-semibold text-white">
                  镜头 {shot.shotNumber}
                </span>
                <span className="text-sm text-ink/60">{shot.duration}</span>
              </div>
              <div className="mt-3 grid gap-2 text-sm leading-6 text-ink/75">
                <p>{shot.visual}</p>
                <p><span className="font-medium text-ink">动作：</span>{shot.action}</p>
                <p><span className="font-medium text-ink">台词：</span>{shot.dialogue}</p>
                <p><span className="font-medium text-ink">字幕：</span>{shot.subtitle}</p>
                <p><span className="font-medium text-ink">音效：</span>{shot.soundEffect}</p>
                <code className="block overflow-auto rounded-md bg-paper p-3 text-xs leading-5 text-ink/70">
                  {shot.aiVideoPrompt}
                </code>
              </div>
            </article>
          ))}
        </div>
      </PlanCard>

      <PlanCard title="发布素材" copyValue={toCopyText(plan.publishingAssets)}>
        <div className="grid gap-4 text-sm leading-6 text-ink/75 md:grid-cols-2">
          <AssetBlock title="标题" items={plan.publishingAssets.titles} />
          <AssetBlock title="封面文案" items={plan.publishingAssets.coverTexts} />
          <AssetBlock title="评论区引导" items={plan.publishingAssets.commentPrompts} />
          <AssetBlock title="话题标签" items={plan.publishingAssets.hashtags} />
          <p className="md:col-span-2">
            <span className="font-medium text-ink">简介：</span>
            {plan.publishingAssets.description}
          </p>
        </div>
      </PlanCard>

      <PlanCard title="AI 视频 Prompt" copyValue={toCopyText(plan.aiPrompts)}>
        <div className="grid gap-3 text-sm leading-6">
          {Object.entries(plan.aiPrompts).map(([key, value]) => (
            <div key={key}>
              <p className="mb-1 font-medium text-ink">{promptLabelMap[key] ?? key}</p>
              <pre className="max-h-44 overflow-auto whitespace-pre-wrap rounded-md bg-paper p-3 text-xs leading-5 text-ink/75">
                {value}
              </pre>
            </div>
          ))}
        </div>
      </PlanCard>
    </section>
  );
}

function PlanCard({
  title,
  copyValue,
  children,
}: {
  title: string;
  copyValue: string;
  children: ReactNode;
}) {
  return (
    <article className="rounded-lg border border-ink/15 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-ink">{title}</h2>
        <CopyButton value={copyValue} />
      </div>
      {children}
    </article>
  );
}

function TagList({ items, muted = false }: { items: string[]; muted?: boolean }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className={`rounded-md px-2 py-1 text-xs ${muted ? "bg-white text-ink/55" : "bg-white text-moss"}`}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function AssetBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="font-medium text-ink">{title}</p>
      <ul className="mt-2 grid gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-md bg-paper px-3 py-2">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function toCopyText(value: unknown) {
  return JSON.stringify(value, null, 2);
}

const promptLabelMap: Record<string, string> = {
  chinesePrompt: "中文 Prompt",
  englishPrompt: "English Prompt",
  characterConsistency: "角色一致性",
  sceneConsistency: "场景一致性",
  stylePrompt: "风格描述",
  negativePrompt: "负面 Prompt",
};
