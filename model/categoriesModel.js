const mongoose = require('mongoose')

const categoriesSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    restaurant: {
      type: mongoose.SchemaTypes.ObjectId,
      required: true,
      ref: 'restaurants',
    },
  },
  { timestamps: true }
)

categoriesSchema.index({ name: 1, restaurant: 1 })

const categoriesModel = mongoose.model('categories', categoriesSchema)

module.exports = categoriesModel
