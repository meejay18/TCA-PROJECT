const mongoose = require('mongoose')

const categoriesSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    restaurant: {
      type: mongoose.SchemaTypes.ObjectId,
      required: true,
      ref: "restaurants"
    
    },
  },
  { timestamps: true }
)

const categoriesModel = mongoose.model('categories', categoriesSchema)

module.exports = categoriesModel
