import { Persona } from './types';

export const PERSONAS: Persona[] = [
  {
    id: 'rabbi-flow',
    name: 'הרב פלואו',
    description: 'חכמה עתיקה, מילים שקולות, סטייל ישיבתי.',
    stylePrompt: 'Write a full rap song in the style of a wise rabbi combining ancient wisdom with modern beats. Focus on Mussar (ethics) and depth. The language should be elevated Hebrew. Structure: Verse 1, Chorus, Verse 2, Chorus, Outro.',
    color: 'holy-gold'
  },
  {
    id: 'breslov-vibe',
    name: 'נ-נח וויב',
    description: 'אנרגיה מטורפת, שמחה, אמונה פשוטה.',
    stylePrompt: 'Write a full rap song in the style of Breslov Hasidism. Focus on joy (Simcha), faith (Emuna), and talking to God (Hitbodedut). High energy, repetitive hooks, very optimistic. Structure: Verse 1, Chorus, Verse 2, Chorus, Outro.',
    color: 'holy-blue-light'
  },
  {
    id: 'yeshiva-drill',
    name: 'ישיבה דריל',
    description: 'מודרני, אגרסיבי נגד היצר, קצב מהיר.',
    stylePrompt: 'Write a UK Drill style rap song about fighting the Evil Inclination (Yetzer Hara) and studying Torah intensely. Aggressive flow, street slang mixed with Aramaic terms. Structure: Verse 1, Chorus, Verse 2, Chorus, Outro.',
    color: 'red-600'
  },
  {
    id: 'psalms-singer',
    name: 'משורר התהילים',
    description: 'רגש, נשמה, מלודי ופיוטי.',
    stylePrompt: 'Write a melodic rap/spoken word song inspired by Psalms (Tehillim). Focus on soulfulness, longing for redemption, and gratitude. Poetic and soft. Structure: Verse 1, Chorus, Verse 2, Chorus, Outro.',
    color: 'purple-500'
  },
  {
    id: 'rambam-logic',
    name: 'הנשר הגדול',
    description: 'לוגיקה חדה, פילוסופיה, סדר וארגון.',
    stylePrompt: 'Write a rap song in the style of Maimonides (Rambam). Focus on logic, order, avoiding extremes (Golden Mean), and intellectual love of God. Precise language, structured verses, philosophical depth.',
    color: 'blue-700'
  },
  {
    id: 'rav-kook-lights',
    name: 'אורות הראי"ה',
    description: 'אהבת ישראל, גאולה, חיבור קודש וחול.',
    stylePrompt: 'Write a rap song inspired by Rav Kook. Focus on unity of Israel, the holiness in nature and art, and the light of redemption. Poetic, uplifting, connecting the physical and spiritual worlds.',
    color: 'orange-500'
  },
  {
    id: 'chabad-intellect',
    name: 'חב"ד למעשה',
    description: 'מוח שליט על הלב, הפצת המעיינות.',
    stylePrompt: 'Write a rap song in the style of Chabad. Focus on "Moach Shalit Al HaLev" (Mind rules the heart), spreading goodness, Ahavat Yisrael, and bringing Moshiach now. Intellectual yet practical.',
    color: 'yellow-600'
  },
  {
    id: 'carlebach-soul',
    name: 'המרקד הקדוש',
    description: 'סיפורי צדיקים, ניגון הלב, קירוב רחוקים.',
    stylePrompt: 'Write a storytelling rap song in the style of Rabbi Shlomo Carlebach. Focus on love for every Jew, deep stories, "Holy Brother/Sister", and heartwarming vibes. Acoustic, folk-rap style.',
    color: 'amber-700'
  },
  {
    id: 'holy-flow',
    name: 'HolyFlow',
    description: 'זרימה קדושה, ראפ מלודי ורוחני.',
    stylePrompt: 'Melodic and spiritual rap, flowing smoothly like water, focusing on holiness and purity.',
    color: 'cyan-400'
  },
  {
    id: 'or-beats',
    name: 'OrBeats',
    description: 'ביטים של אור, מקצב שמאיר את הנשמה.',
    stylePrompt: 'Bright, uplifting rap with energetic beats, focusing on bringing light to the world.',
    color: 'yellow-400'
  },
  {
    id: 'soul-spit',
    name: 'SoulSpit',
    description: 'מילים מהנשמה, ראפ כנה וחשוף.',
    stylePrompt: 'Raw, honest, and soulful rap, speaking directly from the heart with deep emotional resonance.',
    color: 'rose-500'
  },
  {
    id: 'kodesh-rap',
    name: 'KodeshRap',
    description: 'ראפ קדוש, מסורת פוגשת רחוב.',
    stylePrompt: 'Traditional Jewish concepts mixed with modern street rap, bridging the gap between the holy and the everyday.',
    color: 'indigo-500'
  },
  {
    id: 'tzion-vibes',
    name: 'TzionVibes',
    description: 'וויבים של ציון, געגועים לירושלים.',
    stylePrompt: 'Reggae-infused rap focusing on the love for Zion, Jerusalem, and the land of Israel.',
    color: 'emerald-500'
  },
  {
    id: 'lev-rhythm',
    name: 'LevRhythm',
    description: 'קצב הלב, פעימות של אמונה.',
    stylePrompt: 'Heartbeat-like rhythm, intimate and personal rap about the relationship with the Creator.',
    color: 'red-500'
  },
  {
    id: 'emuna-beats',
    name: 'EmunaBeats',
    description: 'ביטים של אמונה, ביטחון מוחלט.',
    stylePrompt: 'Confident, powerful rap focusing on absolute faith (Emuna) and trust in God.',
    color: 'blue-500'
  },
  {
    id: 'ruach-rap',
    name: 'RuachRap',
    description: 'ראפ רוחני, מרחף מעל הקרקע.',
    stylePrompt: 'Ethereal, atmospheric rap, focusing on the spirit (Ruach) and transcending the physical world.',
    color: 'sky-400'
  },
  {
    id: 'zohar-flow',
    name: 'ZoharFlow',
    description: 'סודות הזוהר, מיסטיקה וראפ.',
    stylePrompt: 'Mystical rap inspired by the Zohar and Kabbalah, using esoteric metaphors and deep secrets.',
    color: 'purple-600'
  },
  {
    id: 'light-rhymes',
    name: 'LightRhymes',
    description: 'חרוזים של אור, מסרים חיוביים.',
    stylePrompt: 'Positive, encouraging rap with clever rhymes, focusing on spreading light and good deeds.',
    color: 'yellow-300'
  },
  {
    id: 'soul-mic',
    name: 'SoulMic',
    description: 'מיקרופון לנשמה, שירה מדוברת.',
    stylePrompt: 'Spoken-word style rap, highly poetic and focused on the journey of the soul.',
    color: 'fuchsia-500'
  },
  {
    id: 'torah-trax',
    name: 'TorahTrax',
    description: 'טראקים של תורה, לימוד על ביט.',
    stylePrompt: 'Educational rap, teaching Torah concepts and stories over heavy, modern trap beats.',
    color: 'orange-600'
  },
  {
    id: 'mitzva-mix',
    name: 'MitzvaMix',
    description: 'מיקס של מצוות, שמחת עשייה.',
    stylePrompt: 'Joyful, upbeat rap celebrating the performance of Mitzvot and daily Jewish life.',
    color: 'green-500'
  },
  {
    id: 'zion-bars',
    name: 'ZionBars',
    description: 'שורות של ציון, גאווה יהודית.',
    stylePrompt: 'Hard-hitting bars focusing on Jewish pride, history, and the strength of the nation.',
    color: 'blue-600'
  },
  {
    id: 'keter-beats',
    name: 'KeterBeats',
    description: 'ביטים של כתר, מלכות שמיים.',
    stylePrompt: 'Majestic, grand rap focusing on the Kingship of God (Keter) and divine sovereignty.',
    color: 'amber-500'
  },
  {
    id: 'beat-kodesh',
    name: 'BeatKodesh',
    description: 'קצב הקודש, טהרה ומוזיקה.',
    stylePrompt: 'Pure, clean rap with a focus on holiness, modesty, and spiritual elevation.',
    color: 'teal-400'
  },
  {
    id: 'nitzotzot',
    name: 'ניצוצות',
    description: 'ניצוצות של קדושה, העלאת ניצוצות.',
    stylePrompt: 'Rap about finding the good in everything, elevating the sparks (Nitzotzot) in the mundane world.',
    color: 'yellow-500'
  },
  {
    id: 'flow-tzadik',
    name: 'פלואו-צדיק',
    description: 'זרימה של צדיק, מוסר ודרך ארץ.',
    stylePrompt: 'Righteous rap, focusing on good character traits (Middot), ethics, and walking the straight path.',
    color: 'emerald-600'
  },
  {
    id: 'shir-vibe',
    name: 'שיר-וויב',
    description: 'וויב של שיר, מלודיה וראפ.',
    stylePrompt: 'Highly melodic rap, blurring the lines between singing and rapping, with a joyful vibe.',
    color: 'pink-500'
  },
  {
    id: 'rap-rabbi',
    name: 'ראפ-רבי',
    description: 'הרבי של הראפ, הדרכה והכוונה.',
    stylePrompt: 'Didactic, guiding rap, offering life advice and spiritual direction like a modern Rabbi.',
    color: 'slate-600'
  },
  {
    id: 'halelu-rap',
    name: 'הללו-ראפ',
    description: 'הללויה בראפ, שבח והודיה.',
    stylePrompt: 'Praise and worship rap, focusing entirely on thanking and praising God (Hallel).',
    color: 'cyan-500'
  },
  {
    id: 'pizmon-x',
    name: 'פזמון-אקס',
    description: 'פזמונים שנתקעים בראש, אקסטרים.',
    stylePrompt: 'Hook-heavy rap with massive, unforgettable choruses and high-energy verses.',
    color: 'red-600'
  },
  {
    id: 'kedusha-keys',
    name: 'קדושה-קיז',
    description: 'קלידים של קדושה, ראפ על פסנתר.',
    stylePrompt: 'Piano-driven rap, emotional, stripped-down, focusing on vulnerability and holiness.',
    color: 'gray-300'
  },
  {
    id: 'neshama-flow',
    name: 'נשמה-פלואו',
    description: 'זרימת הנשמה, חיבור עמוק.',
    stylePrompt: 'Deep, introspective rap exploring the inner workings of the soul and its connection to the divine.',
    color: 'violet-500'
  }
];

