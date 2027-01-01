// Add the order number with country code, e.g. '919800000000'
export const WHATSAPP = '';

const raw: [string, string, string, string?][] = [
  ['Haryanvi', 'घणी टेंशन', 'ना ल्या कर'],
  ['Haryanvi', 'म्हारी मर्जी', 'म्हारा स्टाइल'],
  ['Haryanvi', 'देसी सा', 'पर सस्ता कोनी'],
  ['Haryanvi', 'दूध-दही', 'आला सिस्टम'],
  ['Hindi', 'टेंशन मत ले', 'चाय ले'],
  ['Hindi', 'सादा रहो', 'मस्त रहो'],
  ['Hindi', 'घर का खाना', 'सबसे सुहाना'],
  ['Hindi', 'आज नहीं', 'कल पक्का'],
  ['Motivation', 'FOCUS ON GOALS', 'NOT HOLES', 'donut'],
  ['Motivation', 'START NOW', 'FIX LATER'],
  ['Motivation', 'SMALL STEPS', 'BIG DREAMS'],
  ['Motivation', 'अपना टाइम', 'खुद बनाएंगे'],
  ['Students', 'पढ़ाई चालू है', 'डिस्टर्ब ना करें'],
  ['Students', 'एक पेज और', 'फिर सोऊँगा'],
  ['Students', 'FUTURE DOCTOR', 'IN PROGRESS'],
  ['Students', 'SYLLABUS', 'VS ME'],
  ['Funny', '5 MINUTE', 'MORE'],
  ['Funny', 'LOW BATTERY', 'PLEASE FEED'],
  ['Funny', 'मैं आलसी नहीं', 'एनर्जी सेवर हूँ'],
  ['Funny', 'NETWORK', 'NOT FOUND'],
  ['Minimal', 'सुकून', '• • •'],
  ['Minimal', 'BREATHE', 'slowly'],
  ['Minimal', 'देसी', 'est. India'],
  ['Minimal', 'CHAI', '& calm'],
];

const accents = ['#FF9F1C', '#FFD23F', '#4ADE80', '#FF5FA2'];

export const designs = raw.map(([category, top, bottom, art], i) => ({
  id: i + 1,
  category,
  top,
  bottom,
  art,
  accent: accents[i % accents.length],
  title: `${top} ${bottom}`,
}));

export type ShopDesign = (typeof designs)[number];
