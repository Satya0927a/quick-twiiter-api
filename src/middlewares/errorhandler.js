const errorhandler = (err, req, res, next) => {

  console.log(err.name);
  if (err.name == "PrismaClientKnownRequestError") {
    return res.status(403).send({
      success: false,
      message: "User with this username or email already exists"
    })
  }
  res.status(500).send({
    success: false,
    message: "Server error"
  })
}

module.exports = errorhandler