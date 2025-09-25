const express = require('express')
const { signUp, verify } = require('../controller/userController')
const router = express.Router()

router.post('/users', signUp)
router.post('/users/verify/:token', verify)

module.exports = router
