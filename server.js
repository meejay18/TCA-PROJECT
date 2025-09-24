const express = require('express')
const port = process.env.port || 7789
const app = express()


app.listen(port, ()=>{
  console.log(`My server is running on port:${port}`);
  
})