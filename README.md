<p align="center"><img src="./icon.svg" width="88" alt="Forge logo" /></p>

<h1 align="center">Forge</h1>

<p align="center"><b>Personalised strength plans, smart targets and progress tracking, in a phone app that works offline.</b></p>

<p align="center"><a href="#english">English</a> · <a href="#hebrew">עברית</a> · <a href="#screens">Screens</a> · <a href="#features">Features</a> · <a href="#architecture">Architecture</a></p>

<p align="center"><a href="https://forge-fitness-beryl-xi.vercel.app">Open Forge</a>, then use <b>Add to Home Screen</b> in Safari or Chrome to install it.</p>

---

<a id="english"></a>

## English

Forge is a gym and workout tracker for the phone. Answer a few questions and it builds your plan, sets your weight and rep targets every session, times your rest and keeps your personal records. There is no account: everything is saved on your device, and it works with no signal.

### 30-second quick start

1. **Sign up.** Pick your goal, experience, equipment and training days. Forge suggests a plan made for you or one of 28 coach-built programs.
2. **Pick a workout.** Today shows the session scheduled for today. Tap **Start workout**, or **Quick** for a session built around the muscles that are fresh today.
3. **Log sets one-handed.** The workout screen shows one set at a time with big numbers, filled in from your targets. Tap a number to type it, or use − / +, then tap **Log set**. Prefer every exercise on one screen? Switch to **List**. Every control is at least 44 px, sized for a thumb.
4. **Rest.** Logging a set opens the rest screen: a big timer, −15 / +15 / Skip, the next set and the plates to load on each side of the bar. When rest ends it buzzes and beeps and the next set comes up. Leave the app and a popup shows the time when you come back; Android can also send a notification.
5. **Track PRs.** New personal records are called out as you lift. Progress → Lifts shows the history and estimated 1RM of every exercise.
6. **Need a reminder?** Tap the **?** button at the top of Today (or Settings → App tour) to replay the six-step interactive tutorial. Replaying it never touches your data.

---

<a id="hebrew"></a>

<div dir="rtl" lang="he">

## עברית

‏Forge היא אפליקציה למעקב אימונים בחדר הכושר, לטלפון. עונים על כמה שאלות, והיא בונה לכם תוכנית, קובעת יעדי משקל וחזרות לכל אימון, מודדת את זמן המנוחה ושומרת את השיאים האישיים. אין צורך בחשבון: הכול נשמר במכשיר שלכם, וזה עובד גם בלי קליטה.

### מתחילים ב-30 שניות

1. **הרשמה.** בוחרים מטרה, ניסיון, ציוד וימי אימון. ‏Forge מציעה תוכנית שנבנית במיוחד בשבילכם, או אחת מ-28 תוכניות של מאמנים.
2. **בוחרים אימון.** במסך "היום" מופיע האימון המתוכנן להיום. לוחצים על **התחלת אימון**, או על **מהיר** לאימון שנבנה סביב השרירים הרעננים היום.
3. **רושמים סטים ביד אחת.** מסך האימון מציג סט אחד בכל פעם, עם מספרים גדולים שכבר ממולאים לפי היעדים. לוחצים על מספר כדי להקליד, או משתמשים ב-‎−‎ / ‎+‎, ואז **רישום סט**. מעדיפים לראות את כל התרגילים במסך אחד? עוברים ל**רשימה**. כל כפתור בגודל 44 פיקסלים לפחות, נוח לאגודל.
4. **מנוחה.** רישום סט פותח את מסך המנוחה: טיימר גדול, ‎−15 / +15‎ או דילוג, הסט הבא והפלטות שצריך להעמיס בכל צד של המוט. בסוף יש רטט וצפצוף והסט הבא עולה לבד. יוצאים מהאפליקציה? כשחוזרים, חלון קופץ מראה את הזמן, ובאנדרואיד אפשר לקבל גם התראה.
5. **שיאים.** שיא אישי חדש מוכרז כבר תוך כדי האימון. במסך התקדמות ← הרמות רואים את ההיסטוריה ואת ה-1RM המשוער של כל תרגיל.
6. **צריכים תזכורת?** לוחצים על כפתור **?** בראש מסך "היום" (או הגדרות ← מדריך האפליקציה) כדי לראות שוב את המדריך האינטראקטיבי בן שישה הצעדים. המדריך לא משנה שום נתון.

