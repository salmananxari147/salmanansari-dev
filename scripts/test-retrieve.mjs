import { readFileSync } from 'node:fs';
import { retrieve } from '../src/lib/retrieve.js';

const knowledge = JSON.parse(readFileSync(new URL('../src/generated/knowledge.json', import.meta.url), 'utf8'));
const qs = [
  ['What does Salman do?', ''],
  ['Show me his projects', ''],
  ['Which technologies?', ''],
  ['Can I hire him?', ''],
  ['Education', ''],
  ['what is your name', ''],
  ['do you know react', ''],
  ['where are you from', ''],
  ['are you available', ''],
  ['show me your projects', ''],
  ['tell me about yourself', ''],
  ['kya skills hain', ''],
  ['aap kahan rehte ho', ''],
  ['php projects', ''],
  ['nexaflow', ''],
  ['do you make websites', ''],
  ['can you build a website', ''],
  ['more details', 'Show me his projects'],
  // Roman Urdu queries
  ['salman kahan rehta hai', ''],
  ['kya salman react janta hai?', ''],
  ['salam', ''],
  ['kya haal hai', ''],
  ['website banwani hai', ''],
  ['experience kitna hai', ''],
  ['rabta kaise karein', ''],
  ['salman kaun hai', ''],
  ['apka naam kya hai', ''],
  ['kya freelance kaam karte ho', ''],
];

let failed = 0;
for (const [q, prev] of qs) {
  const r = retrieve(q, knowledge, prev);
  const mark = r.matched ? 'OK' : 'NO';
  if (!r.matched) failed += 1;
  console.log(`${mark} ${JSON.stringify(q)} => ${r.text.slice(0, 90).replace(/\n/g, ' ')}`);
}
process.exit(failed ? 1 : 0);