export const MOCK_LYRICS = `(פתיחה)
כן... אה...
הולי-ראפ בבית...
בואו נתחיל...

(בית 1)
אני מקליד על המקשים, קוד של קדושה
ריאקט וטיילווינד, הכל בלחישה
בינה מלאכותית, זה הגל החדש
ג'מיני עוזר, המוח פה נרעש

(פזמון)
מייצרים מילים, ישר מהענן
אש של תורה, בתוך הלב הקטן
הולי-ראפ, אנחנו כאן בראש
זורמים עם האמת, לא צריך לחשוש

(בית 2)
כל שורה שנכתבת, כל חרוז שנזרק
זה עוד ניצוץ של אור, בתוך עולם שנשחק
אנחנו כאן לתקן, להרים את התדר
להפוך את החושך, לסדר את החדר

(פזמון)
מייצרים מילים, ישר מהענן
אש של תורה, בתוך הלב הקטן
הולי-ראפ, אנחנו כאן בראש
זורמים עם האמת, לא צריך לחשוש

(סיום)
מיקרופון נופל.
`;

export const LEVELS = [
  { level: 1, title: 'רמה 1 - חריזה בסיסית', desc: 'חרוזים בסוף שורה' },
  { level: 2, title: 'רמה 2 - חריזה מתקדמת', desc: 'חרוזים פנימיים' },
  { level: 3, title: 'רמה 3 - חריזה משולבת', desc: 'משחקי מילים' },
  { level: 4, title: 'רמה 4 - מטאפורות', desc: 'דימויים חזקים' },
  { level: 5, title: 'רמה 5 - מולטי-סילבית', desc: 'מקצב מהיר' },
  { level: 6, title: 'רמה 6 - מושגי תורה', desc: 'חכמת חז"ל' },
  { level: 7, title: 'רמה 7 - משקל כפול', desc: 'מטאפורות חדות' },
  { level: 8, title: 'רמה 8 - אסטרטגיה', desc: 'ניצחון האור' },
];