השפה נבחרת במסך הפתיחה או בהגדרות ← מראה ותחושה. בעברית כל הממשק עובר לכיוון מימין לשמאל. שמות התרגילים ותיאורי התוכניות נשארים באנגלית.

</div>

---

<a id="screens"></a>

## Screens

<table>
  <tr>
    <td align="center"><img src="./docs/screenshots/01-tutorial.png" width="220" alt="Interactive tutorial highlighting today's workout on first launch" /><br /><sub><b>Tutorial</b><br />Six steps, English or Hebrew</sub></td>
    <td align="center"><img src="./docs/screenshots/02-home.png" width="220" alt="Today screen with the week strip and today's scheduled workout" /><br /><sub><b>Today</b><br />This week and today's session</sub></td>
    <td align="center"><img src="./docs/screenshots/03-programs.png" width="220" alt="Plan screen listing coach-built programs with filters" /><br /><sub><b>Programs</b><br />28 programs, filtered for you</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="./docs/screenshots/04-active-workout.png" width="220" alt="Focus workout screen with today's target and big weight and reps numbers for the current set" /><br /><sub><b>Active workout</b><br />One set at a time, type or − / +</sub></td>
    <td align="center"><img src="./docs/screenshots/05-rest-timer.png" width="220" alt="Rest screen with a large countdown, the next set and the plates for each side of the bar" /><br /><sub><b>Rest screen</b><br />Next set and plates to load</sub></td>
    <td align="center"><img src="./docs/screenshots/06-history.png" width="220" alt="Progress screen with estimated one-rep-max chart and session history for back squat" /><br /><sub><b>History and PRs</b><br />Estimated 1RM per lift</sub></td>
  </tr>
</table>

Screenshots are from a 390 × 844 phone viewport with sample data.

---

<a id="features"></a>

## Features

### Screens and what you do there

