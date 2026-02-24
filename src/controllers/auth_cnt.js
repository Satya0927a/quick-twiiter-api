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
  const { username, email, password } = req.body
  if (username) {
    const user = await prisma.user.findUnique({
      where: { username: username }
    })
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
      token: token
    })
  }
  if (email) {
    const user = await prisma.user.findUnique({
      where: { email: email }
    })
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
      token: token
    })
  }
})

module.exports = authrouter