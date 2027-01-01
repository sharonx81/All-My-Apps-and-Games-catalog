# All My Apps and Games

**Current version / גרסה נוכחית: 1.3**

**[Open the page / לפתיחת הדף](https://sharonx81.github.io/All-My-Apps-and-Games-catalog/)**

[English](#english) · [עברית](#hebrew) · [Changelog / יומן שינויים](#changelog)

<a id="english"></a>
## English

A one-page catalog, in Hebrew, of the apps and games I built with Claude. Each one has a cover picture, a logo, a name and a link that opens the app itself. An app with no public page has no link.

Open `index.html` in a browser. There is no build step.

| File | Content |
|---|---|
| `apps.js` | The list of apps. **To add or change an app, edit only this file** and put its pictures in `img/` |
| `index.html`, `style.css` | The page |
| `apps/` | Apps with no page of their own. `walk-west-rishon`, `Flappy-Roadster` and `quark-to-multiverse` are Git submodules, each fixed to one version: after a new version of any of them, run `git submodule update --remote` and commit |
| `img/` | Covers and logos |
| `source/covers/` | Scripts that make the pictures in `img/` |
| `fonts/` | Rubik, under the [SIL Open Font License](fonts/OFL.txt) |

**Versions:** each delivered change raises the minor number (1.1, 1.2). A new major number (2.0) only comes when the owner asks. The number appears here, in the page footer and in the `version` tag of `index.html`.

<a id="hebrew"></a>
<div dir="rtl">

## עברית

דף אחד שמרכז את האפליקציות והמשחקים שבניתי עם Claude. לכל אחד יש תמונה, לוגו, שם וקישור שפותח את האפליקציה עצמה. לאפליקציה בלי עמוד ציבורי אין קישור.

פותחים את `index.html` בדפדפן. אין צורך בבנייה.

כדי להוסיף או לשנות אפליקציה עורכים רק את `apps.js`, ושמים את התמונות שלה בתיקייה `img`.

בתיקייה `apps` נמצאות אפליקציות שאין להן עמוד משלהן. `walk-west-rishon`, ‏`Flappy-Roadster` ו־`quark-to-multiverse` שם מצביעות כל אחת על גרסה אחת של הריפוזיטורי שלה, ואחרי גרסה חדשה מריצים `git submodule update --remote` ושומרים.

**גרסאות:** כל שינוי שנמסר מעלה את המספר הקטן (1.1, ‏1.2). מספר ראשי חדש (2.0) מגיע רק כשבעלי הפרויקט מבקשים.

</div>

<a id="changelog"></a>
## Changelog · יומן שינויים

### 1.3 · 2027-01-01

- Added From Quark to Multiverse.
  <br>נוספה האפליקציה מהקווארק למולטיברס.

### 1.2 · 2026-12-31

- Added the game Flappy Roadster.
  <br>נוסף המשחק פלאפי רודסטר.

### 1.1 · 2026-12-31

- Added the resistor calculator.
  <br>נוסף מחשבון נגדים.
- Walk West Rishon, Graham's number, Royal Roulette and Color Toggle now open the app itself, not GitHub.
  <br>לטייל בראשון מערב, מספר גראהם, Royal Roulette ו־Color Toggle פותחים עכשיו את האפליקציה עצמה, ולא את גיטהאב.
- Semaphore Parking has no link until it is released.
  <br>ל־Semaphore Parking אין קישור עד שהיא תצא.
- Added a preview picture for shared links, such as in WhatsApp.
  <br>נוספה תמונת תצוגה לקישור כשמשתפים אותו, למשל בוואטסאפ.

### 1.0 · 2026-12-27

**English**
- First version, with seven apps: Exploded 3D, Walk West Rishon, Graham's number, Hungarian cube, Royal Roulette, Semaphore Parking and Color Toggle.
- Semaphore Parking has a marked placeholder until it has a picture and a logo. Graham's number has no link until it has a public page.

<div dir="rtl">

**עברית**
- גרסה ראשונה, עם שבע אפליקציות: Exploded 3D, לטייל בראשון מערב, מספר גראהם, קובייה הונגרית, Royal Roulette, ‏Semaphore Parking ו־Color Toggle.
- ל־Semaphore Parking יש מקום שמור ומסומן עד שיהיו לה תמונה ולוגו. למספר גראהם אין קישור עד שיהיה לו עמוד ציבורי.

</div>