| Screen | What it is for |
| --- | --- |
| **Welcome and sign-up** | A seven-step setup: goal, experience, equipment, days and session length, muscles to focus on and joints to go easy on, body details, and a plan picker (a personalised plan or the best program matches). Language is chosen here too. |
| **App tour** | Runs once after sign-up. It highlights today's workout, the Plan tab, set logging, the rest timer, Progress and the **?** button, with Next, Back, Skip and a step counter. Replay it from **?** or Settings. |
| **Today** | Greeting, the week strip (done, planned and missed days), today's workout with exercises and a time estimate, Quick workout, training block card, a **weekly check-in** at the start of each week (last week's workouts, PRs, readiness, weight change, calories and protein days, with up to 4 rule-based tips; reopen it from Progress → Awards), streaks, the muscle recovery map, the next Academy lesson, nutrition rings and daily habits. |
| **Readiness check-in** | Before a workout: sleep, energy and soreness. A low score lightens that day's targets; a score of 70+ allows PR chances. |
| **Active workout** | Two views: **Focus** (default) shows the current exercise and one set at a time with big typeable numbers and − / + in your gym's steps (plates or dumbbell steps), a progress bar per set, tools (warm-up, plates, swap, superset, more) and **Up next** (tap to jump to an exercise when a station is busy); after a set it moves to the next set, the superset partner or the next exercise. **List** shows every exercise at once. Both views share your place in the workout, so switching keeps you on the same exercise. Each exercise shows last time's sets, a smart target for today and rows for weight and reps. Targets use reps in reserve (RIR) from last time: 3+ in reserve on every set doubles the weight step, a failure set holds the reps. A target that beats your best estimated 1RM gets a trophy, and on a good day (readiness 70+, or 2+ reps in reserve last time with no check-in) a **PR chance** shows one or two extra reps on the last set that would set a new best. Tick a set to complete it. Station busy? Tap swap to **do it later** (moves it to the end) or pick one of **3 alternatives** (same movement, other equipment, with a suggested starting weight); sets you already ticked stay logged. Swap, add or remove for **today only, this workout or every workout** in the plan; past workouts never change. Reorder exercises, add warm-ups automatically, add drop or failure sets, link supersets, set rest per exercise and open the plate calculator. PRs are called out the moment they happen. |
| **Rest timer** | Starts when you tick a set (warm-up sets too), using that exercise's rest time. Tap the small timer to open the full rest screen, in Focus or List and from any other screen. −15, +15 and Skip; vibration, a beep and an optional notification when it ends. The screen stays on during workouts. Come back to Forge while resting (or after rest ended) and a popup shows the time left or "Rest is over". In the background the service worker keeps the timer and sends the notification (Android; rest up to 5 minutes). iPhone gives web apps no background time, so there the popup on return is the reliable alert. |
| **Rest screen** | In Focus view, logging a set opens a full rest screen: big timer, −15 / +15 / Skip, the next set (tap to change it) with a drawing of the plates for each side of the bar, and the exercise after that. |
| **Leave a workout** | The arrow at the top of a workout (or the phone back button) minimises it. Today shows a Resume card, and every screen shows a bar with the workout, time and sets done; tap it to return to where you were. The workout and rest timer survive closing the app. |
| **Plan** | **Calendar** of past and planned sessions (move or log a day, and correct or delete a finished workout), **Workouts** to edit each day's exercises, sets and reps (replace or remove an exercise in one workout or all of them), and **Programs**: 28 coach-built programs with goal, level, equipment and time filters. Training blocks end with an optional easy week. |
| **Progress** | **Strength** score per muscle against your level, **Volume** per week, **Lifts** with estimated 1RM, max weight and volume charts plus session history for each exercise, and **Awards**. Monthly recap card you can share. |
| **Body** | **Nutrition** by meal (breakfast, lunch, dinner, snacks): one-tap **saved meals**, **recent foods**, **copy yesterday**, **offline food search** in Hebrew or English with household measures (about 4,400 Israeli foods from the Ministry of Health Tzameret database), manual entry and barcode scan. A barcode Open Food Facts lacks, or has without nutrition, is saved once to **My foods** on the device and works offline after that. **Calorie targets** from height, weight, age, activity and a chosen rate of loss or gain (asked at sign-up, changed later in Body → Nutrition → Change my target; height, weight and age live in your Profile), with safety floors, a no-deficit rule under 18, an optional **smart adjust** that learns real maintenance from 3 weeks of weigh-ins and food logs, and optional **more carbs on training days** (same weekly total). **What to eat next** suggests 3 meals or snacks (39 common Israeli foods plus your saved meals) that fit the calories and protein left today and the time of day, scaled from ½ to 1½ portions, following **food preferences**: kosher (no meat with dairy, and no dairy ideas until a chosen 1, 3 or 6 hour wait after meat has passed), everything, pescatarian, vegetarian or vegan, and foods to leave out (gluten, lactose, nuts, eggs, fish). A toast says when a change moves the daily target, and picking a lean bulk on a fat-loss plan offers to rebuild the plan. **Metrics** (bodyweight and measurements), progress **Photos** with side-by-side compare, and **Habits**. |
| **Library** | 66 core exercises plus the public-domain free-exercise-db catalog, with search, muscle and equipment filters, a coach guide, muscles worked and your history per exercise. Custom exercises too. |
| **Profile** | Tap your name on Today: name, sex, age, weight and height, goal and plan (browse programs, start date, rebuild), diet phase and calorie targets. |
| **Settings** | App preferences: training blocks, **My gym** (plates, usual bar, dumbbell steps and missing equipment, used to round targets to loadable weights, by the plate calculator and by quick swaps), keep-screen-on and rest alerts, seven themes (including Rose and Blush, dark and light pink) or **Match my phone** (one dark and one light theme that follow the phone's dark mode), week start, language, **App tour**, **Help and questions** (bilingual Q&A) and **What's new**, JSON backup export and import, and catalog refresh. A "What's new" card shows once after each update (`APP_V` and `NEWS` in app.js; bump `APP_V` with `V` in sw.js). |

### Home Screen shortcuts

On Android, press and hold the Forge icon for **Start today's workout**, **Log food** and **Log my weight** (`manifest.json` shortcuts open `./?go=workout|food|weigh`). iPhone does not offer shortcuts for web apps.

### Offline-first

- Forge is a Progressive Web App. A service worker (`sw.js`) caches the app shell on first visit, serves it from the network when it can and falls back to the cache when the network is slow (4 s), failing or gone. React, htm and Tailwind are saved at the same time, so the app opens offline after one visit.
- All data (workouts, plan, nutrition, measurements, photos, settings) lives in IndexedDB on the device, with a localStorage fallback. If saved data cannot be read, Forge shows a message and never starts empty over it; a failed save shows a message; two open windows pick up each other's changes. Nothing is sent to a server, and there is no sign-in.
- The exercise catalog is downloaded once and stored in IndexedDB; the food search list (`tzameret.json`) is cached with the app shell. Open Food Facts barcode lookups are the only feature that needs a connection, and products saved to My foods skip it.
- Back up or move to a new phone with **Settings → Backup** (a JSON file that includes photos). Settings shows the last backup date, and Today reminds you once you have 5+ workouts and no backup in 30 days.

### Typical workflow

```
Sign up → app tour → Today → (readiness check-in) → Start workout
  → log set → tick → rest timer → next set … → Finish workout
  → summary with PRs → Progress → Lifts to see the trend
```

---

<a id="architecture"></a>

## Architecture

Zero build step: plain JavaScript files loaded by `index.html`, React 18 and htm from a CDN (no JSX, no bundler), Tailwind from its CDN with theme colours driven by CSS variables.

| File | Role |
| --- | --- |
| `index.html` | Shell, theme variables for the seven themes, global styles, script order |
| `exercises.js` | 66 core exercises and catalog mapping |
| `content.js` | Coach guides, 12 Academy lessons, 28 programs with goal, level and time metadata |
| `logic.js` | Scoring, plan generator, program matching, recovery model, next-session targets, readiness, plate math, calorie targets (`nutT`, `adaptMaint`), IndexedDB storage, catalog loader, backup |
| `i18n.js` | Language state (`forge:lang`), `dir`/`lang` on `<html>`, and the DOM translator |
| `he.js` | Hebrew dictionary (`HE`, `HE_RX` patterns) and the tour's Hebrew text (`HE_TOUR`) |
| `ui.js` | Shared components: icons, sheets, back-button handling, muscle map, charts, rest timer, share card, themes |
| `tour.js` | The app tour: steps, spotlight, keyboard and back-button handling, completion flag |
| `app.js` | Screens and app state |
| `sw.js` | Service worker (bump `V` on every change so installed copies update) |
| `tzameret.json` | Offline food search list built from the Ministry of Health Tzameret database (credited at the end of this file) |
| `manifest.json`, `icon*.png`, `icon.svg` | Install metadata and icons |

**Languages.** English is the default; Hebrew is an option on the welcome screen and in Settings → Look and feel. Choosing it sets `forge:lang`, reloads, and switches the page to `dir="rtl"`. The UI is written in English and `i18n.js` translates rendered text against `he.js`. The tour reads its own text from `tour.js` (English) and `HE_TOUR` (Hebrew), and has an EN / עב switch that reopens it on the same step.

**Tour state.** `localStorage.gym_app_tutorial_completed = "1"` is set when the tour is finished or skipped, so it opens automatically only once. Workout data is stored separately and is never touched by the tour.

**Storage keys.** IndexedDB `overload_db` and `overload:*` keys keep the app's earlier name so existing data keeps loading. Forge v1/v2 localStorage data is migrated on first launch.

### Tests

```bash
node --test tests/*.test.js
```

`tests/logic.test.js` covers data repair on load, the schedule and other pure functions in `logic.js` (Node 18+, nothing to install).

### Run locally

```bash
npx serve .
```

Open the printed address. Host the folder on any HTTPS static host (Vercel, Netlify, GitHub Pages) to install it on a phone. Production deploys from `main` to [forge-fitness-beryl-xi.vercel.app](https://forge-fitness-beryl-xi.vercel.app).

Exercise catalog, instructions and demo images: [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (public domain). Food search data: Israel Ministry of Health, Tzameret national nutrient database ([data.gov.il](https://data.gov.il/datasets/ministry-health/nutrition-database)), used under the Israeli Open Government Data licence; `tzameret.json` is a trimmed copy (name in Hebrew and English, kcal, protein, carbs and fat per 100 g, up to 6 household measures). Competitor notes: [docs/competitor-comparison.md](docs/competitor-comparison.md).

## Copyright

© 2026 Nir Amar. All rights reserved. Forge's name, logo, design, programs, content and code may not be copied or reused without written permission. See [LICENSE](LICENSE).
