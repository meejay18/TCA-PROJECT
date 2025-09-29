const router = require('express').Router()
const { getAll, getOne, createRestaurants } = require('../controller/restaurantsController')
const { authentication } = require('../middleware/authMiddleware')
const upload = require('../middleware/multer')

const restaurantUpload = upload.fields([
  { name: 'logo', maxCount: 1 },
  { name: 'restaurantImage', maxCount: 1 },
])

router.post('/Restaurants', authentication, restaurantUpload, createRestaurants)
router.get('/Restaurants', getAll)
router.get('/Restaurant/:id', getOne)

module.exports = router
