/**
 * fda-nutrition-rounding
 * Zero-dependency FDA 21 CFR 101.9 Nutrition Facts rounding rules and
 * 2020 Daily Values (%DV) for adults and children >= 4 years.
 *
 * Extracted from FDALabel (https://fdanutritionlabel.com).
 * MIT Licensed — verify regulated retail packaging against current eCFR 21 CFR 101.9.
 */

/**
 * 2020 FDA Daily Reference Values (DRV) and Reference Daily Intakes (RDI)
 * for adults and children 4 years of age and older (21 CFR 101.9(c)(8)(iv) & (c)(9)).
 */
export const FDA_DAILY_VALUES_2020 = Object.freeze({
  totalFat: 78,      // g
  satFat: 20,        // g
  cholesterol: 300,  // mg
  sodium: 2300,      // mg
  totalCarb: 275,    // g
  fiber: 28,         // g
  addedSugars: 50,   // g
  protein: 50,       // g
  vitaminD: 20,      // mcg
  calcium: 1300,     // mg
  iron: 18,          // mg
  potassium: 4700,   // mg
});

function sanitizeNonNegative(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/**
 * Calories — 21 CFR 101.9(c)(1)
 * < 5 -> 0; 5..50 -> nearest 5; > 50 -> nearest 10.
 */
export function roundFdaCalories(value) {
  const v = sanitizeNonNegative(value);
  if (v < 5) return 0;
  if (v <= 50) return Math.round(v / 5) * 5;
  return Math.round(v / 10) * 10;
}

/**
 * Total Fat, Saturated Fat, Trans Fat (g) — 21 CFR 101.9(c)(2)
 * < 0.5 -> 0; 0.5..<5 -> nearest 0.5; >= 5 -> nearest 1.
 */
export function roundFdaFat(value) {
  const v = sanitizeNonNegative(value);
  if (v < 0.5) return 0;
  if (v < 5) return Math.round(v * 2) / 2;
  return Math.round(v);
}

/**
 * Cholesterol (mg) — 21 CFR 101.9(c)(3)
 * < 2 -> 0mg; 2..5 -> "less than 5mg"; > 5 -> nearest 5mg.
 */
export function roundFdaCholesterol(value) {
  const v = sanitizeNonNegative(value);
  if (v < 2) return { num: 0, display: '0mg' };
  if (v <= 5) return { num: 5, display: 'less than 5mg' };
  const num = Math.round(v / 5) * 5;
  return { num, display: `${num}mg` };
}

/**
 * Sodium (mg) — 21 CFR 101.9(c)(4)
 * < 5 -> 0; 5..140 -> nearest 5; > 140 -> nearest 10.
 */
export function roundFdaSodium(value) {
  const v = sanitizeNonNegative(value);
  if (v < 5) return 0;
  if (v <= 140) return Math.round(v / 5) * 5;
  return Math.round(v / 10) * 10;
}

/**
 * Total Carbohydrate, Dietary Fiber, Total Sugars, Added Sugars, Protein (g)
 * 21 CFR 101.9(c)(6)-(7): < 0.5 -> 0g; 0.5..<1 -> "less than 1g"; >= 1 -> nearest 1g.
 */
export function roundFdaMacroGram(value) {
  const v = sanitizeNonNegative(value);
  if (v < 0.5) return { num: 0, display: '0g' };
  if (v < 1) return { num: 1, display: 'less than 1g' };
  const num = Math.round(v);
  return { num, display: `${num}g` };
}

/**
 * Vitamin D (mcg) — FDA Nov 2018 Quantitative Amounts Guidance
 * < 0.1 -> 0; >= 0.1 -> nearest 0.1 mcg.
 */
export function roundFdaVitaminD(value) {
  const v = sanitizeNonNegative(value);
  return v < 0.1 ? 0 : Math.round(v * 10) / 10;
}

/**
 * Calcium & Potassium (mg) — FDA Nov 2018 Quantitative Amounts Guidance
 * < 5 -> 0; >= 5 -> nearest 10 mg.
 */
export function roundFdaCalciumOrPotassium(value) {
  const v = sanitizeNonNegative(value);
  return v < 5 ? 0 : Math.round(v / 10) * 10;
}

/**
 * Iron (mg) — FDA Nov 2018 Quantitative Amounts Guidance
 * < 0.1 -> 0; >= 0.1 -> nearest 0.1 mg.
 */
export function roundFdaIron(value) {
  const v = sanitizeNonNegative(value);
  return v < 0.1 ? 0 : Math.round(v * 10) / 10;
}

/**
 * Servings per container text helper — 21 CFR 101.9(b)(8)
 * < 2 -> "1"; 2..5 -> nearest 0.5 prefixed with "about "; > 5 -> nearest whole prefixed with "about ".
 */
export function formatFdaServings(exactServings) {
  const v = sanitizeNonNegative(exactServings);
  if (v < 2) return '1';
  if (v <= 5) return `about ${Math.round(v * 2) / 2}`;
  return `about ${Math.round(v)}`;
}

/**
 * Calculates rounded whole-number % Daily Value from a declared quantitative amount.
 */
export function computePercentDv(declaredAmount, dailyValue) {
  const num = sanitizeNonNegative(declaredAmount);
  const dv = sanitizeNonNegative(dailyValue);
  if (!dv || num <= 0) return 0;
  return Math.round((num / dv) * 100);
}

/**
 * Rounds an entire raw per-serving nutrient object into FDA-declared values and %DV.
 */
export function roundNutritionPanel(raw = {}, dailyValues = FDA_DAILY_VALUES_2020) {
  const cal = roundFdaCalories(raw.calories);
  const totalFat = roundFdaFat(raw.totalFat);
  const satFat = roundFdaFat(raw.satFat);
  const transFat = roundFdaFat(raw.transFat);
  const cholesterol = roundFdaCholesterol(raw.cholesterol);
  const sodium = roundFdaSodium(raw.sodium);
  const totalCarb = roundFdaMacroGram(raw.totalCarb);
  const fiber = roundFdaMacroGram(raw.fiber);
  const totalSugars = roundFdaMacroGram(raw.totalSugars);
  const addedSugars = roundFdaMacroGram(raw.addedSugars);
  const protein = roundFdaMacroGram(raw.protein);
  const vitaminD = roundFdaVitaminD(raw.vitaminD);
  const calcium = roundFdaCalciumOrPotassium(raw.calcium);
  const iron = roundFdaIron(raw.iron);
  const potassium = roundFdaCalciumOrPotassium(raw.potassium);

  return {
    calories: { num: cal, display: String(cal) },
    totalFat: { num: totalFat, display: `${totalFat}g`, dv: computePercentDv(totalFat, dailyValues.totalFat) },
    satFat: { num: satFat, display: `${satFat}g`, dv: computePercentDv(satFat, dailyValues.satFat) },
    transFat: { num: transFat, display: `${transFat}g` },
    cholesterol: { num: cholesterol.num, display: cholesterol.display, dv: computePercentDv(cholesterol.num, dailyValues.cholesterol) },
    sodium: { num: sodium, display: `${sodium}mg`, dv: computePercentDv(sodium, dailyValues.sodium) },
    totalCarb: { num: totalCarb.num, display: totalCarb.display, dv: computePercentDv(totalCarb.num, dailyValues.totalCarb) },
    fiber: { num: fiber.num, display: fiber.display, dv: computePercentDv(fiber.num, dailyValues.fiber) },
    totalSugars: { num: totalSugars.num, display: totalSugars.display },
    addedSugars: { num: addedSugars.num, display: addedSugars.display, dv: computePercentDv(addedSugars.num, dailyValues.addedSugars) },
    protein: { num: protein.num, display: protein.display, dv: computePercentDv(protein.num, dailyValues.protein) },
    vitaminD: { num: vitaminD, display: `${vitaminD}mcg`, dv: computePercentDv(vitaminD, dailyValues.vitaminD) },
    calcium: { num: calcium, display: `${calcium}mg`, dv: computePercentDv(calcium, dailyValues.calcium) },
    iron: { num: iron, display: `${iron}mg`, dv: computePercentDv(iron, dailyValues.iron) },
    potassium: { num: potassium, display: `${potassium}mg`, dv: computePercentDv(potassium, dailyValues.potassium) },
  };
}
