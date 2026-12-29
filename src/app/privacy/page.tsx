import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "プライバシーポリシー | FitCalc" },
  description: "FitCalcのプライバシーポリシーです。localStorage、アクセス解析、Cookie、広告の取り扱いを記載しています。",
  alternates: { canonical: `${siteConfig.url}/privacy` },
  openGraph: {
    title: "プライバシーポリシー | FitCalc",
    description: "FitCalcのプライバシーポリシーです。localStorage、アクセス解析、Cookie、広告の取り扱いを記載しています。",
    url: `${siteConfig.url}/privacy`,
  },
};

const a = "text-emerald-700 underline underline-offset-4 break-all dark:text-emerald-400";

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className={a} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10 space-y-3">
      <h2 className="border-b border-slate-200 pb-2 text-lg font-bold dark:border-slate-700">{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 leading-8">
      <h1 className="text-2xl font-bold">プライバシーポリシー</h1>
      <p className="mt-4">FitCalc（Butterfly Effect App）（以下「当サイト」）は、利用者のプライバシーを尊重し、情報を適切に取り扱います。</p>

      <Section title="1. 取得する情報">
        <p>シミュレーターの入力値（体組成や目標体重など）は、お使いのブラウザの localStorage に保存します。当サイトにはログイン機能や外部データベースがなく、入力値を運営者のサーバーに保存しません。</p>
        <p>お問い合わせの際は、お名前、メールアドレス、お問い合わせ内容を取得します。また、Cookie等により端末情報や閲覧ページなどの情報を取得することがあります。</p>
        <p>結果のコピーやXでの共有を利用者が操作した場合、その内容はコピー先やXに渡ります。共有前に内容をご確認ください。</p>
      </Section>

      <Section title="2. 利用目的">
        <ul className="list-disc space-y-1 pl-5">
          <li>入力値の復元と試算結果の表示（ブラウザ内での利用）</li>
          <li>お問い合わせへの回答および必要なご連絡</li>
          <li>アクセス解析、サービスと内容の改善</li>
          <li>不正利用の防止、安全管理</li>
        </ul>
      </Section>

      <Section title="3. 広告・アフィリエイトについて">
        <p>当サイトでは現在、Googleアドセンス等の第三者配信広告を掲載していません（アドセンスはメインサイト側で申請・運用する方針のため、当サイトでは保留しています）。</p>
        <p>今後、成果報酬型のアフィリエイト広告を導入する予定です。導入後は、広告事業者が成果の計測にCookie等を使うことがあり、広告を含むページにはその旨を表示します。</p>
        <p>Googleの広告に関する設定は<Ext href="https://adssettings.google.com/">Googleの広告設定ページ</Ext>で変更できます。第三者配信事業者のCookieは<Ext href="https://www.aboutads.info/">www.aboutads.info</Ext>で無効にできる場合があります。</p>
      </Section>

      <Section title="4. アクセス解析ツールについて">
        <p>当サイトは、利用状況の把握のためにGoogleタグマネージャーとGoogleアナリティクス4を利用しています。GoogleアナリティクスはCookie等を使ってデータを収集し、そのデータはGoogleに送信されます。取り扱いは<Ext href="https://policies.google.com/technologies/partner-sites?hl=ja">Googleの説明ページ</Ext>をご確認ください。</p>
        <p>計測を無効にするには、<Ext href="https://tools.google.com/dlpage/gaoptout?hl=ja">Googleアナリティクス オプトアウト アドオン</Ext>を利用できます。</p>
      </Section>

      <Section title="5. Cookie・localStorageの管理">
        <p>ブラウザの設定から、Cookieの拒否や削除ができます。保存された入力値は、ブラウザの「サイトデータ」を削除すると消去されます。無効にした場合、一部の機能が正しく動作しないことがあります。共用の端末では、利用後の削除をおすすめします。</p>
      </Section>

      <Section title="6. 第三者への提供">
        <p>法令に基づく場合やご本人の同意がある場合を除き、取得した個人情報を第三者に提供しません。なお、アクセス解析や広告などの外部サービス提供者が、サービス提供に必要な範囲で情報を取り扱うことがあります。</p>
      </Section>

      <Section title="7. 免責・改定">
        <p>リンク先の外部サイトで提供される情報・サービスについて、当サイトは責任を負いません。本ポリシーは必要に応じて改定し、当ページに掲載した時点から効力を生じます。</p>
      </Section>

      <Section title="8. お問い合わせ">
        <p>本ポリシーに関するお問い合わせは、<Link href="/contact" className={a}>お問い合わせページ</Link>よりご連絡ください。</p>
      </Section>

      <p className="mt-10 text-sm">制定日：2026年12月29日<br />最終更新日：2026年12月29日</p>
    </div>
  );
}
