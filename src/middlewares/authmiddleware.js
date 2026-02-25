const jwt = require('jsonwebtoken');
const prisma = require('../db/prismasetup');
const authmiddleware = async(req,res,next)=>{
  try {
    const authorization = req.headers.authorization;
    if(!authorization){
      return res.status(401).send({
        success:false,
        message:"token required"
      })
    }
    const token = authorization.replace('Bearer ','')
    const payload = jwt.verify(token,process.env.SECRET)
    const user = await prisma.user.findUnique({where:{id:payload.userid}})
    if(!user){
      return res.status(404).send({
        success:false,
        message:"The user not found"
      })
    }
    req.user = payload;
    next()
  } catch (error) {
    next(error)
  }
}

module.exports = authmiddleware