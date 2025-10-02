const express = require('express')
const {
  createCategory,
  getAllCategory,
  getOneCategory,
  deleteCategory,
  updateCategory,
  getAllCategoriesInRestaurants,
} = require('../controller/categoriesController')
const { authentication } = require('../middleware/authMiddleware')
const admin = require('../middleware/adminMiddleware')
const route = express.Router()

route.post('/category', authentication, admin, createCategory)
route.get('/category', authentication, getAllCategory)
route.get('/category/:categoryId', authentication, getOneCategory)
route.delete('/category/:categoryId', authentication, admin, deleteCategory)
route.put('/category/:categoryId', authentication, admin, updateCategory)
route.get('/category/restaurant/:restaurantId', getAllCategoriesInRestaurants)
module.exports = route
