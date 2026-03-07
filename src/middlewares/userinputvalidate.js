const isValidEmail = require("../utils/emailvalidator")

const userinputvalidate = (req, res, next) => {
  const { name, username, email, password, content } = req.body
  if (name && name.length < 5) {
    return res.status(403).send({
      success: false,
      message: "name should be atleast 5 char long"
    })
  }
  if (username && username.length < 3) {
    return res.status(403).send({
      success: false,
      message: "username should be atleast 3 char long"
    })
  }
  if (email && !isValidEmail(email)) {
    return res.status(400).send({
      success: false,
      message: "Invalid Email format"
    })
  }
  if (password && password.length < 8) {
    return res.status(403).send({
      success: false,
      message: "password should be atleast 8 char long"
    })
  }
  if (content && (content.length < 10 || content.length > 50)) {
    return res.status(403).send({
      success: false,
      message: "content length cannot be less than 10 char or more than 50 char long"
    })
  }
  next()
}
module.exports = userinputvalidate