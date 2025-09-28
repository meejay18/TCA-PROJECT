const mongoose = require('mongoose')

const restaurentsSchema = new mongoose.Schema({
  Name:{
    type:String,
    required:true
  },
  Opening:{
    type:Date,
    required:true
  },
  Closing:{
    type:Date,
    required:true
  },
  logo:{
    url:{
      type:String,
      required:true
    },
    publicId:{
      type:String,
      required:true
    }
  },
  description:{
    type:String,
    required:true
  }
},{timestamps:true})

const restaurentsModel = mongoose.model('restaurents',restaurentsSchema)

module.exports = restaurentsModel