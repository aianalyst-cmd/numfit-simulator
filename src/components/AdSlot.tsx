type AdSlotProps = {
  /** 広告枠の識別子（例: "result-bottom", "article-mid"） */
  slotId: string;
  /** CLS対策の最小高さ（px） */
  minHeight?: number;
  /** 本番で広告スクリプトを差し込むときに false にする想定 */
  showPlaceholder?: boolean;
  /** 追加のクラス名 */
  className?: string;
  /** 本番用の子要素（AdSense タグなど） */
  children?: React.ReactNode;
};

/**
 * Google AdSense / アフィリエイト差し込み用プレースホルダー。
 * 高さ固定で CLS を抑え、開発時は枠線とラベルを表示する。
 */
export default function AdSlot({
  slotId,
  minHeight = 90,
  showPlaceholder = process.env.NODE_ENV !== "production",
  className = "",
  children,
}: AdSlotProps) {
  return (
    <aside
      data-ad-slot={slotId}
      aria-label={`広告枠: ${slotId}`}
      className={`relative w-full overflow-hidden rounded-lg ${className}`}
      style={{ minHeight }}
    >
      {children ?? (
        showPlaceholder ? (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-1 border border-dashed border-slate-300 bg-slate-100/80 text-center"
            style={{ minHeight }}
          >
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Ad Slot
            </span>
            <span className="text-[11px] text-slate-400">{slotId}</span>
          </div>
        ) : (
          <div style={{ minHeight }} className="w-full" />
        )
      )}
    </aside>
  );
}
