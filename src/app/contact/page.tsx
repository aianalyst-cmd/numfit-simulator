import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: `${siteConfig.name}へのお問い合わせ方法です。`,
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  const mailto = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(`${siteConfig.name}へのお問い合わせ`)}`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-2xl font-bold text-[#0f3d5c] sm:text-3xl">
        お問い合わせ
      </h1>
      <p className="mt-2 text-slate-600">
        ご質問・ご要望・不具合報告などは以下よりご連絡ください。
      </p>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900">メールでのお問い合わせ</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
          現時点ではフォーム送信のバックエンドを設けていません。以下のメールアドレス宛にご連絡ください（プレースホルダー）。
        </p>
        <a
          href={mailto}
          className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#0d9488] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f766e]"
        >
          {siteConfig.contactEmail} にメールする
        </a>

        <ul className="mt-6 list-disc space-y-2 pl-5 text-sm text-slate-600">
          <li>返信まで数日いただく場合があります。</li>
          <li>医療・栄養に関する個別相談には対応できません。</li>
          <li>広告掲載・提携のご相談も上記メールまでお願いします。</li>
        </ul>
      </div>

      <p className="mt-8 text-sm text-slate-500">
        プライバシーの取扱いについては
        <a
          href="/privacy"
          className="text-[#0d9488] underline-offset-2 hover:underline"
        >
          プライバシーポリシー
        </a>
        をご覧ください。
      </p>
    </div>
  );
}
