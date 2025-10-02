const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
    },
    reference: {
      type: String,
      unique: true,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ['pending', 'success', 'failed'],
      default: 'pending',
    },
    customerId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'users',
      required: true,
    },
    restaurantId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'restaurants',
      required: true,
    },
  },
  { timestamps: true }
)

const transactionModel = mongoose.model('transactions', transactionSchema)
module.exports = transactionModel
