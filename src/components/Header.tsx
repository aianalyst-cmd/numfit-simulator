import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2 text-slate-900 transition-opacity hover:opacity-80"
        >
          <span
            aria-hidden
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f3d5c] text-sm font-bold text-white"
          >
            F
          </span>
          <span className="text-lg font-bold tracking-tight sm:text-xl">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="メインナビゲーション" className="hidden items-center gap-1 md:flex">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0f3d5c]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/tools/pfc-simulator"
          className="rounded-lg bg-[#0d9488] px-3 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0f766e] sm:px-4"
        >
          シミュレーター
        </Link>
      </div>
    </header>
  );
}
