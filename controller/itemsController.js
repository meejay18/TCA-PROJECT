const categoriesModel = require('../model/categoriesModel')
const itemsModel = require('../model/itemsModel')

exports.createItems = async (req, res) => {
  const { name, description, price, categoryId } = req.body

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

    const newItem = new itemsModel({ name, description, price, categoryId })
    const savedItem = await newItem.save()

    return res.status(201).json({
      message: 'New Item created',
      data: savedItem,
    })
  } catch (error) {
    next(error)
  }
}
