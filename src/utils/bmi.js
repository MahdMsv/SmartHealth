// BMI calculation logic (kept separate from the UI).
export const ADULT_AGE = 20;

/** BMI = weight (kg) / height (m)^2, rounded to 1 decimal. */
export function calculateBMI(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

/**
 * Adult categories apply only to ages 20+.
 * Returns null for younger users (growth charts are required instead).
 */
export function getBMICategory(bmi, age) {
  if (age < ADULT_AGE) return null;
  if (bmi < 18.5) return "underweight";
  if (bmi < 25) return "normal";
  if (bmi < 30) return "overweight";
  return "obesity";
}

export const BMI_COLORS = {
  underweight: "#3b82f6",
  normal: "#2e9d69",
  overweight: "#f59e0b",
  obesity: "#ef4444",
};

// The visual scale covers BMI 15 to 40.
export const BMI_SCALE = { min: 15, max: 40 };

export function bmiToPercent(bmi) {
  const { min, max } = BMI_SCALE;
  return Math.min(100, Math.max(0, ((bmi - min) / (max - min)) * 100));
}
