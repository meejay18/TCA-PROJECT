const router = require('express').Router()
const { getAll, getOne, createRestaurants } = require('../controller/restaurantsController')

const upload = require('../middleware/multer')

const  restaurantUpload = upload.fields([
  {name : 'profilePicture' , maxCount : 1},
  {name: '', maxCount: 1}
  
])

router.post('/Restaurants', createRestaurants)
router.get('/Restaurants', getAll)
router.get('/Restaurant/:id', getOne)

module.exports = router
