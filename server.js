require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());

const OPENAI_KEY = process.env.OPENAI_API_KEY;

app.post('/api/categorize', async (req, res) => {
  try {
    const { text } = req.body;
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'Short category only.' },
          { role: 'user', content: text }
        ],
        max_tokens: 16,
        temperature: 0
      })
    });
    const j = await resp.json();
    res.json({ category: j.choices?.[0]?.message?.content?.trim() });
  } catch(e){
    res.status(500).json({error:"server error"});
  }
});

app.listen(4000, ()=>console.log("Backend running"));
