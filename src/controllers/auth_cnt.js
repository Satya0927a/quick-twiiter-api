const bcrypt = require('bcrypt')
const {PrismaPg} = require('@prisma/adapter-pg')
const {PrismaClient} = require('../generated/prisma')

const adapter = new PrismaPg({
  connectionString:process.env.DATABASE_URL
})
const prisma = new PrismaClient({adapter})
const userinputvalidate = require('../middlewares/userinputvalidate')
const authrouter = require('express').Router()

authrouter.post('/register',userinputvalidate,async(req,res,next)=>{
  try {
    
    const {name,username,email,password} = req.body
    if(!name || !username ||!email ||!password){
      return res.status(400).send({
        success:false,
        message:"Invalid inputs"
      })
    }
    const passhash = await bcrypt.hash(password,10)
    const newuser = await prisma.user.create({
      data:{
        name:name,
        username:username,
        email:email,
        passwordhash:passhash
      }
    })
    res.status(200).send({
      success:true,
      message:"successfully created a new account",
      newuser:newuser
    })
  } catch (error) {
    next(error)
  }
})

module.exports = authrouter