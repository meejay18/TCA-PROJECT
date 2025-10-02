const mongoose = require('mongoose')

const itemsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: String,
      required: true,
    },
    image: {
      url: {
        type: String,
        required: true,
      },
      publicId: {
        type: String,
        required: true,
      },
    },
    categoryId: {
      type: mongoose.SchemaTypes.ObjectId,
      ref: 'categories',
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
const itemsModel = mongoose.model('items', itemsSchema)

module.exports = itemsModel
