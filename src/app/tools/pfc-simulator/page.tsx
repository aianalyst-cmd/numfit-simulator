import type { Metadata } from "next";
import PfcSimulator from "@/components/PfcSimulator";
import AdSlot from "@/components/AdSlot";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "PFCシミュレーター",
  description:
    "性別・年齢・身長・体重・活動レベルからBMR・TDEEを算出し、目標体重達成に必要な1日のカロリーとPFCバランスをシミュレーションします。",
  alternates: {
    canonical: `${siteConfig.url}/tools/pfc-simulator`,
  },
};

export default function PfcSimulatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-8 max-w-2xl">
        <p className="text-sm font-semibold tracking-wide text-[#0d9488]">
          TOOL
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0f3d5c] sm:text-3xl">
          PFCシミュレーター
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          現在の体組成と目標体重・期間から、1日の目標摂取カロリーとタンパク質・脂質・炭水化物の目安量を計算します。
          入力内容はブラウザの localStorage にのみ保存され、サーバーには送信されません。
        </p>
      </header>

      <PfcSimulator />

      <div className="my-10">
        <AdSlot slotId="pfc-result-bottom" minHeight={100} />
      </div>

      <article className="prose-fitcalc space-y-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <section>
          <h2 className="text-xl font-bold text-[#0f3d5c]">
            BMR・TDEEの計算式について
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            本ツールの基礎代謝量（BMR）は、広く用いられる
            Mifflin-St Jeor（ミフリン＝セント・ジョーア）式を採用しています。
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700 sm:text-base">
            <li>
              <strong className="text-slate-900">男性:</strong> BMR = 10 × 体重(kg) +
              6.25 × 身長(cm) − 5 × 年齢 + 5
            </li>
            <li>
              <strong className="text-slate-900">女性:</strong> BMR = 10 × 体重(kg) +
              6.25 × 身長(cm) − 5 × 年齢 − 161
            </li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            総消費カロリー（TDEE）は BMR に活動係数を掛けて推定します。
            活動係数の目安は次のとおりです。
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[320px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-3 py-2 font-semibold text-slate-800">
                    活動レベル
                  </th>
                  <th className="px-3 py-2 font-semibold text-slate-800">係数</th>
                  <th className="px-3 py-2 font-semibold text-slate-800">目安</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr className="border-b border-slate-100">
                  <td className="px-3 py-2">ほぼ運動しない</td>
                  <td className="px-3 py-2">1.2</td>
                  <td className="px-3 py-2">デスクワーク中心</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="px-3 py-2">軽い運動</td>
                  <td className="px-3 py-2">1.375</td>
                  <td className="px-3 py-2">週1〜3回の運動</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="px-3 py-2">中程度の運動</td>
                  <td className="px-3 py-2">1.55</td>
                  <td className="px-3 py-2">週3〜5回の運動</td>
                </tr>
                <tr>
                  <td className="px-3 py-2">激しい運動</td>
                  <td className="px-3 py-2">1.725</td>
                  <td className="px-3 py-2">週6〜7回・高強度</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            目標体重までの差分は、体脂肪1kgあたりおおよそ7,200kcalとして換算し、
            期間（週数）で割って1日あたりのカロリー差分を求めています。
            算出された目標カロリーが極端に低い場合は下限（1,100kcal）でクランプし、警告を表示します。
          </p>
        </section>

        <AdSlot slotId="pfc-article-mid" minHeight={90} />

        <section>
          <h2 className="text-xl font-bold text-[#0f3d5c]">
            PFCバランスの目安
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            タンパク質（P）・脂質（F）・炭水化物（C）はそれぞれ 4 / 9 / 4
            kcal/g でカロリー換算します。本ツールの3モードの考え方は次のとおりです。
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[360px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-3 py-2 font-semibold text-slate-800">モード</th>
                  <th className="px-3 py-2 font-semibold text-slate-800">方針</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr className="border-b border-slate-100 align-top">
                  <td className="px-3 py-2 font-medium text-slate-900">
                    高タンパク型
                  </td>
                  <td className="px-3 py-2">
                    体重×2.0gを目安にタンパク質を多め（カロリーの35%上限）。脂質は総カロリーの約25%。残りを炭水化物。
                  </td>
                </tr>
                <tr className="border-b border-slate-100 align-top">
                  <td className="px-3 py-2 font-medium text-slate-900">
                    バランス型
                  </td>
                  <td className="px-3 py-2">
                    体重×1.6g程度のタンパク質。脂質約25%。残りを炭水化物に配分。
                  </td>
                </tr>
                <tr className="align-top">
                  <td className="px-3 py-2 font-medium text-slate-900">
                    低糖質型
                  </td>
                  <td className="px-3 py-2">
                    炭水化物を総カロリーの約15%に抑え、タンパク質は体重×1.8g、残りを脂質で補填。
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            体脂肪率が未入力の場合は、BMIと年齢から簡易推定した値を使用します（男性:
            1.20×BMI + 0.23×年齢 − 16.2 / 女性: 1.20×BMI + 0.23×年齢 −
            5.4、8〜50%にクランプ）。実測値がある場合は入力すると精度が上がります。
          </p>
        </section>

        <section id="health-disclaimer">
          <h2 className="text-xl font-bold text-[#0f3d5c]">健康上の免責事項</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            {siteConfig.name}
            が提供する計算結果は、一般的な計算式に基づく参考情報です。個人の体質・既往歴・服薬状況・競技レベルなどは考慮していません。
            極端な減量・増量、極端な低カロリー食は健康を害する可能性があります。
            疾病の診断・治療や個別の栄養指導が必要な場合は、医師・管理栄養士などの専門家にご相談ください。
            本ツールの利用により生じたいかなる結果についても、運営者は責任を負いません。
          </p>
        </section>
      </article>
    </div>
  );
}
