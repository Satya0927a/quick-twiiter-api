const express = require('express')
const authrouter = require('./controllers/auth_cnt')
const errorhandler = require('./middlewares/errorhandler')
const tweetrouter = require('./controllers/tweet_cnt')
const authmiddleware = require('./middlewares/authmiddleware')
const app = express()

app.use(express.json())
app.get('/',(req,res)=>{
  res.send("Welcome to this simple twitter api")
})
app.use('/auth',authrouter)
app.use('/tweet',authmiddleware,tweetrouter)
app.use(errorhandler)
module.exports = app