import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "お問い合わせ | FitCalc" },
  description: "FitCalc（Butterfly Effect App）へのご質問、不具合の報告、ご要望はこちらから。",
  alternates: { canonical: `${siteConfig.url}/contact` },
  openGraph: {
    title: "お問い合わせ | FitCalc",
    description: "FitCalc（Butterfly Effect App）へのご質問、不具合の報告、ご要望はこちらから。",
    url: `${siteConfig.url}/contact`,
  },
};

// 送信先を接続するときは、フォームサービス（Formspree等）のURLを設定する。
// 空のままなら入力欄と送信ボタンは無効になり、Xへの案内を表示する。
const FORM_ENDPOINT: string = "";

const a = "text-emerald-700 underline underline-offset-4 break-all dark:text-emerald-400";
const field =
  "mt-1 w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 focus:outline-2 focus:outline-emerald-600 dark:border-slate-600";

export default function ContactPage() {
  const connected = FORM_ENDPOINT !== "";

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 leading-8">
      <h1 className="text-2xl font-bold">お問い合わせ</h1>
      <p>ご質問・不具合の報告・ご要望などにお使いください</p>
      <p className="mt-4">※ 必須項目を入力のうえ送信してください。内容によっては返信までに数日お時間をいただく場合があります。</p>
      <p className="mt-2">個別の医療相談、体重や食事の指導には対応できません。体調に不安がある場合は、医療機関にご相談ください。</p>

      {!connected && (
        <p role="status" className="mt-6 rounded-md border border-amber-500 p-4">
          現在、フォームは準備中のため送信できません。お手数ですが、X（
          <a href="https://x.com/b_effect_app" className={a} target="_blank" rel="noopener noreferrer">@b_effect_app</a>
          ）からご連絡ください。
        </p>
      )}

      <form action={connected ? FORM_ENDPOINT : undefined} method="post" className="mt-6">
        <fieldset disabled={!connected} className="space-y-5 disabled:opacity-60">
          <label className="block">
            お名前 *
            <input name="name" type="text" required maxLength={100} autoComplete="name" className={field} />
          </label>
          <label className="block">
            メールアドレス *
            <input name="email" type="email" required maxLength={254} autoComplete="email" className={field} />
          </label>
          <label className="block">
            お問い合わせ内容 *
            <textarea name="message" required maxLength={3000} rows={6} className={field} />
          </label>
          <button type="submit" className="rounded-md bg-emerald-700 px-6 py-3 font-bold text-white hover:bg-emerald-800 disabled:cursor-not-allowed">
            送信する
          </button>
        </fieldset>
      </form>

      <p className="mt-6 text-sm">
        入力いただいた情報の取り扱いは<Link href="/privacy" className={a}>プライバシーポリシー</Link>をご確認ください。
      </p>
    </div>
  );
}
