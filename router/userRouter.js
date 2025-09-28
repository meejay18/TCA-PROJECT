const express = require('express')
const { signUp, verify, resendOtp, getAllUsers, getOneUser } = require('../controller/userController')
const router = express.Router()

router.post('/users', signUp)
router.post('/users/verify/:token', verify)
router.post('/users/resendOtp', resendOtp)
router.get('/user',getAllUsers )
router.get('/user/:id',getOneUser )


module.exports = router
