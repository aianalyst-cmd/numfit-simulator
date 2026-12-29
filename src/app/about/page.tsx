import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "運営者情報・免責事項 | FitCalc" },
  description: "FitCalc（Butterfly Effect App）の運営目的、計算の前提、著作権、免責事項をご案内します。",
  alternates: { canonical: `${siteConfig.url}/about` },
  openGraph: {
    title: "運営者情報・免責事項 | FitCalc",
    description: "FitCalc（Butterfly Effect App）の運営目的、計算の前提、著作権、免責事項をご案内します。",
    url: `${siteConfig.url}/about`,
  },
};

const a = "text-emerald-700 underline underline-offset-4 break-all dark:text-emerald-400";

function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-10 scroll-mt-20 space-y-3">
      <h2 className="border-b border-slate-200 pb-2 text-lg font-bold dark:border-slate-700">{title}</h2>
      {children}
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 leading-8">
      <h1 className="text-2xl font-bold">運営者情報・免責事項</h1>
      <p>サイトの目的とご利用にあたっての注意事項</p>

      <Section title="サイト名">
        <p>FitCalc（Butterfly Effect App）<br />体組成と目標体重から、カロリーとPFCバランスを試算できる無料シミュレーター</p>
      </Section>

      <Section title="運営目的">
        <p>減量や増量を考えるときの目安として、基礎代謝量（BMR）、1日の総消費カロリー（TDEE）、PFCバランス、体重推移を、登録なしで手軽に確認できるツールを目指しています。</p>
      </Section>

      <Section title="開発背景">
        <p>当サイトは、プログラミングを学ぶ大学生が個人開発として運営しています。複数の計算を自分で行う手間を減らし、数値の関係を画面で見て理解できるようにすることを目的に開発しました。医療や栄養の専門家として助言するサイトではありません。</p>
      </Section>

      <Section title="情報の正確性と検証ルール">
        <p>一般に公開されている計算式をもとに実装し、誤りや改善点が見つかった場合は順次修正します。表示される数値はすべて推定値です。</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>BMR：Mifflin-St Jeor式<br />男性：10×体重(kg)＋6.25×身長(cm)−5×年齢＋5<br />女性：10×体重(kg)＋6.25×身長(cm)−5×年齢−161</li>
          <li>TDEE：BMR × 活動量に応じた活動係数</li>
          <li>PFC：高タンパク・バランス・低糖質の3モード。たんぱく質と炭水化物は1gあたり4kcal、脂質は9kcalで換算</li>
          <li>体重推移：摂取と消費のカロリー差から単純化して推定</li>
        </ul>
        <p>成人を想定した推定式のため、筋肉量、体調、生活習慣などの個人差は反映しきれません。実際の体重の変化は試算と異なる場合があります。</p>
      </Section>

      <Section title="運営者">
        <p>運営：Butterfly Effect App<br />お問い合わせ：<Link href="/contact" className={a}>お問い合わせページ</Link>をご利用ください。</p>
      </Section>

      <Section title="開発者リンク">
        <p>X（旧Twitter）：<a href="https://x.com/b_effect_app" className={a} target="_blank" rel="noopener noreferrer">https://x.com/b_effect_app</a></p>
        <p>メインサイト：<a href="https://b-effect-app.com/" className={a}>図解でわかるAI活用図鑑</a></p>
      </Section>

      <Section title="著作権について">
        <p>当サイトの文章・構成・デザイン・ロゴ等の著作権は、特記なき限り当サイトまたは正当な権利者に帰属します。私的利用の範囲を超える無断の複製、転載、改変、商用利用はできません。引用する場合は、当サイト名と該当ページのURLを明示してください。</p>
      </Section>

      <Section id="disclaimer" title="免責事項">
        <ul className="list-disc space-y-2 pl-5">
          <li>当サイトは一般的な参考情報を提供するもので、医療行為、診断、栄養指導、治療を目的としていません。</li>
          <li>18歳未満の方、妊娠中・授乳中の方、持病や治療中の症状がある方、食事や体重に強い不安がある方は、試算結果をもとに食事を変える前に、医師や管理栄養士にご相談ください。</li>
          <li>体調に異変を感じた場合は、食事制限や運動を中止し、医療機関を受診してください。</li>
          <li>掲載内容や計算結果の正確性・最新性・完全性は保証しません。当サイトの利用により生じた損害について、当サイトおよび運営者は責任を負いません。</li>
          <li>リンク先の外部サイトの内容・安全性・プライバシー方針について、当サイトは責任を負いません。</li>
          <li>予告なくコンテンツの追加・修正・削除、サービスの停止・終了を行うことがあります。</li>
        </ul>
      </Section>

      <Section title="修正リクエストについて">
        <p>計算結果の不具合や誤字脱字のご指摘は歓迎します。該当箇所が分かる範囲で<Link href="/contact" className={a}>お問い合わせページ</Link>よりご連絡ください。</p>
      </Section>

      <p className="mt-10 text-sm">最終更新日：2026年12月29日</p>
    </div>
  );
}
