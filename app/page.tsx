import { examples } from "@/data/examples";
import { generateVideoPlan } from "@/lib/generateVideoPlan";

export default function Home() {
  const demoPlan = generateVideoPlan({
    joke: examples[0],
    platform: "抖音",
    style: "真人短剧",
    duration: "30 秒",
    tone: "反转强",
  });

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

      <section className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <aside className="rounded-lg border border-ink/15 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-ink">输入区骨架</h2>
          <p className="mt-3 text-sm leading-6 text-ink/70">
            Loop 4 会在这里接入受控表单、示例填入、生成和清空操作。
          </p>
          <div className="mt-5 rounded-md bg-paper p-4 text-sm leading-6 text-ink/80">
            {examples[0]}
          </div>
        </aside>

        <section className="grid gap-4">
          <article className="rounded-lg border border-ink/15 bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-ink">Mock 生成器预览</h2>
            <p className="mt-2 text-sm text-ink/65">{demoPlan.recommendedScript.title}</p>
          </article>

          <article className="rounded-lg border border-ink/15 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-ink">笑点分析</h3>
            <p className="mt-3 text-sm leading-6 text-ink/75">{demoPlan.jokeAnalysis.conflict}</p>
          </article>

          <article className="rounded-lg border border-ink/15 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-ink">创意方向</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {demoPlan.creativeDirections.map((direction) => (
                <div key={direction.name} className="rounded-md bg-paper p-4">
                  <p className="font-medium text-ink">{direction.name}</p>
                  <p className="mt-2 text-sm leading-6 text-ink/70">{direction.format}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}
