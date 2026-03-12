const channels = require('./data');

module.exports = function handler(req, res) {
    // CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { id } = req.query;

    // GET /api/channels?id=willow  →  single channel
    if (id) {
        const channel = channels[id];
        if (!channel) {
            return res.status(404).json({ error: 'Channel not found', id });
        }
        return res.status(200).json({ id, ...channel });
    }

    // GET /api/channels  →  all channels
    return res.status(200).json(channels);
};
