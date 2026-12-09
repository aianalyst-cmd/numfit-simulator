import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <p className="text-lg font-bold text-[#0f3d5c]">{siteConfig.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">サイト情報</p>
            <ul className="mt-3 space-y-2">
              {siteConfig.footerLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 transition-colors hover:text-[#0d9488]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-500">
          <p>
            © 2026 {siteConfig.name}. All rights reserved.
          </p>
          <p className="mt-1">
            本サイトの情報は一般的な参考情報であり、医療行為・栄養指導の代替ではありません。
          </p>
        </div>
      </div>
    </footer>
  );
}
