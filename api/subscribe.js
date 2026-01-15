// Vercel Serverless Function - GetResponse Subscribe
// Dodaje kontakt do listy MYWAY-NEWSLETTER

export default async function handler(req, res) {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { email, name } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    // GetResponse API
    const API_KEY = process.env.GETRESPONSE_API_KEY;
    const CAMPAIGN_ID = 'LxdSG'; // MYWAY-NEWSLETTER

    try {
        const response = await fetch('https://api.getresponse.com/v3/contacts', {
            method: 'POST',
            headers: {
                'X-Auth-Token': `api-key ${API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                name: name || undefined,
                campaign: {
                    campaignId: CAMPAIGN_ID
                },
                dayOfCycle: 0 // Trigger autoresponder immediately
            }),
        });

        if (response.ok) {
            return res.status(200).json({ success: true, message: 'Subscribed successfully' });
        }

        const errorData = await response.json();

        // Handle duplicate contact
        if (errorData.code === 1008) {
            return res.status(200).json({ success: true, message: 'Already subscribed' });
        }

        console.error('GetResponse error:', errorData);
        return res.status(400).json({ error: errorData.message || 'Subscription failed' });

    } catch (error) {
        console.error('Server error:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}
