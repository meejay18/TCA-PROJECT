const restaurantsModel = require('../model/restaurantsModel')
const cloudinary = require('../config/cloudinary')
const fs = require('fs')
exports.createRestaurants = async (req, res, next) => {
  const files = req.files
  const { name, opening, closing, description, location } = req.body
  try {
    const restaurantsExists = await restaurantsModel.findOne({ name: name.toLowerCase() })

    if (restaurantsExists) {
      return res.status(400).json({
        message: 'Restaurants Already exists',
      })
    }

    let restaurantLogo = null
    if (files?.logo) {
      const img = files.logo[0]
      const imgPath = img.path

      const imageResource = await cloudinary.uploader.upload(imgPath)

      restaurantLogo = {
        url: imageResource.secure_url,
        publicId: imageResource.public_id,
      }

      fs.unlinkSync(imgPath)
    }

    let restaurantImage = null

    if (files.restaurantImage) {
      const img = files.restaurantImage[0]

      const imgPath = img.path

      const imageResource = await cloudinary.uploader.upload(imgPath)

      restaurantImage = {
        url: imageResource.secure_url,
        publicId: imageResource.public_id,
      }
      fs.unlinkSync(imgPath)
    }

    const restaurants = new restaurantsModel({
      name: name.toLowerCase(),
      opening,
      closing,
      description,
      location,
      restaurantLogo: restaurantLogo,
      restaurantImage: restaurantImage,
    })
    const newRestaurant = await restaurants.save()

    res.status(201).json({
      message: 'Restaurents successfully created',
      data: newRestaurant,
    })
  } catch (error) {
    next(error)
  }
}
exports.getAllRestaurants = async (req, res, next) => {
  try {
    const Restaurants = await restaurantsModel.find()

    res.status(200).json({
      message: 'Restaurants retrieved',
      data: Restaurants,
    })
  } catch (error) {
    next(error)
  }
}
exports.getOneRestaurant = async (req, res, next) => {
  try {
    const { id } = req.params
    const Restaurant = await restaurantsModel.findById(id)
    if (!Restaurant) {
      res.status(404).json({
        message: 'Restaurant not found',
      })
    }
    res.status(200).json({
      message: 'Restaurant found',
      data: Restaurant,
    })
  } catch (error) {
    next(error)
  }
}
exports.deleteRestaurant = async (req, res, next) => {
  try {
    const { id } = req.params
    const restaurant = await restaurantsModel.findByIdAndDelete(id)
    if (!restaurant) {
      res.status(404).json({
        message: 'Restaurant not found',
      })
    }
    res.status(200).json({
      message: 'Restaurant deleted',
      data: restaurant,
    })
  } catch (error) {
    next(error)
  }
}

exports.updateRestaurant = async (req, res, next) => {
  try {
  } catch (error) {
    next(error)
  }
}
