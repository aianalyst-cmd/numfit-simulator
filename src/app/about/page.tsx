import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "運営者情報",
  description: `${siteConfig.name}の運営者情報・免責事項です。`,
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-2xl font-bold text-[#0f3d5c] sm:text-3xl">運営者情報</h1>
      <p className="mt-2 text-slate-600">
        AdSense申請および利用者への透明性確保のための基本情報です。
      </p>

      <dl className="mt-8 space-y-6 text-sm sm:text-base">
        <div>
          <dt className="font-semibold text-slate-900">サイト名</dt>
          <dd className="mt-1 text-slate-700">{siteConfig.name}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-900">サイトURL</dt>
          <dd className="mt-1 text-slate-700">
            <a
              href={siteConfig.url}
              className="text-[#0d9488] underline-offset-2 hover:underline"
            >
              {siteConfig.url}
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-900">運営者</dt>
          <dd className="mt-1 text-slate-700">
            （プレースホルダー）個人運営 / 氏名または屋号をここに記載
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-900">所在地</dt>
          <dd className="mt-1 text-slate-700">
            （プレースホルダー）都道府県・市区町村までを記載（番地は任意）
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-900">お問い合わせ</dt>
          <dd className="mt-1 text-slate-700">
            <Link
              href="/contact"
              className="text-[#0d9488] underline-offset-2 hover:underline"
            >
              お問い合わせフォーム
            </Link>
            {" / "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-[#0d9488] underline-offset-2 hover:underline"
            >
              {siteConfig.contactEmail}
            </a>
          </dd>
        </div>
      </dl>

      <section id="disclaimer" className="mt-12 scroll-mt-24">
        <h2 className="text-xl font-bold text-[#0f3d5c]">免責事項</h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
          <p>
            当サイトに掲載している情報・計算結果は、一般的な知識の提供および参考を目的としており、医療・栄養に関する専門的助言を構成するものではありません。
          </p>
          <p>
            計算式や係数は公開時点での一般的なモデルに基づきますが、科学的知見の更新や個人差により実際の数値と乖離する場合があります。
          </p>
          <p>
            当サイトの情報を利用したこと、または利用できなかったことによって生じるいかなる損害についても、運営者は一切の責任を負いません。
          </p>
          <p>
            外部リンク先の内容・サービスについては、各提供者の責任において運営されています。
          </p>
        </div>
      </section>
    </div>
  );
}
