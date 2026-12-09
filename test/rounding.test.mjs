import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FDA_DAILY_VALUES_2020,
  roundFdaCalories,
  roundFdaFat,
  roundFdaCholesterol,
  roundFdaSodium,
  roundFdaMacroGram,
  roundFdaVitaminD,
  roundFdaCalciumOrPotassium,
  roundFdaIron,
  formatFdaServings,
  computePercentDv,
  roundNutritionPanel,
} from '../index.js';

test('calories follow 21 CFR 101.9(c)(1) brackets', () => {
  assert.equal(roundFdaCalories(0), 0);
  assert.equal(roundFdaCalories(-12), 0);
  assert.equal(roundFdaCalories(NaN), 0);
  assert.equal(roundFdaCalories(4.9), 0);
  assert.equal(roundFdaCalories(5), 5);
  assert.equal(roundFdaCalories(27), 25);
  assert.equal(roundFdaCalories(28), 30);
  assert.equal(roundFdaCalories(50), 50);
  assert.equal(roundFdaCalories(54), 50);
  assert.equal(roundFdaCalories(55), 60);
  assert.equal(roundFdaCalories(226.4), 230);
});

test('fats follow 21 CFR 101.9(c)(2) brackets', () => {
  assert.equal(roundFdaFat(0.49), 0);
  assert.equal(roundFdaFat(0.5), 0.5);
  assert.equal(roundFdaFat(2.24), 2);
  assert.equal(roundFdaFat(2.26), 2.5);
  assert.equal(roundFdaFat(4.74), 4.5);
  assert.equal(roundFdaFat(4.76), 5);
  assert.equal(roundFdaFat(7.6), 8);
});

test('cholesterol handles 0mg, "less than 5mg", and nearest 5mg', () => {
  assert.deepEqual(roundFdaCholesterol(1.9), { num: 0, display: '0mg' });
  assert.deepEqual(roundFdaCholesterol(2), { num: 5, display: 'less than 5mg' });
  assert.deepEqual(roundFdaCholesterol(5), { num: 5, display: 'less than 5mg' });
  assert.deepEqual(roundFdaCholesterol(22.4), { num: 20, display: '20mg' });
  assert.deepEqual(roundFdaCholesterol(22.6), { num: 25, display: '25mg' });
});

test('sodium follows 21 CFR 101.9(c)(4) brackets', () => {
  assert.equal(roundFdaSodium(4.9), 0);
  assert.equal(roundFdaSodium(5), 5);
  assert.equal(roundFdaSodium(42), 40);
  assert.equal(roundFdaSodium(140), 140);
  assert.equal(roundFdaSodium(144), 140);
  assert.equal(roundFdaSodium(146), 150);
  assert.equal(roundFdaSodium(468), 470);
});

test('gram macros handle 0g, "less than 1g", and nearest 1g', () => {
  assert.deepEqual(roundFdaMacroGram(0.4), { num: 0, display: '0g' });
  assert.deepEqual(roundFdaMacroGram(0.5), { num: 1, display: 'less than 1g' });
  assert.deepEqual(roundFdaMacroGram(0.99), { num: 1, display: 'less than 1g' });
  assert.deepEqual(roundFdaMacroGram(1), { num: 1, display: '1g' });
  assert.deepEqual(roundFdaMacroGram(36.7), { num: 37, display: '37g' });
});

test('mandatory 2020 micronutrients follow quantitative rounding increments', () => {
  assert.equal(roundFdaVitaminD(0.09), 0);
  assert.equal(roundFdaVitaminD(1.96), 2);
  assert.equal(roundFdaIron(0.05), 0);
  assert.equal(roundFdaIron(1.44), 1.4);
  assert.equal(roundFdaCalciumOrPotassium(4.9), 0);
  assert.equal(roundFdaCalciumOrPotassium(5), 10);
  assert.equal(roundFdaCalciumOrPotassium(256), 260);
});

test('formatFdaServings follows 21 CFR 101.9(b)(8)', () => {
  assert.equal(formatFdaServings(1), '1');
  assert.equal(formatFdaServings(1.6), '1');
  assert.equal(formatFdaServings(2.3), 'about 2.5');
  assert.equal(formatFdaServings(4.8), 'about 5');
  assert.equal(formatFdaServings(8.4), 'about 8');
});

test('roundNutritionPanel returns complete declared values and 2020 %DV', () => {
  const panel = roundNutritionPanel({
    calories: 228,
    totalFat: 8.2,
    satFat: 1.1,
    transFat: 0.2,
    cholesterol: 3.4,
    sodium: 162,
    totalCarb: 36.8,
    fiber: 0.8,
    totalSugars: 12.1,
    addedSugars: 9.7,
    protein: 3.2,
    vitaminD: 2.04,
    calcium: 263,
    iron: 8.01,
    potassium: 238,
  });

  assert.equal(panel.calories.display, '230');
  assert.deepEqual(panel.totalFat, { num: 8, display: '8g', dv: 10 });
  assert.deepEqual(panel.satFat, { num: 1, display: '1g', dv: 5 });
  assert.deepEqual(panel.transFat, { num: 0, display: '0g' });
  assert.deepEqual(panel.cholesterol, { num: 5, display: 'less than 5mg', dv: 2 });
  assert.deepEqual(panel.sodium, { num: 160, display: '160mg', dv: 7 });
  assert.deepEqual(panel.totalCarb, { num: 37, display: '37g', dv: 13 });
  assert.deepEqual(panel.fiber, { num: 1, display: 'less than 1g', dv: 4 });
  assert.deepEqual(panel.totalSugars, { num: 12, display: '12g' });
  assert.deepEqual(panel.addedSugars, { num: 10, display: '10g', dv: 20 });
  assert.deepEqual(panel.protein, { num: 3, display: '3g', dv: 6 });
  assert.deepEqual(panel.vitaminD, { num: 2, display: '2mcg', dv: 10 });
  assert.deepEqual(panel.calcium, { num: 260, display: '260mg', dv: 20 });
  assert.deepEqual(panel.iron, { num: 8, display: '8mg', dv: 44 });
  assert.deepEqual(panel.potassium, { num: 240, display: '240mg', dv: 5 });
  assert.equal(computePercentDv(78, FDA_DAILY_VALUES_2020.totalFat), 100);
});
