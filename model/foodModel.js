const mongoose = require('mongoose')

const foodSchema = new mongoose.Schema({
  
  Name:{
    type:String,
    required:true
  },
  description:{
    type:String,
    required:true
  },
  price:{
    type:String,
    required:true
  },
  image:{
    url:{
      type:String,
      required:true
    },
    publicId:{
      type:String,
      required:true
    }
  }
}, {timestamps:true})
const foodModel = mongoose.model ('food', foodSchema)

module.exports = foodModel