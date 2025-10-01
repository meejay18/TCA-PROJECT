const categoriesModel = require('../model/categoriesModel')

exports.createCategory = async (req, res, next) => {
  const { name } = req.body
  try {
    const category = await categoriesModel.findOne({ name: name.toLowerCase() })

    if (category) {
      return res.status(400).json({
        message: 'Category already exists',
      })
    }

    const newCategory = new categoriesModel({ name: name.toLowerCase() })
    const savedCategory = await newCategory.save()

    return res.status(201).json({
      message: 'Category created successfully',
      data: savedCategory,
    })
  } catch (error) {
    next(error)
  }
}
exports.getAllCategory = async (req, res, next) => {
  try {
    const categories = await categoriesModel.find()

    if (!categories) {
      return res.status(400).json({
        message: 'Categories not found',
      })
    }

    return res.status(200).json({
      message: 'Category retrieved successfully',
      data: categories,
    })
  } catch (error) {
    next(error)
  }
}
exports.getOneCategory = async (req, res, next) => {
  const { categoryId } = req.params
  try {
    const category = await categoriesModel.findById(categoryId)

    if (!category) {
      return res.status(400).json({
        message: 'Category not found',
      })
    }

    return res.status(200).json({
      message: 'Category found',
      data: category,
    })
  } catch (error) {
    next(error)
  }
}

exports.deleteCategory = async (req, res, next) => {
  const { categoryId } = req.params
  try {
    const category = await categoriesModel.findByIdAndDelete(categoryId)

    if (!category) {
      return res.status(404).json({
        message: 'Category not found',
      })
    }

    return res.status(200).json({
      message: 'Category deleted',
      data: category,
    })
  } catch (error) {
    next(error)
  }
}
exports.updateCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params
    const { name, restaurant } = req.body
    const category = await categoriesModel.findById(categoryId)
    if (!category) {
      return res.status(404).json({
        message: 'category not found',
      })
    }

    const updatedCategory = await categoriesModel.findByIdAndUpdate(
      categoryId,
      { restaurant, name },
      {
        new: true,
      }
    )

    res.status(200).json({
      message: 'successfully Updated category ',
      data: updatedCategory,
    })
  } catch (error) {
    next(error)
  }
}
