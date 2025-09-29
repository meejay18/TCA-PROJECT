const mongoose = require('mongoose')

const restaurantsSchema = new mongoose.Schema(
  {
    Name: {
      type: String,
      required: true,
    },
    Opening: {
      type: Date,
      required: true,
    },
    Closing: {
      type: Date,
      required: true,
    },
    logo: {
      url: {
        type: String,
        required: true,
      },
      publicId: {
        type: String,
        required: true,
      },
    },
    description: {
      type: String,
      required: true,
    },
     categorieId:[{
         type:mongoose.SchemaTypes.ObjectId,
         ref:'categories',
         required:true
      }]
  },
  { timestamps: true }
)

const restaurantsModel = mongoose.model('restaurants', restaurantsSchema)

module.exports = restaurantsModel
