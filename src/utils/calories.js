// BMR / TDEE logic using the Mifflin-St Jeor equation.
export const ACTIVITY_LEVELS = [
  { key: "sedentary", multiplier: 1.2 },
  { key: "light", multiplier: 1.375 },
  { key: "moderate", multiplier: 1.55 },
  { key: "very", multiplier: 1.725 },
];

export function calculateBMR({ gender, weight, height, age }) {
  const base = 10 * weight + 6.25 * height - 5 * age;
  return Math.round(gender === "male" ? base + 5 : base - 161);
}

export function calculateTDEE(bmr, multiplier) {
  return Math.round(bmr * multiplier);
}

/**
 * Gentle, non-extreme calorie reference points.
 * Never goes below commonly cited minimum intake floors.
 */
export function getGoalCalories(tdee, gender) {
  const floor = gender === "male" ? 1500 : 1200;
  return {
    lose: Math.max(floor, tdee - 250),
    maintain: tdee,
    gain: tdee + 250,
  };
}
