const mongoose = require('mongoose')

const categoriesSchema = new mongoose.Schema({
  Name:{
    type:String,
    required:true
  },

}, {timestamps:true})

const categoriesModel = mongoose.model ('categories', categoriesSchema)

module.exports = categoriesModel