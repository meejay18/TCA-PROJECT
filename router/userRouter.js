const express = require('express')
const { signUp, verify, resendOtp, loginUser, changePassword } = require('../controller/userController')
const { authentication } = require('../middleware/authMiddleware')
const router = express.Router()

router.post('/users', signUp)
router.post('/users/verify/:token', verify)
router.post('/users/resendOtp', resendOtp)
router.post('/users/login', loginUser)
router.post('/users/changePassword', authentication, changePassword)

module.exports = router
