/* Writes _dev/corong/prompts.md: one image prompt per bank v2 question, for Gemini.
   Same look as assets/art/q/q01-q30 (reference: q12.jpg, q21.jpg). node _dev/corong/prompts.cjs */
const fs = require('fs'), path = require('path');
const STYLE = 'Hand-drawn illustration with confident dark ink outlines and soft, warm watercolour-style flat colour fills, like a detailed editorial storybook drawing. Wide landscape 16:9 frame, eye-level view, rich background detail, natural daylight, warm greens, terracotta, soft blues and sunny yellows. Characters are Indonesian teenagers (SMP/SMA age) with varied skin tones and hairstyles; some girls wear a hijab; school uniforms (white shirt with grey or blue) or casual clothes as the scene needs. Friendly, curious expressions. No text, letters, numbers, signs with writing, logos or watermarks anywhere in the image.';
const files = ['router', 'S', 'T', 'K', 'P', 'E', 'H', 'D', 'A', 'tambahan'];
let out = `# Prompt gambar bank soal v2 (Gemini)\n\nSimpan tiap gambar sebagai \`assets/art/q/<id>.jpg\` (800×446). Lampirkan q12.jpg sebagai contoh gaya.\n\n**Blok gaya (sama untuk semua):** ${STYLE}\n\n`;
let n = 0;
for (const f of files) for (const q of JSON.parse(fs.readFileSync(path.join(__dirname, 'bank', f + '.json'), 'utf8'))) {
  n++; out += `## ${q.id}\n${q.img.scene}\n\n\`\`\`\n${q.img.prompt.trim()} ${STYLE}\n\`\`\`\n\n`;
}
fs.writeFileSync(path.join(__dirname, 'prompts.md'), out); console.log('prompts.md:', n, 'prompt');
