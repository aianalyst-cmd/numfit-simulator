export const siteConfig = {
  name: "FitCalc",
  url: "https://fit-simulator.b-effect-app.com",
  description:
    "体組成・目標体重から1日の摂取カロリーとPFCバランスをシミュレートできる無料ツール集。BMR・TDEE計算に基づき、減量・増量の週間ペースを可視化します。",
  locale: "ja_JP",
  ogImage: "/og.png",
  contactEmail: "contact@b-effect-app.com",
  navigation: [
    { label: "ホーム", href: "/" },
    { label: "PFCシミュレーター", href: "/tools/pfc-simulator" },
    { label: "運営者情報", href: "/about" },
    { label: "お問い合わせ", href: "/contact" },
  ],
  footerLinks: [
    { label: "プライバシーポリシー", href: "/privacy" },
    { label: "運営者情報", href: "/about" },
    { label: "免責事項", href: "/about#disclaimer" },
    { label: "お問い合わせ", href: "/contact" },
  ],
  upcomingTools: [
    {
      id: "bmr-tdee",
      name: "BMR / TDEE計算機",
      description: "基礎代謝と1日の消費カロリーを素早く算出するシンプルな計算機です。",
      status: "coming_soon" as const,
    },
    {
      id: "meal-planner",
      name: "食事PFCプランナー",
      description: "目標PFCに合わせて食事メニューの目安を組むためのプランナーです。",
      status: "coming_soon" as const,
    },
    {
      id: "progress-tracker",
      name: "体重・体脂肪トラッカー",
      description: "週次の体重・体脂肪率の推移をローカルで記録・可視化するツールです。",
      status: "coming_soon" as const,
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
