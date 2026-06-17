const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  imageUrl: {
    type: String,
    required: true,
    trim: true // Storing only lightweight CDN URLs (Unsplash/Imgur)
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isAvailable: {
    type: Boolean,
    default: true
  }
}, { 
  timestamps: true 
});

// Composite/Individual Indexes to speed up queries
MenuItemSchema.index({ category: 1 });
MenuItemSchema.index({ isActive: 1 });
MenuItemSchema.index({ name: 1 });

module.exports = mongoose.model('MenuItem', MenuItemSchema);