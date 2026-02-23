const express = require('express')
const authrouter = require('./controllers/auth_cnt')
const app = express()

app.use(express.json())
app.get('/',(req,res)=>{
  res.send("Welcome to this simple twitter api")
})
app.use('/auth',authrouter)

module.exports = app