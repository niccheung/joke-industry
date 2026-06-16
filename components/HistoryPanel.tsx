"use client";

import type { GenerationHistoryRecord } from "@/types/history";

type HistoryPanelProps = {
  records: GenerationHistoryRecord[];
  onRestore: (record: GenerationHistoryRecord) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
};

export function HistoryPanel({ records, onRestore, onDelete, onClear }: HistoryPanelProps) {
  return (
    <section className="rounded-lg border border-ink/15 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-ink">历史记录</h2>
          <p className="mt-1 text-sm text-ink/55">最近 {records.length} 条</p>
        </div>
        <button
          type="button"
          onClick={onClear}
          disabled={records.length === 0}
          data-testid="clear-history-button"
          className="h-9 rounded-md border border-ink/15 px-3 text-sm text-ink/70 transition hover:border-tomato hover:text-tomato disabled:cursor-not-allowed disabled:opacity-40"
        >
          清空
        </button>
      </div>

      {records.length === 0 ? (
        <p className="mt-5 rounded-md bg-paper p-4 text-sm leading-6 text-ink/60">
          生成方案后会自动保存在这里。
        </p>
      ) : (
        <div className="mt-5 grid max-h-[520px] gap-2 overflow-auto pr-1">
          {records.map((record) => (
            <article key={record.id} className="rounded-md border border-ink/10 bg-paper p-3">
              <button
                type="button"
                onClick={() => onRestore(record)}
                data-testid={`restore-history-${record.id}`}
                className="block w-full text-left"
              >
                <p className="text-xs text-ink/50">{formatDate(record.createdAt)}</p>
                <p className="mt-2 text-sm font-medium leading-5 text-ink">
                  {truncate(record.input.joke, 30)}
                </p>
                <p className="mt-2 text-xs text-ink/60">
                  {record.input.platform} · {record.input.style}
                </p>
              </button>
              <button
                type="button"
                onClick={() => onDelete(record.id)}
                data-testid={`delete-history-${record.id}`}
                className="mt-3 h-8 rounded-md border border-ink/10 bg-white px-2 text-xs text-ink/60 transition hover:border-tomato hover:text-tomato"
              >
                删除
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function truncate(value: string, maxLength: number) {
  return value.length > maxLength ? `${value.slice(0, maxLength)}...` : value;
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
