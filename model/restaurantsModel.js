const mongoose = require('mongoose')

const restaurantsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    opening: {
      type: String,
      required: true,
    },
    closing: {
      type: String,
      required: true,
    },
    restaurantLogo: {
      url: {
        type: String,
        required: true,
      },
      publicId: {
        type: String,
        required: true,
      },
    },
    restaurantImage: {
      url: {
        type: String,
        required: true,
      },
      publicId: {
        type: String,
        required: true,
      },
    },
    restaurantImage: {
      url: {
        type: String,
        required: true,
      },
      publicId: {
        type: String,
        required: true,
      },
    },
    location: {
      type: String,
      required: true,
    },
    categories: [
      {
        type: mongoose.SchemaTypes.ObjectId,
        ref: 'categories',
        required: true,
      },
    ],
  },
  { timestamps: true }
)

const restaurantsModel = mongoose.model('restaurants', restaurantsSchema)

module.exports = restaurantsModel
