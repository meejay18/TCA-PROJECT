const router = require('express').Router()
const {
  createRestaurants,
  getAllRestaurants,
  getOneRestaurant,
  deleteRestaurant,
} = require('../controller/restaurantsController')
const admin = require('../middleware/adminMiddleware')
const { authentication } = require('../middleware/authMiddleware')
const upload = require('../middleware/multer')

const restaurantUpload = upload.fields([
  { name: 'logo', maxCount: 1 },
  { name: 'restaurantImage', maxCount: 1 },
])

router.post('/restaurants', authentication, admin, restaurantUpload, createRestaurants)
router.get('/restaurants', getAllRestaurants)
router.get('/restaurant/:id', getOneRestaurant)
router.delete('/restaurant/:id', deleteRestaurant)

module.exports = router
