const mongoose = require('mongoose');
const crypto = require('crypto');

const OrderItemSchema = new mongoose.Schema({
  menuItemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MenuItem',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  priceAtOrder: {
    type: Number,
    required: true,
    min: 0
  }
}, { _id: false }); // Disable internal IDs for subdocuments to minimize document size

const OrderSchema = new mongoose.Schema({
  publicOrderId: {
    type: String,
    required: true,
    unique: true
  },
  customerName: {
    type: String,
    required: true,
    trim: true
  },
  items: [OrderItemSchema],
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  paymentMethod: {
    type: String,
    enum: ['Cash', 'Counter Payment', 'Digital'],
    default: 'Counter Payment'
  },
  status: {
    type: String,
    enum: ['Pending', 'Preparing', 'Ready for Pickup', 'Completed', 'Cancelled'],
    default: 'Pending'
  }
}, { 
  timestamps: true 
});

// Optimizing lookups for real-time order dashboard and tracking page
OrderSchema.index({ status: 1 });
OrderSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Order', OrderSchema);