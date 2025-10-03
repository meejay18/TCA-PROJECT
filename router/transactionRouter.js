const express = require('express')
const { init } = require('../model/userModel')
const { initializePayment } = require('../controller/transactionController')

const router = express.Router()

router.post('/transaction', initializePayment)

module.exports = router
