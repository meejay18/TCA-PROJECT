const mongoose = require('mongoose')

const categoriesSchema = new mongoose.Schema({
  Name:{
    type:String,
    required:true
  },
  description:{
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

const categoriesModel = mongoose.model ('categories', categoriesSchema)

module.exports = categoriesModel