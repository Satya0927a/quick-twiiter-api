const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { PrismaPg } = require('@prisma/adapter-pg')
const { PrismaClient } = require('../generated/prisma')
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
})
const prisma = new PrismaClient({ adapter })
const userinputvalidate = require('../middlewares/userinputvalidate')
const authrouter = require('express').Router()

//! temp dev route
authrouter.get('/all', async (req, res, next) => {
  const users = await prisma.user.findMany({})
  res.send(users)
})

//?user register
authrouter.post('/register', userinputvalidate, async (req, res, next) => {
  try {

    const { name, username, email, password } = req.body
    if (!name || !username || !email || !password) {
      return res.status(400).send({
        success: false,
        message: "Invalid inputs"
      })
    }
    const passhash = await bcrypt.hash(password, 10)
    const newuser = await prisma.user.create({
      data: {
        name: name,
        username: username,
        email: email,
        passwordhash: passhash
      }
    })
    res.status(200).send({
      success: true,
      message: "successfully created a new account",
      newuser: newuser
    })
  } catch (error) {
    next(error)
  }
})
//?user login

authrouter.post('/login', userinputvalidate, async (req, res) => {
  try {
    const { username, email, password } = req.body
    let user;
    if (!password) {
      return res.status(400).send({
        success: false,
        message: "Invalid inputs"
      })
    }
    if (username) {
      user = await prisma.user.findUnique({
        where: { username: username }
      })
    }
    else if (email) {
      user = await prisma.user.findUnique({
        where: { email: email }
      })
    }
    else {
      return res.status(400).send({
        success: false,
        message: "username or email is needed for login"
      })
    }
    if (!user) {
      return res.status(401).send({
        success: false,
        message: "wrong credentials"
      })
    }
    const passverify = await bcrypt.compare(password, user.passwordhash)
    if (!passverify) {
      return res.status(401).send({
        success: false,
        message: "wrong credentials"
      })
    }
    const payload = {
      userid: user.id
    }
    const token = jwt.sign(payload, process.env.SECRET)
    return res.send({
      success: true,
      message: "successfully logged in",
      userdata:{
        name:user.name,
        username:user.username,
        email:user.email,
        role:user.role,
        token:token
      }
    })

  } catch (error) {
    next(error)
  }
})

module.exports = authrouter