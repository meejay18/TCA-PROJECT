const express = require('express')
require('./config/database')
const PORT = process.env.PORT || 7789
const app = express()
app.use(express.json())

const userRouter = require('./router/userRouter')
const restaurantRouter = require('./router/restaurantsRouter')

app.use(userRouter)
app.use(restaurantRouter)

app.use((error, req, res, next) => {
  return res.status(error.status || 500).json(error.message || 'Something went wrong')
})

app.listen(PORT, () => {
  console.log(`My server is running on port: ${PORT}`)
})
