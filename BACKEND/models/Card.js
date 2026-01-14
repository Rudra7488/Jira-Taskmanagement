const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  level: {
    type: String,
    required: true,
    enum: ['BILLING', 'ACCOUNTS', 'FORMS', 'FEEDBACK']
  },
  attachments: [{
    type: String // URL to image in Cloudinary
  }],
  assignee: {
    type: String,
    trim: true
  },
  columnId: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
cardSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Card', cardSchema);