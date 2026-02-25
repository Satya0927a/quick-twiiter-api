const errorhandler = (err, req, res, next) => {

  console.log(err.name);
  console.log(err);
  if (err.name == "PrismaClientKnownRequestError") {
    return res.status(403).send({
      success: false,
      message: "User with this username or email already exists"
    })
  }
  else if(err.name == "JsonWebTokenError"){
    return res.status(401).send({
      success: false,
      message: "Invalid token"
    })
  }
  res.status(500).send({
    success: false,
    message: "Server error"
  })
}

module.exports = errorhandler