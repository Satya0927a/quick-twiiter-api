const tweetrouter = require('express').Router()

tweetrouter.get('/',async(req,res,next)=>{
  res.send("the tweets related routes will continue form here")
})

module.exports = tweetrouter