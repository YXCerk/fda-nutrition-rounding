# fda-nutrition-rounding

Zero-dependency JavaScript/TypeScript utilities implementing **U.S. FDA 21 CFR 101.9** Nutrition Facts rounding rules and **2020 Daily Values (`%DV`)** for adults and children ≥ 4 years.

Extracted from and used in production by **[FDALabel (fdanutritionlabel.com)](https://fdanutritionlabel.com/)** — an independent browser-based FDA 21 CFR 101.9 Food & 21 CFR 101.36 Supplement Facts label generator (not affiliated with the US FDA or FDA NCTR drug labeling databases) with baking moisture loss, 50-state cottage food disclaimers, live-text Illustrator SVG export, and Avery/thermal roll printing. Test every rounding boundary interactively on the [FDA Rounding Rules Chart & Tester](https://fdanutritionlabel.com/guides/fda-rounding-rules/).

## Quick start

Copy `index.js` (and `index.d.ts` for TypeScript), or install directly from GitHub:

```bash
npm install github:YXCerk/fda-nutrition-rounding
```

```js
import { roundNutritionPanel, formatFdaServings } from 'fda-nutrition-rounding';

const servings = formatFdaServings(8.4); // "about 8"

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

console.log(panel.calories);    // { num: 230, display: '230' }
console.log(panel.cholesterol); // { num: 5, display: 'less than 5mg', dv: 2 }
console.log(panel.fiber);       // { num: 1, display: 'less than 1g', dv: 4 }
console.log(panel.addedSugars); // { num: 10, display: '10g', dv: 20 }
```

## Implemented rounding increments

| Nutrient | Rule | Reference |
| --- | --- | --- |
| **Calories** | `< 5` → `0`; `5–50` → nearest `5`; `> 50` → nearest `10` | 21 CFR 101.9(c)(1) |
| **Total / Saturated / Trans Fat** | `< 0.5 g` → `0`; `0.5 to < 5 g` → nearest `0.5 g`; `≥ 5 g` → nearest `1 g` | 21 CFR 101.9(c)(2) |
| **Cholesterol** | `< 2 mg` → `0mg`; `2–5 mg` → `"less than 5mg"`; `> 5 mg` → nearest `5 mg` | 21 CFR 101.9(c)(3) |
| **Sodium** | `< 5 mg` → `0`; `5–140 mg` → nearest `5 mg`; `> 140 mg` → nearest `10 mg` | 21 CFR 101.9(c)(4) |
| **Carbs / Fiber / Sugars / Added Sugars / Protein** | `< 0.5 g` → `0g`; `0.5 to < 1 g` → `"less than 1g"`; `≥ 1 g` → nearest `1 g` | 21 CFR 101.9(c)(6)–(7) |
| **Vitamin D (`mcg`)** | `< 0.1` → `0`; `≥ 0.1` → nearest `0.1` | FDA Nov 2018 Q&A Guidance |
| **Iron (`mg`)** | `< 0.1` → `0`; `≥ 0.1` → nearest `0.1` | FDA Nov 2018 Q&A Guidance |
| **Calcium & Potassium (`mg`)** | `< 5` → `0`; `≥ 5` → nearest `10` | FDA Nov 2018 Q&A Guidance |
| **Servings per container** | `< 2` → `"1"`; `2–5` → `"about "` nearest `0.5`; `> 5` → `"about "` nearest `1` | 21 CFR 101.9(b)(8) |

### Notes & edge cases
- Negative, `NaN`, `null`, and `undefined` inputs are clamped to `0`.
- `transFat` and `totalSugars` omit `dv` because the FDA defines no Daily Value for them.
- For `"less than 5mg"` cholesterol and `"less than 1g"` macros, `num` holds the upper declaration threshold (`5` or `1`) so downstream `%DV` calculations stay conservative; swap in your own `dailyValues` object for infants, toddlers (1–3 yr), or pregnant/lactating populations.
- `roundFdaCalciumOrPotassium` and `roundFdaVitaminD`/`roundFdaIron` follow FDA's quantitative amount rounding convention; depending on specific nutrient-content claims or lab assay tolerance (21 CFR 101.9(g)), confirm final packaging with a food-labeling specialist.

## API

- `FDA_DAILY_VALUES_2020` — Frozen map of 2020 DRV/RDI values (adults & children ≥ 4 yr).
- `roundFdaCalories(value)`
- `roundFdaFat(value)`
- `roundFdaCholesterol(value)`
- `roundFdaSodium(value)`
- `roundFdaMacroGram(value)`
- `roundFdaVitaminD(value)`
- `roundFdaCalciumOrPotassium(value)`
- `roundFdaIron(value)`
- `formatFdaServings(exactServings)`
- `computePercentDv(declaredAmount, dailyValue)`
- `roundNutritionPanel(raw, dailyValues?)`

## Tests

Uses the built-in Node.js test runner (Node 18+):

```bash
npm test
```

## License

MIT — see [LICENSE](./LICENSE). Not legal advice; verify regulated food labels against the current [eCFR 21 CFR 101.9](https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101/subpart-A/section-101.9).
