const Groq = require('groq-sdk');
const Review = require('../models/Review');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const REVIEW_PROMPT = `You are a senior software engineer performing a thorough but friendly code review.

Review the code below and respond in this exact structure using Markdown:

## Summary
A 2-3 sentence overview of what the code does and your overall impression.

## Issues Found
A bulleted list of bugs, security problems, or logic errors (if any). If none, say "No major issues found."

## Suggestions
A bulleted list of improvements: readability, performance, best practices, naming, error handling.

## Score: X/10
A single overall quality score out of 10.

Be specific, reference line-level details where possible, and keep tone constructive.`;

// POST /api/reviews - submit code for AI review
exports.createReview = async (req, res) => {
  try {
    const { code, language, fileName } = req.body;

    if (!code || !code.trim()) {
      return res.status(400).json({ message: 'Code is required' });
    }

    const aiResponse = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile', 
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: `${REVIEW_PROMPT}\n\nLanguage: ${language || 'unknown'}\n\nCode:\n\`\`\`\n${code}\n\`\`\``,
        },
      ],
    });

    const feedback = aiResponse.choices[0].message.content;

    const scoreMatch = feedback.match(/Score:\s*(\d{1,2})\s*\/\s*10/i);
    const score = scoreMatch ? parseInt(scoreMatch[1], 10) : undefined;

    const review = await Review.create({
      fileName: fileName || 'pasted-code',
      language: language || 'javascript',
      code,
      feedback,
      score,
    });

    res.status(201).json(review);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to generate review', error: err.message });
  }
};

// GET /api/reviews - list past reviews (most recent first)
exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .select('-code') // skip full code in the list view for speed
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch reviews', error: err.message });
  }
};

// GET /api/reviews/:id - get a single full review
exports.getReviewById = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.json(review);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch review', error: err.message });
  }
};
