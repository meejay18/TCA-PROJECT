const router = require('express').Router()
const { getAll, getOne, createRestaurents } = require('../controller/restaurentsController')



router.post('/Restaurents',createRestaurents)
router.get('/Restaurent',getAll)
router.get('/Restaurent/:id',getOne)


module.exports = router 