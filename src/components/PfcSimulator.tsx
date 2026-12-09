"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ACTIVITY_LABELS,
  calculateSimulation,
  DEFAULT_INPUT,
  PFC_MODE_LABELS,
  type ActivityLevel,
  type PfcMode,
  type Sex,
  type SimulationInput,
} from "@/lib/pfcCalculator";
import { siteConfig } from "@/config/site";

const STORAGE_KEY = "fitcalc-pfc-simulator-v1";

function WeightChart({
  points,
  startWeight,
  targetWeight,
}: {
  points: { week: number; weightKg: number }[];
  startWeight: number;
  targetWeight: number;
}) {
  const width = 640;
  const height = 220;
  const padding = { top: 24, right: 20, bottom: 36, left: 44 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;

  const weights = points.map((p) => p.weightKg);
  const minW = Math.min(...weights, targetWeight, startWeight) - 1;
  const maxW = Math.max(...weights, targetWeight, startWeight) + 1;
  const maxWeek = Math.max(...points.map((p) => p.week), 1);
  const range = maxW - minW || 1;

  const x = (week: number) => padding.left + (week / maxWeek) * innerW;
  const y = (w: number) => padding.top + ((maxW - w) / range) * innerH;

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${x(p.week)} ${y(p.weightKg)}`)
    .join(" ");

  const yTicks = [maxW, (maxW + minW) / 2, minW];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full"
      role="img"
      aria-label="体重推移の予想グラフ"
    >
      <rect
        x={padding.left}
        y={padding.top}
        width={innerW}
        height={innerH}
        fill="#f8fafc"
        rx={4}
      />

      {yTicks.map((tick, i) => (
        <g key={i}>
          <line
            x1={padding.left}
            x2={padding.left + innerW}
            y1={y(tick)}
            y2={y(tick)}
            stroke="#e2e8f0"
            strokeDasharray="4 4"
          />
          <text
            x={padding.left - 8}
            y={y(tick) + 4}
            textAnchor="end"
            className="fill-slate-500"
            fontSize={11}
          >
            {tick.toFixed(1)}
          </text>
        </g>
      ))}

      <line
        x1={padding.left}
        x2={padding.left}
        y1={padding.top}
        y2={padding.top + innerH}
        stroke="#cbd5e1"
      />
      <line
        x1={padding.left}
        x2={padding.left + innerW}
        y1={padding.top + innerH}
        y2={padding.top + innerH}
        stroke="#cbd5e1"
      />

      <text
        x={x(0)}
        y={height - 10}
        textAnchor="start"
        className="fill-slate-500"
        fontSize={11}
      >
        開始 {startWeight}kg
      </text>
      <text
        x={x(maxWeek)}
        y={height - 10}
        textAnchor="end"
        className="fill-slate-500"
        fontSize={11}
      >
        目標 {targetWeight}kg（{maxWeek}週）
      </text>

      <path
        d={pathD}
        fill="none"
        stroke="#0d9488"
        strokeWidth={2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {points
        .filter((_, i) => i === 0 || i === points.length - 1 || i % Math.ceil(points.length / 6) === 0)
        .map((p) => (
          <circle
            key={p.week}
            cx={x(p.week)}
            cy={y(p.weightKg)}
            r={3.5}
            fill="#0f3d5c"
          />
        ))}
    </svg>
  );
}

function MacroBar({
  proteinPct,
  fatPct,
  carbPct,
}: {
  proteinPct: number;
  fatPct: number;
  carbPct: number;
}) {
  return (
    <div className="space-y-2">
      <div className="flex h-3 overflow-hidden rounded-full bg-slate-100">
        <div
          className="bg-[#0f3d5c] transition-all"
          style={{ width: `${proteinPct}%` }}
          title={`P ${proteinPct}%`}
        />
        <div
          className="bg-[#0d9488] transition-all"
          style={{ width: `${fatPct}%` }}
          title={`F ${fatPct}%`}
        />
        <div
          className="bg-[#38bdf8] transition-all"
          style={{ width: `${carbPct}%` }}
          title={`C ${carbPct}%`}
        />
      </div>
      <div className="flex flex-wrap gap-3 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#0f3d5c]" />P {proteinPct}%
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#0d9488]" />F {fatPct}%
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#38bdf8]" />C {carbPct}%
        </span>
      </div>
    </div>
  );
}

export default function PfcSimulator() {
  const [input, setInput] = useState<SimulationInput>(DEFAULT_INPUT);
  const [bodyFatText, setBodyFatText] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SimulationInput>;
        const next: SimulationInput = {
          ...DEFAULT_INPUT,
          ...parsed,
          bodyFatPct:
            parsed.bodyFatPct === null || parsed.bodyFatPct === undefined
              ? null
              : Number(parsed.bodyFatPct),
        };
        setInput(next);
        setBodyFatText(
          next.bodyFatPct === null || next.bodyFatPct === undefined
            ? ""
            : String(next.bodyFatPct),
        );
      }
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(input));
    } catch {
      // quota / private mode
    }
  }, [input, hydrated]);

  const result = useMemo(() => calculateSimulation(input), [input]);

  const paceBadge = useMemo(() => {
    const w = result.weeklyChangeKg;
    if (w < -1.0) {
      return { label: "減量ペース過多", className: "bg-amber-100 text-amber-800" };
    }
    if (w < -0.25) {
      return { label: "減量ペース適正", className: "bg-teal-100 text-teal-800" };
    }
    if (w <= 0.25) {
      return { label: "維持ペース", className: "bg-slate-100 text-slate-700" };
    }
    if (w <= 0.5) {
      return { label: "増量ペース適正", className: "bg-sky-100 text-sky-800" };
    }
    return { label: "増量ペース過多", className: "bg-amber-100 text-amber-800" };
  }, [result.weeklyChangeKg]);

  function updateField<K extends keyof SimulationInput>(
    key: K,
    value: SimulationInput[K],
  ) {
    setInput((prev) => ({ ...prev, [key]: value }));
  }

  function handleBodyFatChange(value: string) {
    setBodyFatText(value);
    if (value.trim() === "") {
      updateField("bodyFatPct", null);
      return;
    }
    const n = Number(value);
    if (Number.isFinite(n)) {
      updateField("bodyFatPct", n);
    }
  }

  function resetAll() {
    setInput(DEFAULT_INPUT);
    setBodyFatText("");
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setCopyStatus("idle");
  }

  function buildShareText() {
    const lines = [
      `【${siteConfig.name} PFCシミュレーター結果】`,
      `目標摂取カロリー: ${result.targetKcal} kcal/日`,
      `週間ペース: ${result.weeklyChangeKg > 0 ? "+" : ""}${result.weeklyChangeKg} kg/週`,
      `PFC: P ${result.proteinG}g / F ${result.fatG}g / C ${result.carbG}g`,
      `BMR ${result.bmr} / TDEE ${result.tdee}`,
      `${siteConfig.url}/tools/pfc-simulator`,
    ];
    return lines.join("\n");
  }

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(buildShareText());
      setCopyStatus("copied");
      setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      setCopyStatus("error");
      setTimeout(() => setCopyStatus("idle"), 2000);
    }
  }

  function shareOnX() {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(buildShareText())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 outline-none transition focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/30";

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#0f3d5c]">入力条件</h2>
            <p className="mt-1 text-sm text-slate-500">
              変更すると結果がリアルタイム更新されます。入力は端末内に保存されます。
            </p>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
          >
            リセット
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            性別
            <select
              className={inputClass}
              value={input.sex}
              onChange={(e) => updateField("sex", e.target.value as Sex)}
            >
              <option value="male">男性</option>
              <option value="female">女性</option>
            </select>
          </label>

          <label className="block text-sm font-medium text-slate-700">
            年齢
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={120}
              className={inputClass}
              value={input.age}
              onChange={(e) => updateField("age", Number(e.target.value))}
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            身長 (cm)
            <input
              type="number"
              inputMode="decimal"
              min={1}
              className={inputClass}
              value={input.heightCm}
              onChange={(e) => updateField("heightCm", Number(e.target.value))}
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            現在の体重 (kg)
            <input
              type="number"
              inputMode="decimal"
              min={1}
              step={0.1}
              className={inputClass}
              value={input.currentWeightKg}
              onChange={(e) =>
                updateField("currentWeightKg", Number(e.target.value))
              }
            />
          </label>

          <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
            体脂肪率 (%)
            <span className="ml-1 font-normal text-slate-400">任意・空欄で推定</span>
            <input
              type="number"
              inputMode="decimal"
              min={1}
              max={70}
              step={0.1}
              placeholder="未入力の場合はBMIから推定"
              className={inputClass}
              value={bodyFatText}
              onChange={(e) => handleBodyFatChange(e.target.value)}
            />
          </label>

          <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
            活動レベル
            <select
              className={inputClass}
              value={input.activityLevel}
              onChange={(e) =>
                updateField("activityLevel", e.target.value as ActivityLevel)
              }
            >
              {(Object.keys(ACTIVITY_LABELS) as ActivityLevel[]).map((key) => (
                <option key={key} value={key}>
                  {ACTIVITY_LABELS[key]}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium text-slate-700">
            目標体重 (kg)
            <input
              type="number"
              inputMode="decimal"
              min={1}
              step={0.1}
              className={inputClass}
              value={input.targetWeightKg}
              onChange={(e) =>
                updateField("targetWeightKg", Number(e.target.value))
              }
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            期間 (週)
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={104}
              className={inputClass}
              value={input.weeks}
              onChange={(e) => updateField("weeks", Number(e.target.value))}
            />
          </label>

          <fieldset className="sm:col-span-2">
            <legend className="text-sm font-medium text-slate-700">
              PFCモード
            </legend>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {(Object.keys(PFC_MODE_LABELS) as PfcMode[]).map((mode) => (
                <label
                  key={mode}
                  className={`flex cursor-pointer items-center justify-center rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                    input.pfcMode === mode
                      ? "border-[#0d9488] bg-teal-50 text-[#0f766e]"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="pfcMode"
                    value={mode}
                    checked={input.pfcMode === mode}
                    onChange={() => updateField("pfcMode", mode)}
                    className="sr-only"
                  />
                  {PFC_MODE_LABELS[mode]}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[#0f3d5c]">計算結果</h2>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${paceBadge.className}`}
          >
            {paceBadge.label}
          </span>
        </div>

        <div className="mt-5 rounded-xl bg-gradient-to-br from-[#0f3d5c] to-[#0d9488] p-5 text-white">
          <p className="text-sm font-medium text-white/80">1日の目標摂取カロリー</p>
          <p className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl">
            {result.targetKcal}
            <span className="ml-1 text-lg font-semibold text-white/80">kcal</span>
          </p>
          <p className="mt-2 text-sm text-white/75">
            週間ペース{" "}
            <span className="font-semibold text-white">
              {result.weeklyChangeKg > 0 ? "+" : ""}
              {result.weeklyChangeKg} kg/週
            </span>
            {" ・ "}
            差分 {result.dailyCalorieDelta > 0 ? "+" : ""}
            {result.dailyCalorieDelta} kcal/日
          </p>
        </div>

        {result.warning && (
          <div
            role="alert"
            className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-900"
          >
            {result.warning}
          </div>
        )}

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">BMR</p>
            <p className="mt-0.5 text-lg font-bold text-slate-900">
              {result.bmr}
              <span className="text-xs font-medium text-slate-500"> kcal</span>
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">TDEE</p>
            <p className="mt-0.5 text-lg font-bold text-slate-900">
              {result.tdee}
              <span className="text-xs font-medium text-slate-500"> kcal</span>
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">
              体脂肪率{result.isEstimatedBodyFat ? "（推定）" : ""}
            </p>
            <p className="mt-0.5 text-lg font-bold text-slate-900">
              {result.effectiveBodyFatPct}
              <span className="text-xs font-medium text-slate-500"> %</span>
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-500">除脂肪体重</p>
            <p className="mt-0.5 text-lg font-bold text-slate-900">
              {result.lbm}
              <span className="text-xs font-medium text-slate-500"> kg</span>
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold text-slate-800">PFCバランス</h3>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-slate-100 p-3 text-center">
              <p className="text-xs font-medium text-slate-500">タンパク質</p>
              <p className="mt-1 text-xl font-bold text-[#0f3d5c]">
                {result.proteinG}
                <span className="text-xs font-medium"> g</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-100 p-3 text-center">
              <p className="text-xs font-medium text-slate-500">脂質</p>
              <p className="mt-1 text-xl font-bold text-[#0d9488]">
                {result.fatG}
                <span className="text-xs font-medium"> g</span>
              </p>
            </div>
            <div className="rounded-lg border border-slate-100 p-3 text-center">
              <p className="text-xs font-medium text-slate-500">炭水化物</p>
              <p className="mt-1 text-xl font-bold text-sky-500">
                {result.carbG}
                <span className="text-xs font-medium"> g</span>
              </p>
            </div>
          </div>
          <div className="mt-3">
            <MacroBar
              proteinPct={result.proteinPct}
              fatPct={result.fatPct}
              carbPct={result.carbPct}
            />
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold text-slate-800">
            予想体重推移（線形）
          </h3>
          <div className="mt-2">
            <WeightChart
              points={result.weeklyProjection}
              startWeight={input.currentWeightKg}
              targetWeight={input.targetWeightKg}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={copyResult}
            className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {copyStatus === "copied"
              ? "コピーしました"
              : copyStatus === "error"
                ? "コピーに失敗"
                : "結果をコピー"}
          </button>
          <button
            type="button"
            onClick={shareOnX}
            className="flex-1 rounded-lg bg-[#0f3d5c] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0a2f47]"
          >
            Xでシェア
          </button>
        </div>
      </section>
    </div>
  );
}
