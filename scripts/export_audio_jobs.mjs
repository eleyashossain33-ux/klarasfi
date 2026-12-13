import fs from 'node:fs';
import path from 'node:path';
import {
  VOCAB_CARDS,
  DAY1_SOUNDS,
  DAY1_NUMBERS,
  DAY1_DAYS,
  SENTENCE_PUZZLES,
  READING_TASKS,
  LISTENING_TASKS,
  WRITING_TASKS,
  SPEAKING_TASKS,
  SWEDEN_ROLEPLAYS,
  MOCK_EXAM_QUESTIONS,
  SWEDISH_ALPHABET,
  PHONICS_RULES,
} from '../src/data/curriculum.js';
import { VOICE_SCENARIOS } from '../src/data/voiceScenarios.js';
import { GUIDED_LESSONS } from '../src/data/lessons.js';
import {
  IRREGULAR_VERBS,
  GRAMMAR_MASTERBOOK,
  SWEDEN_SOCIETY_MODULES,
} from '../src/data/proMasterPack.js';
import { REAL_LIFE_MISSIONS } from '../src/data/realLifeMissions.js';

function normalizeKey(rawText) {
  return rawText
    .replace(/\bt\.ex\./gi, 'till exempel')
    .replace(/\bo\.s\.v\.|\bosv\./gi, 'och så vidare')
    .replace(/\bp\.g\.a\.|\bpga\b/gi, 'på grund av')
    .replace(/\bbl\.a\./gi, 'bland annat')
    .replace(/\bkl\.\s*/gi, 'klockan ')
    .replace(/\bSFI\b/g, 'S F I')
    .replace(/\b1177\b/g, 'elva sjuttiosju')
    .replace(/(\d{2})\.(\d{2})\s*[–-]\s*(\d{2})\.(\d{2})/g, '$1 $2 till $3 $4')
    .replace(/(\d{2})\.(\d{2})/g, '$1 $2')
    .replace(/\s*\/\s*/g, ' eller ')
    .replace(/\.\.\./g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

const items = [];
const add = (id, rawText, voice = 'sv-SE-SofieNeural') => {
  const spoken = normalizeKey(rawText);
  items.push({ id, raw: rawText, spoken, voice });
};

add('hero-intro', 'Hej! Jag heter Nadia och jag lär mig svenska.');
add('voice-test', 'Hej! Nu lyssnar du på tydlig rikssvenska.');

for (const w of VOCAB_CARDS) {
  add(`vocab-${w.id}`, `${w.swedish}. ${w.example}`);
  add(`wordonly-${w.id}`, w.swedish);
}
for (const s of DAY1_SOUNDS) {
  add(s.id, s.sample);
}
for (const n of DAY1_NUMBERS) {
  add(n.id, n.swedish);
}
for (const d of DAY1_DAYS) {
  add(d.id, d.swedish);
}
for (const a of SWEDISH_ALPHABET) {
  add(`alpha-${a.letter.toLowerCase()}`, `${a.letter}. ${a.sample}`);
}
for (const pr of PHONICS_RULES) {
  add(pr.id, pr.sample);
}
for (const spuz of SENTENCE_PUZZLES) {
  add(`puzzle-${spuz.id}`, spuz.spoken);
}
for (const r of READING_TASKS) {
  add(r.id, r.passage);
}
for (const l of LISTENING_TASKS) {
  const voice = l.id === 'listen-3' ? 'sv-SE-MattiasNeural' : 'sv-SE-SofieNeural';
  add(l.id, l.script, voice);
}
for (const wr of WRITING_TASKS) {
  const voice = wr.id === 'write-3' ? 'sv-SE-MattiasNeural' : 'sv-SE-SofieNeural';
  add(wr.id, wr.modelAnswer, voice);
}
for (const sp of SPEAKING_TASKS) {
  add(`${sp.id}-prompt`, sp.promptSv);
  add(`${sp.id}-turn1`, sp.partnerTurn1, 'sv-SE-MattiasNeural');
  add(`${sp.id}-followup`, sp.partnerFollowUp, 'sv-SE-MattiasNeural');
}
for (const rp of SWEDEN_ROLEPLAYS) {
  add(rp.id, rp.lines.map((l) => l.sv).join('. '));
}
for (const mq of MOCK_EXAM_QUESTIONS) {
  if (mq.audioScript) add(mq.id, mq.audioScript);
}
for (const vc of VOICE_SCENARIOS) {
  vc.turns.forEach((turn, idx) => {
    add(`${vc.id}-t${idx + 1}-ai`, turn.aiPrompt, vc.voice);
    add(`${vc.id}-t${idx + 1}-gradea`, turn.gradeAUpgrade, vc.voice);
    turn.quickReplies.forEach((qr, qIdx) => {
      add(`${vc.id}-t${idx + 1}-qr${qIdx + 1}`, qr.sv, 'sv-SE-SofieNeural');
    });
  });
}
for (const lesson of GUIDED_LESSONS) {
  lesson.phrases.forEach((p, idx) => {
    add(`${lesson.id}-p${idx + 1}`, p.sv, idx % 2 === 1 ? 'sv-SE-MattiasNeural' : 'sv-SE-SofieNeural');
  });
}
for (const verb of IRREGULAR_VERBS) {
  add(verb.id, `${verb.inf}, ${verb.pres}, ${verb.pret}, ${verb.sup}`);
}
for (const rule of GRAMMAR_MASTERBOOK) {
  add(rule.id, rule.audioExample || rule.example);
}
SWEDEN_SOCIETY_MODULES.forEach((mod, idx) => {
  add(mod.id, mod.swedishText, idx % 2 === 1 ? 'sv-SE-MattiasNeural' : 'sv-SE-SofieNeural');
});
REAL_LIFE_MISSIONS.forEach((mission, mIdx) => {
  mission.steps.forEach((step) => {
    if (step.audioText) {
      add(`mission-${step.id}`, step.audioText, mIdx % 2 === 1 ? 'sv-SE-MattiasNeural' : 'sv-SE-SofieNeural');
    }
  });
});

const outPath = path.resolve('scripts/audio_jobs.json');
fs.writeFileSync(outPath, JSON.stringify(items, null, 2), 'utf8');
console.log(`Prepared ${items.length} Swedish audio jobs.`);
