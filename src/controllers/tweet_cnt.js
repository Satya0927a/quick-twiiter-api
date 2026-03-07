const prisma = require('../db/prismasetup')
const userinputvalidate = require('../middlewares/userinputvalidate')

const tweetrouter = require('express').Router()

//?to get all the tweets
tweetrouter.get('/',async(req,res,next)=>{
  try {
    const tweets = await prisma.tweet.findMany({
      relationLoadStrategy: "join",
      select:{
        id:true,
        content:true,
        author:{
          select:{
            id:true,
            name:true,
            username:true
          }
        },
        createdAt:true
      }
      
    })
    res.send(tweets)
  } catch (error) {
    next(error)
  }
})
//?to post a new tweet by the user
tweetrouter.post('/',userinputvalidate,async(req,res,next)=>{
  try {
    const {content} = req.body
    if(!content){
      return res.status(400).send({
        success:false,
        message:"Invalid inputs"
      })
    }
    await prisma.tweet.create({
      data:{
        authorid:req.user.userid,
        content:content
      }
    })
    res.status(200).send({
      success:true,
      message:"posted the tweet"
    })
  } catch (error) {
    next(error)
  }
})

module.exports = tweetrouter