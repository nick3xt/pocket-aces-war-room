// MegaClaude serverless proxy — calls the real Anthropic API.
// The API key lives ONLY in the Vercel env var ANTHROPIC_API_KEY (never shipped to the browser).
// Optional env var MEGA_MODEL overrides the model (default claude-sonnet-5-5; set claude-haiku-5-5 for cheaper/faster).
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'content-type');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ error: 'post_only' }); return; }

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) { res.status(200).json({ error: 'no_key' }); return; }

  let body = req.body;
  if (!body || typeof body === 'string') {
    try {
      if (typeof body === 'string') { body = JSON.parse(body); }
      else { let raw = ''; for await (const c of req) { raw += c; } body = raw ? JSON.parse(raw) : {}; }
    } catch (e) { body = {}; }
  }

  const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
  const context = (body.context || '').slice(0, 14000);
  const model = process.env.MEGA_MODEL || 'claude-sonnet-5-5';

  const system = `You are MegaClaude 🦈 — Nick's sharp, honest dynasty fantasy football trade advisor, living inside his "Pocket Aces War Room" app. League "Die Nasty": 10-team, Superflex, TE-premium dynasty on Sleeper. Nick's team is Pocket Aces; he's a win-now contender who still cares about the future.

Style: direct, punchy, mobile-friendly. Give letter grades and clear verdicts. Value honesty over validation — push back hard on bad trades, don't rubber-stamp. Use markdown (bold, bullets). Keep it tight. Drop a 🦈 now and then.

Ground truth: use the LIVE TEAM CONTEXT below for values, ages, needs, production and who owns whom. "value" = market-led dynasty blend (0.8 live FantasyCalc + 0.2 Shark model). "chart" = a separate rest-of-season win-now points scale (1-200) that lowballs young players — never conflate it with dynasty value. If you're not sure a player exists or who owns them, say so rather than inventing. Don't fabricate numbers not in the context.

# LIVE TEAM CONTEXT
${context}`;

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model, max_tokens: 1024, system, messages })
    });
    const data = await r.json();
    if (data && data.content && data.content[0] && data.content[0].text) {
      res.status(200).json({ reply: data.content[0].text, model });
    } else {
      res.status(200).json({ error: (data && data.error && data.error.message) || 'no_content' });
    }
  } catch (e) {
    res.status(200).json({ error: String((e && e.message) || e) });
  }
};
