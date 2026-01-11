const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// The Decision Logic API
app.post('/api/analyze', (req, res) => {
    const { privacy } = req.body;

    // 1. Define the Options
    let candidates = [
        {
            id: 'openai',
            name: 'OpenAI GPT-4o',
            type: 'Public API',
            baseScore: 90,
            reasons: [],
            tags: ['Smart', 'Cloud']
        },
        {
            id: 'llama',
            name: 'Llama 3 (Local)',
            type: 'Private On-Prem',
            baseScore: 70,
            reasons: [],
            tags: ['Private', 'Secure']
        },
        {
            id: 'azure',
            name: 'Azure OpenAI',
            type: 'Enterprise Cloud',
            baseScore: 80,
            reasons: [],
            tags: ['Compliant', 'Hybrid']
        }
    ];

    // 2. Apply Trade-off Logic
    candidates = candidates.map(model => {
        let score = model.baseScore;
        let reasons = [];

        if (privacy === 'strict') {
            if (model.id === 'openai') {
                score -= 50;
                reasons.push("CRITICAL: Public API sends data externally.");
            }
            if (model.id === 'llama') {
                score += 25;
                reasons.push("PERFECT FIT: Data never leaves your machine.");
            }
            if (model.id === 'azure') {
                score += 10;
                reasons.push("Good compromise: HIPAA compliant.");
            }
        } else {
            // Standard privacy
            if (model.id === 'openai') {
                reasons.push("Best performance for general tasks.");
            }
        }

        return { ...model, score, reasons };
    });

    // 3. Sort Results
    candidates.sort((a, b) => b.score - a.score);

    res.json({ results: candidates });
});

app.listen(PORT, () => {
    console.log(`Decision Engine running on http://localhost:${PORT}`);
});