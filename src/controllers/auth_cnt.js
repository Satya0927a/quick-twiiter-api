const userinputvalidate = require('../middlewares/userinputvalidate')
const authrouter = require('express').Router()


authrouter.post('/register',userinputvalidate,async(req,res)=>{
  const {name,username,email,password} = req.body
  if(!name || !username ||!email ||!password){
    return res.status(400).send({
      success:false,
      message:"Invalid inputs"
    })
  }

})

module.exports = authrouter