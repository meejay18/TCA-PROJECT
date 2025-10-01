const categoriesModel = require('../model/categoriesModel')
const itemsModel = require('../model/itemsModel')
const cloudinary = require('../config/cloudinary')
const fs = require('fs')

exports.createItems = async (req, res, next) => {
  const { name, description, price, categoryId } = req.body
  const file = req.file

  try {
    const checkItem = await itemsModel.findOne({ name: name.toLowerCase() })

    if (checkItem) {
      return res.status(400).json({
        message: 'Item already exists',
      })
    }
    const checkCategory = await categoriesModel.findById(categoryId)

    if (!checkCategory) {
      return res.status(404).json({
        message: 'Category not found',
      })
    }

    const imageResource = await cloudinary.uploader.upload(file.path)
    const itemImage = {
      url: imageResource.secure_url,
      publicId: imageResource.public_id,
    }
    fs.unlinkSync(file.path)

    const newItem = new itemsModel({ name, description, price, image: itemImage, categoryId })
    const savedItem = await newItem.save()

    return res.status(201).json({
      message: 'New Item created',
      data: savedItem,
    })
  } catch (error) {
    next(error)
  }
}
