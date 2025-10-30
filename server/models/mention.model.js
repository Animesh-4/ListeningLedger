const mongoose = require('mongoose');

const MentionSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, "A mention must have text"],
    trim: true,
  },
  isCompleted: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Mention', MentionSchema);