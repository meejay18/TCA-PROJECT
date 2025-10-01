const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
  paymentMethod:{
    type:String,
    required:true
  },
  totalAmount:{
    type:Number,
    
  },
  userId: {
        type: mongoose.SchemaTypes.ObjectId,
        ref: 'users',
        
      },
}, {timestamps:true})

const orderModel = mongoose.model('orders', orderSchema)

module.exports = orderModel