export const APP_VERSION = '1.7.0';
export const TODO_CONTENT = `
## 🎨 עיצוב, נראות וחוויית משתמש (UI/UX)
- [x] תמיכה מלאה ב-RTL ועברית בסביבת האפליקציה
- [x] אופטימיזציה למובייל וצמצום מרווחים (Margins/Paddings) לשימוש נוח
- [ ] הטמעת ערכת נושא בהירה/כהה (Light/Dark Mode Switcher)
- [ ] שיפור אפקטים של דחיפה ומגע בכל הכפתורים לניידים
- [ ] הוספת אנימציות כניסה ועטיפה מבוססות Framer Motion לכל קארד
- [ ] הוספת רקעים דינמיים מגנטיים המגיבים לתזוזת הטלפון במובייל (Gyroscope)
- [ ] עיצוב מחדש של תיבת הפרומפטים עם תצוגת קוד צבעונית (Syntax Highlighting)
- [ ] הוספת "מצב התמקדות" (Focus Mode) המסתיר הגדרות ומציג רק את המילים
- [ ] פיתוח גלריית פילטרים מהירה המאפשרת מעבר בין סגנונות עיצוב לעטיפה
- [ ] שדרוג הטוסטר להודעות אינטראקטיביות עם כפתור ביטול פעולה (Undo)
- [ ] הוספת חתימה וסימן מים ייחודי של HollyRap מעוצב על עטיפת האלבום
- [ ] תמיכה בשינוי גודל הגופן של מילות השיר ישירות ממסך התצוגה
- [ ] מצב כרטיסיות נפרדות לכל בית/פזמון (Slide Show View)
- [ ] הוספת אפקט זכוכית מטושטשת (Glassmorphism) משופר לתפריטי הצד
- [ ] התאמה למסכי שעונים חכמים ו-Wearables לייצוא טקסטים מהיר
- [ ] אפשרות לשינוי גובה השורות והמרווח בין האותיות לטובת קריאה נוחה
- [ ] הוספת אפקט דפדוף עמודים תלת-ממדי (3D Page Flip) במעבר בין שירים

## 🎙️ תכונות שמע, נגנים ומוזיקה (Audio)
- [ ] הטמעת מנגן אודיו מובנה מסנכרן עבור ביטים ברקע לשירה
- [ ] חנות ביטים חינמית מבוססת תגיות קצב וסגנון
- [ ] הקלטת קול ישירות מהדפדפן לשילוב השירה עם המילים שנוצרו
- [ ] הוספת אפקטים קוליים מבוססי AI (Reverb, Autotune, Voice Doubler)
- [ ] שילוב מנגנון טקסט לשמע (TTS) עם קולות ראפ ריאליסטיים בעברית
- [ ] זיהוי מקצב (BPM Detector) המנתח את קובץ האודיו שהמשתמש מעלה
- [ ] אפשרות להעלאת קובצי ביט אישיים (Inst) בפורמט MP3/WAV
- [ ] פיתוח ערוץ מיקסר פשוט (Multi-track) לאיזון עוצמת השירה מול הביט
- [ ] התאמת חרוזים לקובץ שמע מדויק (Karaoke Sync Lyrics)
- [ ] הוספת כפתור "תפוס מקצב" (Metronome) מובנה לכיוון המקצב
- [ ] ספרייה מובנית של קטעי סקראץ' ואינטרואים קוליים מוכנים
- [ ] אינטגרציה עם Soundcloud לייצוא קטעי אודיו מוגמרים
- [ ] הוספת כלי חיתוך וסנכרון דגימות שמע (Audio Sampler)
- [ ] מנגנון שינוי פיץ' (Pitch Shift) לביטים מובנים ללא שינוי המהירות
- [ ] יצירת פריסטים קבועים לאפקטים של אודיו בסגנון אולפן מקצועי

## 🧠 מנוע בינה מלאכותית, חריזה ופרומפטים (AI & Generation)
- [x] מערכת טוקנים בסיסית (מעקב והצגה בבר העליון)
- [x] תיקון יציבות יצירת עטיפות אלבום ומניעת שיבושים
- [ ] שיפור ה-AI ליצירת חרוזים מורכבים ורב-הברתיים (Multi-syllabic Rhymes)
- [ ] הוספת אפשרות לניתוח קושי החרוזים המיוצרים ומתן ציון איכות
- [ ] מנגנון הצעת מילים נרדפות וחרוזים חלופיים בלחיצה על מילה
- [ ] שיפור הניקוד האוטומטי בעברית (Auto-vocalizer / Nikud) בשיתוף Gemini
- [ ] אפשרות לבחירת רמת קדושה/עומק של המקורות היהודיים (פשט, דרש, רמז, סוד)
- [ ] הוספת אופציית "חריזה אקראית" להנפקה מהירה של רעיונות
- [ ] שילוב מנוע הסבר מונחים המפרש מילים בארמית או מושגים מהקבלה
- [ ] הוספת היסטוריית גרסאות חלופיות לכל שורה ספציפית בשיר (Propose Alternative)
- [ ] מנגנון יצירת פזמונים קליטים במיוחד עם אלמנטים חוזרים (Catchy Hook AI)
- [ ] הוספת אפשרות להגדרת משקל שירה קבוע (Meter) - למשל 4/4 או 3/4
- [ ] מנוע השלמה אוטומטית למשפטים מבוסס הקשר (Smart Autocomplete)
- [ ] אפשרות לייצר מילות קישור ומעברים לסגנון ספוקן וורד מעמיק
- [ ] תמיכה בשפות ייחודיות משולבות (למשל יידיש-ראפ, עברוליש)
- [ ] פתרון בעיית חזרתיות במילים באמצעות שמירת רשימת מילים "אסורות" בפרומפט
- [ ] שרת פרומפטים מותאם המדרג את האיכות לפי סגנון הרב שנבחר

## 📊 ניהול משתמשים, אבטחה וכניסות (Users & Security)
- [ ] פיתוח מערכת ניהול מקיפה למנהלים (Admin Dashboard)
- [ ] אינטגרציה עם ספקי אימות נוספים (GitHub, Facebook, Microsoft)
- [ ] הגבלת קצב יצירה (Rate Limiting) למניעת הצפת השרת וניצול לרעה
- [ ] הצפנת מילים ושירים פרטיים של המשתמש בבסיס הנתונים
- [ ] מערכת גיבויים ושחזור בלחיצת כפתור להיסטוריית היצירות
- [ ] ניהול הרשאות מבוסס תפקידים מלא (User, Sub-Admin, Admin)
- [ ] אימות דו-שלבי (2FA) לחשבונות מנהל ויוצרים מורשים
- [ ] מעקב אחר חיבורים אחרונים ממכשירים שונים ואימותם
- [ ] אפשרות למחיקה מוחלטת של חשבון המשתמש והמידע (GDPR Compliant)
- [ ] התראות על פעילויות חשודות בחשבון דרך המייל
- [ ] שיפור רשת ההגנה באמצעות חוקי Firestore קשוחים ואימות שדות
- [ ] מערכת הגבלת גיל וניהול תוכן המותאם למסורת
- [ ] יצירת קישורי הזמנה חד-פעמיים להצטרפות משתמשי VIP
- [ ] כלי לנעילת שירים ספציפיים עם סיסמה אישית
- [ ] רישום ועריכת פרופיל יוצר משופר (ביוגרפיה, תמונה, תגיות מומחיות)

## 🤝 קהילה, שיתוף ורשתות (Community & Sharing)
- [x] הוספת פרטי קשר וקרדיטים מפורטים למפתח (חלון אודות)
- [ ] פלטפורמת שיתוף שירים מובנית (HollyFeed) לצפייה ביצירות של אחרים
- [ ] מנגנון לייקים, שיתופים ותגובות לשירי הקהילה
- [ ] שיתוף ישיר לרשתות חברתיות בלחיצה (WhatsApp, LinkedIn, Facebook, X)
- [ ] הולדת אתגרים שבועיים לכתיבה (Challenge) עם מתן פרס בטוקנים
- [ ] שיתוף אלבומים מלאים כפלייליסט יוטיוב או דף אינטרנט ציבורי
- [ ] הוספת "כרטיס אמן" (Artist Card) מעוצב שניתן להוריד כתמונה לרשתות
- [ ] קהילות פורום קטנות לפי סגנון ישיבתי (כמו ברסלב, חב"ד או הגבעות)
- [ ] מנגנון התראות בזמן אמת (Push Notifications) על שירי קהילה חדשים
- [ ] אפשרות להמלצת שיר שבועי על ידי צוות המנהלים במערכת
- [ ] יצירת קוד השרשה (Embed Code) להטמעת שירים ועטיפות באתרים אחרים

## 🎲 שולחן דיונים משותף, איחוד ומשחק (Collaboration & Multiplayer)
- [ ] הקמת "שולחן דיונים" (Discussion Board) ליצירה סימולטנית של שירים
- [ ] מנגנון איחוד משתמשים מרחוק לחדר שיחה אחד (Realtime Room System)
- [ ] עריכה משותפת בזמן אמת של המילים עם סמן צבעוני לכל יוצר
- [ ] אפשרות לקרב ראפ (Rap Battle) בין משתמשים בזמן אמת מבוסס ניקוד AI
- [ ] צ'אט קולי מובנה בחדרי הדיון להחלפת רעיונות מוזיקליים מהירה
- [ ] הוספת משחק קצב מובנה "תופס חרוזים" המשלב את המלים שנוצרו
- [ ] מוד קבוצתי של "משחק הברות" ללימוד חוקי החריזה בצורה מהנה
- [ ] מנגנון הצעות והצבעות בתוך השולחן המשותף על השורה הטובה ביותר
- [ ] אפשרות לבחירת "מנחה דיון" (Host) שמנהל את כתיבת השיר
- [ ] היסטוריית שינויים בחדר המשותף (Room Revision History)
- [ ] צ'אט טקסטואלית מובנה לצד הלוח לקשר ישיר בין היוצרים
- [ ] אפשרות לייצוא השיר המשותף ישירות לקבוצת וואטסאפ של חברי השולחן
- [ ] תמיכה בחיבור סמארטפונים מרובים כשולחן קבוצתי אחד (Multi-screen Table)
- [ ] כפתור "שלח ביקבוק" - זריקת רעיונות אקראיים ללוח של משתמש אחר
- [ ] הוספת תגים מיוחדים ליוצרים קבועים בשולחנות הדיונים

## 📈 סטטיסטיקה, מעקב ואנליטיקה (Analytics)
- [ ] הצגת סטטיסטיקות שימוש מתקדמות בטוקנים לכל משתמש
- [ ] גרף מודרני מבוסס Recharts המציג את כמות השורות שנכתבו לאורך זמן
- [ ] ניתוח המילים האהובות והשכיחות ביותר של המשתמש ביצירותיו
- [ ] לוח מנהל המציג משתמשים פעילים, כמות שירים שנוצרה וזמני שיא
- [ ] מדידת זמן יצירה ממוצע ושיפור המהירות מול מנועי ה-Gemini
- [ ] זיהוי חלוקת השפות המועדפות לכל אמן במחלקה
- [ ] הצגת אורך השירים המועדף במד צבעוני מותאם
- [ ] מעקב אחר אחוזי ההתנסויות המוצלחות מול עטיפות האלבום שיוצרו
- [ ] פיתוח דוח סוף שנה למשתמש (Wrapped Year Review) עם סיכום היצירה
- [ ] דף יעדים שבועיים (Metrics Tracker) לראפרים מתחילים

## ⚙️ אינטגרציות, ייצוא ומערכת (Integrations & Exports)
- [ ] ייצוא מילים לעיצוב PDF מהודר מוכן להדפסה עם עטיפת האלבום
- [ ] תמיכה בייצוא בפורמטים מרובים: TXT, DOCX, JSON
- [ ] זיהוי וחיבור חשבונות Spotify להעלאת הפקות ישירות
- [ ] אינטגרציה עם APIs של מנועי הפצת ליריקה כדי להזין את המילים לרשת
- [ ] פיוק ווידג'ט חיצוני (Embeddable Widget) להצגת השירים באתרים בלוגיים
- [ ] הטמעת מערכת שליחת מילים שבועית לניוזלטר במייל (Newsletter Integration)
- [ ] ייצוא קבצי אודיו מסונכרנים עם תת-כותרות בפורמט SRT/VTT
- [ ] יצירת ספריית פלאגינים הניתנת להורדה לפלטפורמות וורדפרס
- [ ] אינטגרציה עם Google Calendar לתזכורות של אתגרי יצירה
- [ ] דפי גיבוי ענן אוטומטיים ישירות ל-Google Drive
`;
export const CHANGELOG_CONTENT = `# יומן שינויים ועדכונים (Changelog)

## [1.7.0] - 2026-05-29
### נוסף
- **העשרת קובץ משימות (TODO):** הוספת מעל 100 משימות ושדרוגים עתידיים מפורטים המחולקים ל-8 קטגוריות נושאים מובנות לפיתוח המשך.
- **שדרוג מציג המשימות (TodoViewer):** תמיכה מלאה ברינדור ועיצוב כותרות קטגוריה וחלוקה לנושאים במקום דילוג עליהם, בתוספת איורים דקורטיביים.
- **אופטימיזציה למובייל (Refinement):** הטמעת מרווחים מופחתים לכפתורים ורכיבים לפי פרוטוקול המובייל המוצהר.

### שונה
- עדכון גרסת המערכת ל-1.7.0.
- סנכרון תצוגת המשימות בתוך רכיבי הדשבורד השונים בקבוצה.

## [1.6.0] - 2026-04-21
### נוסף
- **אופטימיזציה למובייל:** צמצום רווחים (margins/paddings) והתאמה טובה יותר למסכים קטנים.
- **דחיסה עיצובית:** שיפור נראות הממשק וצמצום שטחים מתים.

### שונה
- עדכון גרסה ל-1.6.0.
- עדכון רשימת המשימות (TODO).

## [1.5.0] - 2026-04-01
### נוסף
- **מערכת טוקנים:** מעקב אחר שימוש בטוקנים לכל משתמש והצגה בבר העליון.
- **תיקון יצירת עטיפות:** שיפור משמעותי ביציבות יצירת עטיפות אלבום ומניעת החזרת טקסט במקום תמונה.
- **מסמך TODO:** הוספת רשימת משימות ושדרוגים עתידיים לניהול פיתוח המערכת.
- **אודות משופר:** הוספת פרטי קשר מלאים, לינקים לרשתות חברתיות וחיבור ישיר לוואטסאפ.
- **תמיכה בעברית:** שיפור התמיכה ב-RTL ובניקוד בכל חלקי המערכת.

### שונה
- עדכון גרסה ל-1.5.0.
- שיפור נראות מרנדר יומן האירועים.

## [1.4.0] - 2026-03-31
### נוסף
- **היסטוריית שירים:** מקטע חדש המציג את כל השירים שנוצרו על ידי המשתמש.
- **טעינת שירים:** אפשרות לטעון שיר מההיסטוריה ישירות לממשק היצירה.
- **התראות Sonner:** החלפת כל חלונות ה-alert במערכת התראות מודרנית ונעימה.

## [1.3.0] - 2026-03-30
### נוסף
- **תאריכי יעד ומיון:** הוספת אפשרות להגדיר תאריכי יעד לשירים ומיון הספרייה.
- **שמירת סגנונות מותאמים:** ניתן לשמור סגנונות שנוצרו לשימוש חוזר.
- **ניהול אלבומים:** בחירה או יצירה של אלבום בעת שמירת שיר.
- **ממשק מידע משופר:** ארגון מחדש של מקטעי המידע (מניפסט, מטרות, תהליך, רמות) בממשק טאבים נקי.
`;

