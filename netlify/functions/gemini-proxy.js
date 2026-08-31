const GEMINI_KEYS = [
    process.env.GEMINI_API_KEY_1,
    process.env.GEMINI_API_KEY_2,
    process.env.GEMINI_API_KEY_3,
    process.env.GEMINI_API_KEY_4,
    process.env.GEMINI_API_KEY_5,
].filter(Boolean);

exports.handler = async function (event) {
    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 204,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Allow-Methods': 'POST, OPTIONS',
            },
            body: '',
        };
    }

    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
    }

    if (GEMINI_KEYS.length === 0) {
        return {
            statusCode: 503,
            body: JSON.stringify({ error: 'No Gemini API keys configured on server.' }),
        };
    }

    let requestBody;
    try {
        requestBody = JSON.parse(event.body);
    } catch {
        return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON body' }) };
    }

    const { contents, model } = requestBody;
    if (!contents || !Array.isArray(contents)) {
        return { statusCode: 400, body: JSON.stringify({ error: 'contents array required' }) };
    }

    const geminiModel = model || 'gemini-3.5-flash-lite';
    let lastError = null;

    for (let i = 0; i < GEMINI_KEYS.length; i++) {
        const key = GEMINI_KEYS[i];
        try {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${key}`;
            const geminiRes = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents }),
            });

            if (geminiRes.ok) {
                const data = await geminiRes.json();
                return {
                    statusCode: 200,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data),
                };
            }

            const errData = await geminiRes.json().catch(() => ({}));
            lastError = `Key ${i + 1}: HTTP ${geminiRes.status} - ${errData.error?.message || 'unknown'}`;

            if (geminiRes.status === 429 || geminiRes.status === 401 || geminiRes.status === 403) {
                continue;
            }

            break;
        } catch (networkErr) {
            lastError = `Key ${i + 1}: network error - ${networkErr.message}`;
            continue;
        }
    }

    return {
        statusCode: 503,
        body: JSON.stringify({
            error: 'All Gemini API keys exhausted',
            detail: lastError,
        }),
    };
};
