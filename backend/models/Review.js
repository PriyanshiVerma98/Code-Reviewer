const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    fileName: { type: String, default: 'pasted-code' },
    language: { type: String, default: 'javascript' },
    code: { type: String, required: true },
    feedback: { type: String, required: true },
    score: { type: Number }, // overall score out of 10, parsed from AI response
  },
  { timestamps: true }
);

module.exports = mongoose.model('Review', reviewSchema);
