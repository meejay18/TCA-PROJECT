const restaurantsModel = require('../model/restaurantsModel')

exports.createRestaurants = async (req, res, next) => {
  try {
    const { Name, Opening, Closing, logo, description } = req.body
    const RestaurantsExists = await restaurantsModel.findOne({ Name: Name.toLowerCase() })
    if (RestaurantsExists) {
      return res.status(400).json({
        message: 'Restaurents Already exists',
      })
    }
    const Restaurants = new restaurantsModel({
      Name: Name.toLowerCase(),
      Opening,
      Closing,
      logo,
      description,
    })
    await Restaurants.save()

    res.status(201).json({
      message: 'Restaurents successfully created',
      data: Restaurants,
    })
  } catch (error) {
    next(error)
  }
}
exports.getAll = async (req, res, next) => {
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
exports.getOne = async (req, res, next) => {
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
