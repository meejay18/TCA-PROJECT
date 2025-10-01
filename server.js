const express = require('express')
require('./config/database')
const PORT = process.env.PORT || 7789
const app = express()
app.use(express.json())
require('dotenv').config({ path: __dirname + '/.env' });

const userRouter = require('./router/userRouter')
const restaurentRouter = require('./router/restaurentsRouter')

app.use(userRouter)
app.use(restaurentRouter)

app.use((error, req, res, next) => {
  return res.status(error.status || 500).json(error.message || 'Something went wrong')
})

app.listen(PORT, () => {
  console.log(`My server is running on port: ${PORT}`)
}) 
