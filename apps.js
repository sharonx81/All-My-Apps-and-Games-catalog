// The catalog. To add an app, copy an entry and put its pictures in img/.
// img: a 4:3 cover. icon: a square logo. Leave either out to get a marked placeholder.
// link: the live app when there is one, otherwise the repository. Leave out when there is no public page.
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
    link: 'https://github.com/sharonx81/walk-west-rishon', go: 'לעמוד בגיטהאב',
    bg: '#0a5fd0', ink: '#ffffff', size: 'half',
  },
  {
    name: 'מספר גראהם',
    text: 'צובעים קווים בקובייה רב־ממדית ובונים, חץ אחר חץ, את אחד המספרים העצומים במתמטיקה.',
    img: 'img/graham.jpg', icon: 'img/graham-icon.jpg',
    note: 'עוד אין עמוד ציבורי',
    bg: '#f3dfc0', ink: '#1d1611', size: 'half',
  },
  {
    name: 'קובייה הונגרית',
    text: 'מערבבים, פותרים נגד השעון, ומקבלים רמז או פתרון מודרך כשנתקעים.',
    img: 'img/cube.jpg', icon: 'img/cube-icon.jpg',
    link: 'https://claude.ai/artifact/YWVm2BySqrDZSHY1LM5qvm', go: 'למשחק',
    bg: '#b3123c', ink: '#ffffff',
  },
  {
    name: 'Royal Roulette',
    text: 'שולחן רולטה עם גלגל מסתובב, צ׳יפים וכסף משחק.',
    img: 'img/roulette.jpg', icon: 'img/roulette-icon.jpg',
    link: 'https://github.com/sharonx81/Casino-Royale', go: 'לעמוד בגיטהאב',
    bg: '#07361b', ink: '#f5efd9',
  },
  {
    name: 'Semaphore Parking',
    text: 'האפליקציה עוד לא יצאה.',
    link: 'https://github.com/sharonx81/Semaphore-parking', go: 'לעמוד בגיטהאב', note: 'בקרוב',
    bg: '#2b2b33', ink: '#ffffff',
  },
  {
    name: 'Color Toggle',
    text: 'כפתור אחד שמחליף את המסך בין ירוק לאדום. ניסוי בבניית אפליקציית אנדרואיד.',
    img: 'img/toggle.jpg', icon: 'img/toggle-icon.jpg',
    link: 'https://github.com/sharonx81/Simple-LED-test', go: 'לעמוד בגיטהאב',
    bg: '#ffffff', ink: '#1a1a1a', size: 'strip',
  },
];
