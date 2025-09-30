const express = require('express')
require('./config/database')
// const PORT = process.env.PORT || 7789
const app = express()
const cors = require('cors')
app.use(
  cors({
    origin: ['http://localhost:5173', 'https://your-frontend.vercel.app'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  })
)
app.use(express.json())

const userRouter = require('./router/userRouter')
const restaurantRouter = require('./router/restaurantsRouter')
const categoryRouter = require('./router/categoryRouter')

app.use(userRouter)
app.use(restaurantRouter)
app.use(categoryRouter)

app.use((error, req, res, next) => {
  return res.status(error.status || 500).json(error.message || 'Something went wrong')
})

app.get('/', (req, res) => {
  return res.status(200).json({
    message: 'Connection successfull restaurant backend is running',
  })
})

// app.listen(PORT, () => {
//   console.log(`My server is running on port: ${PORT}`)
// })

module.exports = app
