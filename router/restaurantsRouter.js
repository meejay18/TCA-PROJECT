const router = require('express').Router()
const { getAll, getOne, createRestaurants } = require('../controller/restaurantsController')

router.post('/Restaurants', createRestaurants)
router.get('/Restaurants', getAll)
router.get('/Restaurant/:id', getOne)

module.exports = router
