const restaurantsModel = require('../model/restaurantsModel')
const cloudinary = require('../config/cloudinary')
const fs = require('fs')
exports.createRestaurants = async (req, res, next) => {
  try {
    const files = req.files
    const { name, opening, closing, description } = req.body
    const RestaurantsExists = await restaurantsModel.findOne({ name: name.toLowerCase() })
    if (RestaurantsExists) {
      if (files?.logo) {
        fs.unlinkSync(files.logo[0].path)
      }
      return res.status(400).json({
        message: 'Restaurents Already exists',
      })
    }

    //   upload images pictures  to  cloudinary

    let profilePicture = null
    if (files?.profilePicture) {
      const profileimg =  files.profilePicture[0]
      const profileimgResoure  =  await cloudinary.uploader.upload(profileimg.path)
      profilePicture = {
        url:profileimgResoure.secure_url,
        publicId:profileimgResoure.public_id
      }
      fs.unlinkSync(profileimg.path)
    }

        let pictureLogo = null
    if (files?.pictureLogo) {
      const profilelogo =  files.profilePicture[0]
      const profilelogoResoure  =  await cloudinary.uploader.upload(profilelogo.path)
      profilePicture = {
        url:profilelogoResoure.secure_url,
        publicId:profilelogoResoure.public_id
      }
      fs.unlinkSync(profilelogo.path)
    }

  const data = {
    name:name.toLowerCase(),
    opening,
    closing,
    description,
    restaurantImage:profilePicture,
     restaurantLogo:pictureLogo 
  }
    const restaurant = new userModel(data)
    const savedrestarant = await restaurant.save()


    res.status(201).json({
      message: 'Restaurents successfully created',
      data: savedrestarant,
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
