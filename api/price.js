export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  const { symbol, token, account } = req.query;
  if (!symbol || !token || !account) return res.status(400).json({ error: 'missing params' });
  try {
    const url = `https://mt-market-data-api-v1.agiliumtrade.ai/users/current/accounts/${account}/symbols/${encodeURIComponent(symbol)}/current-price`;
    const r = await fetch(url, { headers: { 'auth-token': token } });
    const text = await r.text();
    res.status(r.status).send(text);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
