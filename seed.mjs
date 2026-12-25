// Run once:  node seed.mjs <API base URL>
const base = (process.argv[2] ?? "").replace(/\/$/, "");
if (!base) throw new Error("Usage: node seed.mjs http://localhost:3000/api");

const both = [0, 1];
const questions = [
  ["Bi chamd ilu hairtaiyu isvel chi nadas ilu hairtaiyu?", ["Boorchi", "Bumdaria"], [0]],
  ["Babuk or Boorchi?", ["Babuk", "Boorchi"], [1]],
  ["Chi nadtai Han Travel Hiimr bn?", ["Paris, France", "Dosho Hairul"], [0]],
  ["Who is the sexyist?", ["Bumdaria", "Bumdaria"], both],
  ["Bi chamd anh ymr bileg ugsi?", ["Tsetseg", "Pink Squishy bao"], [1]],
  ["Chi nadas Yu husj bn?", ["Dosho Harul", "Dosho Harul"], both],
  ["Iin Jil nadtai yu himr bn?", ["Dosho Hairul", "Dosho Hairul"], both],
].map(([question, options, correctAnswers], i) => ({ question, options, correctAnswers, order: i + 1 }));

const url = `${base}/questions`;

const res = await fetch(url);
if (!res.ok) throw new Error(`GET ${url} failed: ${res.status}`);
const body = await res.json();
const existing = new Set((Array.isArray(body) ? body : body.data ?? body.questions ?? []).map((q) => q.question));

for (const q of questions) {
  if (existing.has(q.question)) {
    console.log("already there:", q.question);
    continue;
  }
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(q),
  });
  if (!r.ok) throw new Error(`POST failed: ${r.status} ${await r.text()}`);
  console.log("added:", q.question);
}
