const express = require('express')
const { authentication } = require('../middleware/authMiddleware')
const admin = require('../middleware/adminMiddleware')
const upload = require('../middleware/multer')
const {
  createItems,
  getItemsInaSingleCategory,
  getOneItem,
  updateItem,
} = require('../controller/itemsController')
const router = express.Router()

router.post('/item', authentication, admin, upload.single('image'), createItems)
router.get('/items/:categoryId', authentication, getItemsInaSingleCategory)
router.get('/item/:itemId', getOneItem)
router.put('/itemupdate/:itemId', upload.single('image'), updateItem)

module.exports = router
