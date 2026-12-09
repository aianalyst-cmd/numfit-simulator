import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-[#0f3d5c] via-[#134e6f] to-[#0d9488]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.18) 0, transparent 40%), radial-gradient(circle at 80% 60%, rgba(13,148,136,0.35) 0, transparent 45%)",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-sm font-semibold tracking-[0.2em] text-teal-200 uppercase">
            {siteConfig.name}
          </p>
          <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            目標体重から逆算する、
            <br className="hidden sm:block" />
            カロリーとPFCのシミュレーター
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            BMR・TDEEに基づき、減量・増量の週間ペースと1日のPFC目安を無料で可視化。
            データは端末内にのみ保存され、登録不要です。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/tools/pfc-simulator"
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#0f3d5c] shadow-sm transition hover:bg-teal-50"
            >
              PFCシミュレーターを使う
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              運営者情報
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-[#0f3d5c]">できること</h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          体組成と目標から、現実的な摂取カロリーとPFCバランスをその場で計算します。
        </p>
        <ul className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "BMR / TDEE算出",
              body: "Mifflin-St Jeor式と活動係数から基礎代謝・総消費カロリーを推定します。",
            },
            {
              title: "PFCバランス設計",
              body: "高タンパク・バランス・低糖質の3モードで、グラム数と割合を提示します。",
            },
            {
              title: "推移の可視化",
              body: "目標までの体重推移をSVGグラフで表示。コピーやXシェアにも対応します。",
            },
          ].map((item) => (
            <li key={item.title} className="border-t-2 border-[#0d9488] pt-4">
              <h3 className="font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#0f3d5c]">メインツール</h2>
              <p className="mt-2 text-slate-600">
                まずはPFCシミュレーターからお試しください。
              </p>
            </div>
            <Link
              href="/tools/pfc-simulator"
              className="inline-flex items-center justify-center rounded-lg bg-[#0d9488] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f766e]"
            >
              今すぐ計算する
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-[#0f3d5c]">今後追加予定のツール</h2>
        <p className="mt-2 text-slate-600">
          フィットネス計算に役立つツールを順次公開していきます。
        </p>
        <ul className="mt-8 space-y-4">
          {siteConfig.upcomingTools.map((tool) => (
            <li
              key={tool.id}
              className="flex flex-col gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-slate-900">{tool.name}</p>
                <p className="mt-1 text-sm text-slate-600">{tool.description}</p>
              </div>
              <span className="shrink-0 text-xs font-semibold tracking-wide text-slate-400 uppercase">
                Coming Soon
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
