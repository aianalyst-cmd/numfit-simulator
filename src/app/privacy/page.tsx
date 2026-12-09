import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: `${siteConfig.name}のプライバシーポリシーです。`,
  alternates: {
    canonical: `${siteConfig.url}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-2xl font-bold text-[#0f3d5c] sm:text-3xl">
        プライバシーポリシー
      </h1>
      <p className="mt-2 text-sm text-slate-500">最終更新日: 2026年3月9日</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
        <section>
          <h2 className="text-lg font-bold text-slate-900">1. 基本方針</h2>
          <p className="mt-2">
            {siteConfig.name}
            （以下「当サイト」）は、利用者のプライバシーを尊重し、個人情報の取扱いについて以下のとおり定めます。
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">
            2. 収集する情報
          </h2>
          <p className="mt-2">
            当サイトのPFCシミュレーター等の入力データ（体重・身長など）は、ブラウザの
            localStorage にのみ保存され、サーバーへ送信・保存しません。
          </p>
          <p className="mt-2">
            お問い合わせフォームを利用する場合、氏名・メールアドレス・問い合わせ内容を取得することがあります（プレースホルダー実装時はメールリンク経由）。
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">
            3. アクセス解析・広告
          </h2>
          <p className="mt-2">
            今後、Google Analytics 等のアクセス解析ツールや Google AdSense
            等の広告配信サービスを導入する場合があります。これらは Cookie
            等を利用して匿名のトラフィックデータを収集することがあります。
          </p>
          <p className="mt-2">
            広告配信事業者が利用者の興味に応じた広告を表示するために Cookie
            を使用する場合があります。詳細は各サービスのポリシーをご確認ください。
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">
            4. 第三者への提供
          </h2>
          <p className="mt-2">
            法令に基づく場合を除き、利用者の同意なく個人情報を第三者に提供しません。
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900">5. お問い合わせ</h2>
          <p className="mt-2">
            本ポリシーに関するお問い合わせは、
            <Link
              href="/contact"
              className="text-[#0d9488] underline-offset-2 hover:underline"
            >
              お問い合わせページ
            </Link>
            または {siteConfig.contactEmail} までご連絡ください。
          </p>
        </section>
      </div>
    </div>
  );
}
