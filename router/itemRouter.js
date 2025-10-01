const express = require('express')
const { authentication } = require('../middleware/authMiddleware')
const admin = require('../middleware/adminMiddleware')
const upload = require('../middleware/multer')
const { createItems } = require('../controller/itemsController')
const router = express.Router()

router.post('/item', authentication, admin, upload.single('image'), createItems)

module.exports = router
