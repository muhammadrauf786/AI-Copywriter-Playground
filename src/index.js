const express = require('express');
const { OpenAI } = require('openai');
const path = require('path');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Apply rate limiting: max 20 requests per 15 minutes
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 20,
  message: { error: 'Too many requests from this IP, please try again after 15 minutes' }
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/', apiLimiter);

let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

const TEMPLATES = {
  pas: "Problem, Agitate, Solution (PAS) framework. Identify a problem, agitate that problem, and then present the solution.",
  aida: "Attention, Interest, Desire, Action (AIDA) framework. Grab attention, build interest, create desire, and call to action.",
  facebook_ad: "Facebook Ad copy. Needs a catchy hook, engaging body, and strong call-to-action with emojis.",
  cold_email: "Cold Email template. Needs a compelling subject line, brief introduction, clear value proposition, and a soft call to action.",
  blog_intro: "Blog Post Intro. Needs to hook the reader, state the article's purpose, and encourage them to read more."
};

app.post('/api/generate-copy', async (req, res) => {
  const { prompt, template, tone } = req.body;

  if (!prompt || !template || !tone) {
    return res.status(400).json({ error: 'Prompt, template, and tone are required' });
  }

  if (!TEMPLATES[template]) {
    return res.status(400).json({ error: 'Invalid template selected' });
  }

  if (!openai) {
    return res.status(500).json({ error: 'OpenAI API key not configured' });
  }

  try {
    const systemInstruction = `You are an expert marketing copywriter. Generate copy based on the following template structure: ${TEMPLATES[template]}. 
The required tone for this copy is: ${tone}.
Keep the output professional, engaging, and directly applicable to marketing.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemInstruction },
        { role: 'user', content: prompt }
      ],
    });

    const result = completion.choices[0].message.content;
    res.json({ copy: result });
  } catch (error) {
    console.error('OpenAI API error:', error);
    res.status(500).json({ error: 'Failed to generate copy.' });
  }
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`AI Copywriter Playground running at http://localhost:${port}`);
  });
}

module.exports = app;
