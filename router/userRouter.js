const express = require('express')
const { signUp, verify, resendOtp } = require('../controller/userController')
const router = express.Router()

router.post('/users', signUp)
router.post('/users/verify/:token', verify)
router.post('/users/resendOtp', resendOtp)

module.exports = router
