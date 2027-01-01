// The catalog. To add an app, copy an entry and put its pictures in img/.
// img: a 4:3 cover. icon: a square logo. Leave either out to get a marked placeholder.
// link: an address that opens the app itself, never its repository. Leave out when there is no public page.
//   GitHub Pages addresses are case-sensitive. Apps without a page of their own are kept in apps/.
// size: "big" or "half" on wide screens, otherwise a third of the row.
const APPS = [
  {
    name: 'Exploded 3D',
    text: '33 מדפסות תלת־ממד שמתפרקות עד הבורג האחרון, נבנות מחדש ונחתכות בלייזר.',
    img: 'img/exploded.jpg', icon: 'img/exploded-icon.png',
    link: 'https://sharonx81.github.io/Exploded-3D/', go: 'לאפליקציה',
    bg: '#15302f', ink: '#ffffff', size: 'big',
  },
  {
    name: 'לטייל בראשון מערב',
    text: 'טיול בתלת־ממד בנאות שקמה, מהאוויר או ברחוב, בתור חתול, כלב, עורב, רחפן ועוד.',
    img: 'img/walk.jpg', icon: 'img/walk-icon.jpg',
    link: 'apps/walk-west-rishon/', go: 'לאפליקציה',
    bg: '#0a5fd0', ink: '#ffffff', size: 'half',
  },
  {
    name: 'מספר גראהם',
    text: 'צובעים קווים בקובייה רב־ממדית ובונים, חץ אחר חץ, את אחד המספרים העצומים במתמטיקה.',
    img: 'img/graham.jpg', icon: 'img/graham-icon.jpg',
    link: 'https://claude.ai/artifact/EPizXTJVCPy1YW9T2kDFfr', go: 'לאפליקציה',
    bg: '#f3dfc0', ink: '#1d1611', size: 'half',
  },
  {
    name: 'מהקווארק למולטיברס',
    text: 'סליידר אחד עושה זום מקווארק בודד, דרך תא, עיר וכדור הארץ, עד כל היקום הנראה.',
    img: 'img/quark.jpg', icon: 'img/quark-icon.jpg',
    link: 'apps/quark-to-multiverse/', go: 'לאפליקציה',
    bg: '#2a1a3a', ink: '#ffffff', size: 'half',
  },
  {
    name: 'קובייה הונגרית',
    text: 'מערבבים, פותרים נגד השעון, ומקבלים רמז או פתרון מודרך כשנתקעים.',
    img: 'img/cube.jpg', icon: 'img/cube-icon.jpg',
    link: 'https://claude.ai/artifact/YWVm2BySqrDZSHY1LM5qvm', go: 'למשחק',
    bg: '#b3123c', ink: '#ffffff', size: 'half',
  },
  {
    name: 'Royal Roulette',
    text: 'שולחן רולטה עם גלגל מסתובב, צ׳יפים וכסף משחק.',
    img: 'img/roulette.jpg', icon: 'img/roulette-icon.jpg',
    link: 'apps/royal-roulette/', go: 'למשחק',
    bg: '#07361b', ink: '#f5efd9',
  },
  {
    name: 'פלאפי רודסטר',
    text: 'לחיצה אחת מפעילה את התרסטרים. מטיסים את הרודסטר בין הבוסטרים בלי לפגוע.',
    img: 'img/flappy.jpg', icon: 'img/flappy-icon.jpg',
    link: 'apps/Flappy-Roadster/', go: 'למשחק',
    bg: '#1d5c7d', ink: '#ffffff',
  },
  {
    name: 'מחשבון נגדים',
    text: 'מצבעים להתנגדות ובחזרה, קודי SMD, הספק, קבלים וסלילים.',
    img: 'img/calc.jpg', icon: 'img/calc-icon.jpg',
    link: 'https://sharonx81.github.io/Resistor-calculator/', go: 'למחשבון',
    bg: '#0f6474', ink: '#ffffff',
  },
  {
    name: 'Semaphore Parking',
    text: 'האפליקציה עוד לא יצאה.',
    note: 'בקרוב',
    bg: '#2b2b33', ink: '#ffffff', size: 'half',
  },
  {
    name: 'Color Toggle',
    text: 'כפתור אחד שמחליף את המסך בין ירוק לאדום. ניסוי בבניית אפליקציית אנדרואיד.',
    img: 'img/toggle.jpg', icon: 'img/toggle-icon.jpg',
    link: 'apps/color-toggle/', go: 'לאפליקציה',
    bg: '#ffffff', ink: '#1a1a1a', size: 'half',
  },
];
