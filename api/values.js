// /api/values — FantasyCalc proxy (Superflex dynasty)
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'public, s-maxage=1800'); // cache 30 min on Vercel edge
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  try {
    const r = await fetch(
      'https://fantasycalc.com/api/values/current?leagues=1&isSuperflex=true',
      { headers: { 'User-Agent': 'Mozilla/5.0 dynasty-engine/1.0' } }
    );
    if (!r.ok) throw new Error(`FantasyCalc ${r.status}`);
    const data = await r.json();
    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: String(e.message || e) });
  }
};
