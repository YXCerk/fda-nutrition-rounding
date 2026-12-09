export interface DailyValues {
  totalFat: number;
  satFat: number;
  cholesterol: number;
  sodium: number;
  totalCarb: number;
  fiber: number;
  addedSugars: number;
  protein: number;
  vitaminD: number;
  calcium: number;
  iron: number;
  potassium: number;
}

export interface RoundedQuantity {
  num: number;
  display: string;
}

export interface RoundedNutrientWithDv extends RoundedQuantity {
  dv: number;
}

export interface RawPerServingNutrients {
  /** Kilocalories (kcal) */
  calories?: number;
  /** Grams (g) */
  totalFat?: number;
  /** Grams (g) */
  satFat?: number;
  /** Grams (g) */
  transFat?: number;
  /** Milligrams (mg) */
  cholesterol?: number;
  /** Milligrams (mg) */
  sodium?: number;
  /** Grams (g) */
  totalCarb?: number;
  /** Grams (g) */
  fiber?: number;
  /** Grams (g) */
  totalSugars?: number;
  /** Grams (g) */
  addedSugars?: number;
  /** Grams (g) */
  protein?: number;
  /** Micrograms (mcg) */
  vitaminD?: number;
  /** Milligrams (mg) */
  calcium?: number;
  /** Milligrams (mg) */
  iron?: number;
  /** Milligrams (mg) */
  potassium?: number;
}

export interface RoundedNutritionPanel {
  calories: RoundedQuantity;
  totalFat: RoundedNutrientWithDv;
  satFat: RoundedNutrientWithDv;
  transFat: RoundedQuantity;
  cholesterol: RoundedNutrientWithDv;
  sodium: RoundedNutrientWithDv;
  totalCarb: RoundedNutrientWithDv;
  fiber: RoundedNutrientWithDv;
  totalSugars: RoundedQuantity;
  addedSugars: RoundedNutrientWithDv;
  protein: RoundedNutrientWithDv;
  vitaminD: RoundedNutrientWithDv;
  calcium: RoundedNutrientWithDv;
  iron: RoundedNutrientWithDv;
  potassium: RoundedNutrientWithDv;
}

export declare const FDA_DAILY_VALUES_2020: Readonly<DailyValues>;

export declare function roundFdaCalories(value: number): number;
export declare function roundFdaFat(value: number): number;
export declare function roundFdaCholesterol(value: number): RoundedQuantity;
export declare function roundFdaSodium(value: number): number;
export declare function roundFdaMacroGram(value: number): RoundedQuantity;
export declare function roundFdaVitaminD(value: number): number;
export declare function roundFdaCalciumOrPotassium(value: number): number;
export declare function roundFdaIron(value: number): number;
export declare function formatFdaServings(exactServings: number): string;
export declare function computePercentDv(declaredAmount: number, dailyValue: number): number;
export declare function roundNutritionPanel(
  raw?: RawPerServingNutrients,
  dailyValues?: DailyValues
): RoundedNutritionPanel;
