<<<<<<< HEAD
# Smart Health

> **Your Health, Your Journey.**

A bilingual (English / Persian) health and nutrition web app built with React. Users can calculate BMI, estimate daily calories, explore balanced meal ideas, track their weight, and view everything on a personal dashboard. Built as a university Web Design project and a Frontend Developer portfolio piece.

## Tech stack

React 19 · Vite · JavaScript (ES6+) · Tailwind CSS v4 · React Router DOM · Context API · Recharts · Lucide React · LocalStorage · bcryptjs

No backend, no TypeScript, no Bootstrap, no jQuery.

## Getting started

Requires Node.js 20.19+ (or 22+).

```bash
npm install
npm run dev        # development server (http://localhost:5173)
npm run build      # production build into /dist
npm run preview    # serve the production build locally
```

## Features

| Area               | What it does                                                                                                                                             |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home               | Hero, features, how it works, lifestyle tips, nutrition intro, footer                                                                                    |
| Auth               | Register / Login with validation, duplicate-email check, bcrypt-hashed passwords, persistent session, logout, protected routes                           |
| Dashboard          | Real saved data: BMI, weight, TDEE, goal, profile summary, weight chart, recent activity, empty state                                                    |
| BMI Calculator     | Validated inputs, colour scale, interpretation, save result. Adult categories only for age 20+; under 20 shows the value with a growth-chart explanation |
| Calorie Calculator | Mifflin-St Jeor BMR, activity multipliers, TDEE, gentle goal reference points (never below 1,200 / 1,500 kcal). Not shown for under 20                   |
| Nutrition Planner  | Weight loss / gain / maintenance plans with breakfast, lunch, dinner, snacks; selectable, saved goal                                                     |
| Weight Tracker     | Add (with date), delete, stats, Recharts line chart                                                                                                      |
| Profile            | Edit name, email, age, gender, height, goal; change password; clear health data; reset all demo data                                                     |
| Languages          | English (LTR) and Persian (RTL), saved in LocalStorage, `<html lang dir>` updated on switch, Vazirmatn font for Persian                                  |

## Formulas

- **BMI** = weight (kg) / height (m)². Categories (adults 20+): <18.5 underweight, 18.5–24.9 normal, 25–29.9 overweight, ≥30 obesity.
- **BMR (Mifflin-St Jeor)** — male: `10w + 6.25h − 5a + 5`; female: `10w + 6.25h − 5a − 161`.
- **TDEE** = BMR × activity multiplier (1.2 / 1.375 / 1.55 / 1.725).

## Project structure

```
src/
  components/   Navbar, Footer, Sidebar, StatCard, HealthCard, Button, InputField,
                ProtectedRoute, LanguageSwitcher, MealCard, WeightChart, BmiScale, ...
  pages/        Home, Login, Register, Dashboard, BMICalculator, CalorieCalculator,
                NutritionPlans, WeightTracker, Profile, About, NotFound
  context/      AuthContext, HealthContext, LanguageContext, ToastContext
  hooks/        useLocalStorage.js
  utils/        bmi.js, calories.js, validation.js, id.js   (pure logic, no UI)
  data/         meals.js, translations.js
  App.jsx  main.jsx  index.css
```

## How data is stored (LocalStorage keys)

| Key                | Content                                                                  |
| ------------------ | ------------------------------------------------------------------------ |
| `sh_users`         | Registered accounts (name, email, bcrypt hash)                           |
| `sh_session`       | ID of the logged-in user                                                 |
| `sh_data_<userId>` | That user's profile, BMI results, calorie results, weights, activity log |
| `sh_lang`          | `en` or `fa`                                                             |

Each user has a separate data key, so accounts on the same browser do not see each other's data. Missing, corrupted or wrongly shaped stored data falls back to safe defaults (`useLocalStorage` validates on read).

## Translations

All UI text lives in `src/data/translations.js`. Components call `t('section.key')`; placeholders like `{name}` are filled with `t('key', { name })`. Add a new key to **both** `en` and `fa`.

## Important security and privacy notes

- **This is a frontend-only educational demo, not production authentication.** Accounts and sessions live in the browser's LocalStorage. bcrypt hashing in the browser does not make it secure: anyone with access to the browser can read, copy or edit the stored data. A real product needs a server, secure sessions and a database.
- **Do not enter real sensitive medical information.** LocalStorage is not secure storage.
- **Not medical advice.** BMI and calorie values are estimates. Meal plans are general educational examples, not personalised prescriptions.

## Notes

- **Images** load from Unsplash URLs (`src/data/meals.js`, `src/pages/Home.jsx`). If one fails or you are offline, a mint placeholder is shown. To use your own, put files in `public/images/` and reference them as `/images/name.jpg`.
- **Deployment:** the app uses `BrowserRouter`, so configure your host to serve `index.html` for unknown paths (e.g. Netlify `_redirects`: `/* /index.html 200`).
- Google Fonts (Inter, Vazirmatn) are loaded in `index.html`; offline the app falls back to system fonts.

## Manual test checklist

1. Register, confirm you land on the dashboard with an empty state.
2. Save a BMI result and a calorie estimate; confirm they appear on the dashboard.
3. Try age 15 in the BMI calculator: no adult category should be shown.
4. Add and delete weight records; check the chart updates.
5. Pick a goal in Nutrition; confirm it shows on the dashboard.
6. Switch to Persian: layout flips to RTL and text is translated; reload to confirm it persists.
7. Log out, register a second account: it should not see the first account's data.
8. Resize to mobile width: navbar menu, pill tabs and forms should not overflow horizontally.
=======
# SmartHealth
>>>>>>> b158cc639cdb6fecfe191e320e80200701a246e1
