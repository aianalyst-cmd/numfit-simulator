export type Sex = "male" | "female";
export type ActivityLevel = "sedentary" | "light" | "moderate" | "active";
export type PfcMode = "balanced" | "high_protein" | "low_carb";

export interface SimulationInput {
  sex: Sex;
  age: number;
  heightCm: number;
  currentWeightKg: number;
  bodyFatPct: number | null;
  activityLevel: ActivityLevel;
  targetWeightKg: number;
  weeks: number;
  pfcMode: PfcMode;
}

export interface WeeklyProjectionPoint {
  week: number;
  weightKg: number;
}

export interface SimulationResult {
  bmr: number;
  tdee: number;
  weightDiff: number;
  weeklyChangeKg: number;
  dailyCalorieDelta: number;
  rawTargetKcal: number;
  targetKcal: number;
  warning: string | null;
  effectiveBodyFatPct: number;
  isEstimatedBodyFat: boolean;
  lbm: number;
  proteinG: number;
  fatG: number;
  carbG: number;
  proteinPct: number;
  fatPct: number;
  carbPct: number;
  weeklyProjection: WeeklyProjectionPoint[];
}

export const DEFAULT_INPUT: SimulationInput = {
  sex: "male",
  age: 22,
  heightCm: 170,
  currentWeightKg: 65,
  bodyFatPct: null,
  activityLevel: "light",
  targetWeightKg: 60,
  weeks: 12,
  pfcMode: "high_protein",
};

export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
};

export const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: "ほぼ運動しない",
  light: "軽い運動（週1〜3回）",
  moderate: "中程度の運動（週3〜5回）",
  active: "激しい運動（週6〜7回）",
};

export const PFC_MODE_LABELS: Record<PfcMode, string> = {
  balanced: "バランス型",
  high_protein: "高タンパク型",
  low_carb: "低糖質型",
};

