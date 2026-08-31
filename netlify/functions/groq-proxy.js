const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';

const GROQ_KEYS = [
    process.env.GROQ_API_KEY_1,
    process.env.GROQ_API_KEY_2,
    process.env.GROQ_API_KEY_3,
    process.env.GROQ_API_KEY_4,
    process.env.GROQ_API_KEY_5,
    process.env.GROQ_API_KEY_6,
    process.env.GROQ_API_KEY_7,
    process.env.GROQ_API_KEY_8,
    process.env.GROQ_API_KEY_9,
].filter(Boolean);

exports.handler = async function (event) {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
    }

    if (GROQ_KEYS.length === 0) {
        return {
            statusCode: 503,
            body: JSON.stringify({ error: 'No Groq API keys configured on server.' }),
        };
    }

    let requestBody;
    try {
        requestBody = JSON.parse(event.body);
    } catch {
        return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON body' }) };
    }

    const { messages, model, temperature, max_tokens, top_p } = requestBody;
    if (!messages || !Array.isArray(messages)) {
        return { statusCode: 400, body: JSON.stringify({ error: 'messages array required' }) };
    }

    let lastError = null;

    for (let i = 0; i < GROQ_KEYS.length; i++) {
        const key = GROQ_KEYS[i];
        try {
            const groqRes = await fetch(GROQ_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${key}`,
                },
                body: JSON.stringify({
                    model: model || 'llama-3.3-70b-versatile',
                    messages,
                    temperature: temperature ?? 0.7,
                    max_tokens: max_tokens ?? 2000,
                    top_p: top_p ?? 0.95,
                }),
            });

            if (groqRes.ok) {
                const data = await groqRes.json();
                return {
                    statusCode: 200,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data),
                };
            }

            const errData = await groqRes.json().catch(() => ({}));
            lastError = `Key ${i + 1}: HTTP ${groqRes.status} - ${errData.error?.message || 'unknown'}`;

            // rate-limit or auth error — try next key
            if (groqRes.status === 429 || groqRes.status === 401 || groqRes.status === 403) {
                continue;
            }

            // non-retriable error (bad request, etc.) — fail fast
            break;
        } catch (networkErr) {
            lastError = `Key ${i + 1}: network error - ${networkErr.message}`;
            continue;
        }
    }

    return {
        statusCode: 503,
        body: JSON.stringify({
            error: 'All Groq API keys exhausted',
            detail: lastError,
        }),
    };
};
