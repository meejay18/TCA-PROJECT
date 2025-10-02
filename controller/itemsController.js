const categoriesModel = require('../model/categoriesModel')
const itemsModel = require('../model/itemsModel')
const cloudinary = require('../config/cloudinary')
const fs = require('fs')

exports.createItems = async (req, res, next) => {
  const { name, description, price, categoryId, restaurantId } = req.body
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

    const newItem = new itemsModel({ name, description, price, image: itemImage, categoryId, restaurantId })
    const savedItem = await newItem.save()

    return res.status(201).json({
      message: 'New Item created',
      data: savedItem,
    })
  } catch (error) {
    next(error)
  }
}

exports.getItemsInaSingleCategory = async (req, res, next) => {
  const { categoryId } = req.params
  try {
    const items = await itemsModel.find({ categoryId })

    if (items.length === 0) {
      return res.status(404).json({
        message: 'No items in this category',
      })
    }

    return res.status(200).json({
      message: 'items retrieved',
      data: items,
    })
  } catch (error) {
    next(error)
  }
}

exports.getOneItem = async (req, res, next) => {
  const { itemId } = req.params
  try {
    const item = await itemsModel.findById(itemId)
    if (!item) {
      return res.status(404).json({
        message: 'Item not found',
      })
    }

    return res.status(200).json({
      message: 'Items retrieved',
      data: item,
    })
  } catch (error) {
    next(error)
  }
}

exports.updateItem = async (req, res, next) => {
  const { name, description, price, categoryId, restaurantId } = req.body
  const { itemId } = req.params
  const file = req.file

  try {
    const item = await itemsModel.findById(itemId)
    if (!item) {
      const oldfilePath = item.image.publicId
      await cloudinary.uploader.destroy(oldfilePath)
      return res.status(404).json({
        message: 'Item not found',
      })
    }

    const imageResource = await cloudinary.uploader.upload(file.path)

    const updatedImage = {
      url: imageResource.secure_url,
      publicId: imageResource.public_id,
    }

    const data = {
      name,
      description,
      price,
      image: updatedImage,
      categoryId,
      restaurantId,
    }

    const updatedItem = await itemsModel.findByIdAndUpdate(itemId, data, { new: true })

    const oldfilePath = item.image.publicId

    await cloudinary.uploader.destroy(oldfilePath)

    fs.unlinkSync(file.path)

    return res.status(200).json({
      message: 'item updated successfully',
      data: updatedItem,
    })
  } catch (error) {
    fs.unlinkSync(file.path)
    next(error)
  }
}

exports.deleteItem = async (req, res, next) => {
  const { itemId } = req.params
  try {
    const item = await itemsModel.findByIdAndDelete(itemId)
    if (!item) {
      return res.status(404).json({
        message: 'item not found',
      })
    }

    await cloudinary.uploader.destroy(item.image.publicId)

    return res.status(200).json({
      message: 'Item deleted Successfully',
      data: item,
    })
  } catch (error) {
    next(error)
  }
}