function toFiniteNumber(value: unknown, fallback: number): number {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function estimateBodyFatPct(
  sex: Sex,
  bmi: number,
  age: number,
): number {
  const estimated =
    sex === "male"
      ? 1.2 * bmi + 0.23 * age - 16.2
      : 1.2 * bmi + 0.23 * age - 5.4;
  return clamp(estimated, 8, 50);
}

export function calculateSimulation(
  rawInput: Partial<SimulationInput> | SimulationInput,
): SimulationResult {
  const sex: Sex = rawInput.sex === "female" ? "female" : "male";
  const age = Math.max(1, toFiniteNumber(rawInput.age, DEFAULT_INPUT.age));
  const heightCm = Math.max(
    1,
    toFiniteNumber(rawInput.heightCm, DEFAULT_INPUT.heightCm),
  );
  const currentWeightKg = Math.max(
    1,
    toFiniteNumber(rawInput.currentWeightKg, DEFAULT_INPUT.currentWeightKg),
  );
  const targetWeightKg = Math.max(
    1,
    toFiniteNumber(rawInput.targetWeightKg, DEFAULT_INPUT.targetWeightKg),
  );
  const weeks = Math.max(
    1,
    Math.round(toFiniteNumber(rawInput.weeks, DEFAULT_INPUT.weeks)),
  );

  const activityLevel: ActivityLevel =
    rawInput.activityLevel && rawInput.activityLevel in ACTIVITY_MULTIPLIERS
      ? rawInput.activityLevel
      : DEFAULT_INPUT.activityLevel;

  const pfcMode: PfcMode =
    rawInput.pfcMode === "balanced" ||
    rawInput.pfcMode === "high_protein" ||
    rawInput.pfcMode === "low_carb"
      ? rawInput.pfcMode
      : DEFAULT_INPUT.pfcMode;

  const heightM = heightCm / 100;
  const bmi = currentWeightKg / (heightM * heightM);

  let isEstimatedBodyFat = false;
  let effectiveBodyFatPct: number;

  if (
    rawInput.bodyFatPct === null ||
    rawInput.bodyFatPct === undefined ||
    !Number.isFinite(rawInput.bodyFatPct)
  ) {
    effectiveBodyFatPct = estimateBodyFatPct(sex, bmi, age);
    isEstimatedBodyFat = true;
  } else {
    effectiveBodyFatPct = clamp(rawInput.bodyFatPct, 1, 70);
  }

  const bmr =
    sex === "male"
      ? 10 * currentWeightKg + 6.25 * heightCm - 5 * age + 5
      : 10 * currentWeightKg + 6.25 * heightCm - 5 * age - 161;

  const tdee = bmr * ACTIVITY_MULTIPLIERS[activityLevel];
  const weightDiff = targetWeightKg - currentWeightKg;
  const weeklyChangeKg = weightDiff / weeks;
  const dailyCalorieDelta = (weightDiff * 7200) / (weeks * 7);
  const rawTargetKcal = tdee + dailyCalorieDelta;
  const targetKcal = Math.max(1100, Math.round(rawTargetKcal));

  let warning: string | null = null;
  if (rawTargetKcal < 1200 || weeklyChangeKg < -1.0) {
    warning =
      "減量ペースが速すぎる可能性があります。目標カロリーが低すぎるか、週間の体重減少が1kgを超えています。体調を優先し、期間を延ばすか目標を見直してください。";
  } else if (weeklyChangeKg > 0.5) {
    warning =
      "増量ペースが速すぎる可能性があります。週間の体重増加が0.5kgを超えています。脂肪の付きすぎを避けるため、期間を延ばすか目標を見直してください。";
  }

  const lbm = currentWeightKg * (1 - effectiveBodyFatPct / 100);

  let proteinG: number;
  let fatG: number;
  let carbG: number;

  if (pfcMode === "high_protein") {
    const uncappedProtein = Math.round(currentWeightKg * 2.0);
    const maxProteinByCal = Math.round((targetKcal * 0.35) / 4);
    proteinG = Math.min(uncappedProtein, maxProteinByCal);
    fatG = Math.round((targetKcal * 0.25) / 9);
    carbG = Math.max(20, Math.round((targetKcal - proteinG * 4 - fatG * 9) / 4));
  } else if (pfcMode === "balanced") {
    proteinG = Math.round(currentWeightKg * 1.6);
    fatG = Math.round((targetKcal * 0.25) / 9);
    carbG = Math.max(20, Math.round((targetKcal - proteinG * 4 - fatG * 9) / 4));
  } else {
    carbG = Math.round((targetKcal * 0.15) / 4);
    proteinG = Math.round(currentWeightKg * 1.8);
    fatG = Math.max(15, Math.round((targetKcal - proteinG * 4 - carbG * 4) / 9));
  }

  const proteinKcal = proteinG * 4;
  const fatKcal = fatG * 9;
  const carbKcal = carbG * 4;
  const totalMacroKcal = proteinKcal + fatKcal + carbKcal || 1;

  const proteinPct = Math.round((proteinKcal / totalMacroKcal) * 100);
  const fatPct = Math.round((fatKcal / totalMacroKcal) * 100);
  const carbPct = Math.max(0, 100 - proteinPct - fatPct);

  const weeklyProjection: WeeklyProjectionPoint[] = [];
  for (let week = 0; week <= weeks; week += 1) {
    const weightKg =
      currentWeightKg + (weightDiff * week) / weeks;
    weeklyProjection.push({
      week,
      weightKg: Math.round(weightKg * 10) / 10,
    });
  }

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    weightDiff: Math.round(weightDiff * 10) / 10,
    weeklyChangeKg: Math.round(weeklyChangeKg * 100) / 100,
    dailyCalorieDelta: Math.round(dailyCalorieDelta),
    rawTargetKcal,
    targetKcal,
    warning,
    effectiveBodyFatPct: Math.round(effectiveBodyFatPct * 10) / 10,
    isEstimatedBodyFat,
    lbm: Math.round(lbm * 10) / 10,
    proteinG,
    fatG,
    carbG,
    proteinPct,
    fatPct,
    carbPct,
    weeklyProjection,
  };
}
