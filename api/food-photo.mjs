// Vercel serverless function: estimates the foods on a plate from a photo.
// POST { image: <base64 JPEG>, lang: 'en' | 'he' } → { items: [{ name, grams, kcal, protein, carbs, fat }], note }
// Needs ANTHROPIC_API_KEY in the Vercel project's environment variables; without it, answers 501 and the app says so.
import Anthropic from '@anthropic-ai/sdk';

const SCHEMA = {
  type: 'object',
  properties: {
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          grams: { type: 'number' },
          kcal: { type: 'number' },
          protein: { type: 'number' },
          carbs: { type: 'number' },
          fat: { type: 'number' },
        },
        required: ['name', 'grams', 'kcal', 'protein', 'carbs', 'fat'],
        additionalProperties: false,
      },
    },
    note: { type: 'string' },
  },
  required: ['items', 'note'],
  additionalProperties: false,
};

const SYSTEM = `You estimate the nutrition of meals from photos for a strength-training app.
List each distinct food or drink you can see, with your best estimate of the portion in grams and the calories, protein, carbs and fat in that portion (not per 100 g).
Judge portion size from the plate, cutlery and hands in the photo, and assume typical home or restaurant recipes, including cooking oil you cannot see.
If the photo shows no food, return an empty items list and say so in note.
Otherwise keep note to one short sentence on the biggest uncertainty, such as a sauce or a hidden ingredient.`;

const MAX_B64 = 2_000_000; // about 1.5 MB of JPEG; the app sends about 150 KB
const num = (v, max) => Math.max(0, Math.min(max, Math.round((Number(v) || 0) * 10) / 10));

export default async function handler(req, res) {
  // GET tells the app whether meal photos are switched on, without revealing anything about the key.
  if (req.method === 'GET') {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ ready: !!process.env.ANTHROPIC_API_KEY });
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Use POST.' });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(501).json({ error: 'Meal photos are not set up: add ANTHROPIC_API_KEY in Vercel.' });
  }
  // Only the app itself may call this, so the key is not an open proxy for other sites.
  const origin = req.headers.origin;
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  if (origin) {
    let ok = false;
    try { ok = new URL(origin).host === host; } catch {}
    if (!ok) return res.status(403).json({ error: 'Not allowed.' });
  }

  const body = typeof req.body === 'string' ? safeJson(req.body) : req.body || {};
  const image = body.image;
  if (typeof image !== 'string' || image.length < 100 || image.length > MAX_B64 || !/^[A-Za-z0-9+/=]+$/.test(image)) {
    return res.status(400).json({ error: 'Send one JPEG photo.' });
  }
  const he = body.lang === 'he';

  const client = new Anthropic();
  try {
    const msg = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 8000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
      system: SYSTEM,
      messages: [{
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: image } },
          { type: 'text', text: he ? 'Estimate this meal. Write the food names and the note in Hebrew.' : 'Estimate this meal.' },
        ],
      }],
    });

    if (msg.stop_reason === 'refusal') {
      return res.status(422).json({ error: he ? 'לא ניתן לנתח את התמונה הזו.' : 'This photo could not be analysed.' });
    }
    const text = msg.content.find((b) => b.type === 'text');
    const out = text && msg.stop_reason !== 'max_tokens' ? safeJson(text.text) : null;
    if (!out || !Array.isArray(out.items)) {
      return res.status(502).json({ error: he ? 'לא הצלחנו לקרוא את הצלחת. נסו שוב.' : 'Could not read the plate. Try again.' });
    }
    const items = out.items.slice(0, 12).map((x) => ({
      name: String(x.name || '').slice(0, 60),
      grams: num(x.grams, 3000),
      kcal: num(x.kcal, 5000),
      protein: num(x.protein, 500),
      carbs: num(x.carbs, 800),
      fat: num(x.fat, 400),
    }));
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ items, note: String(out.note || '').slice(0, 200) });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) {
      return res.status(429).json({ error: he ? 'יותר מדי בקשות. נסו שוב בעוד דקה.' : 'Too many requests. Try again in a minute.' });
    }
    if (e instanceof Anthropic.AuthenticationError) {
      return res.status(500).json({ error: 'The Anthropic API key in Vercel is not valid.' });
    }
    if (e instanceof Anthropic.APIError) {
      console.error('Anthropic API error', e.status, e.message);
      return res.status(502).json({ error: he ? 'שירות זיהוי התמונות לא זמין כרגע.' : 'The photo service is not available right now.' });
    }
    console.error(e);
    return res.status(500).json({ error: he ? 'משהו השתבש.' : 'Something went wrong.' });
  }
}

function safeJson(s) {
  try { return JSON.parse(s); } catch { return null; }
}
