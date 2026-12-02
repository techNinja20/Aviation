const User = require("../models/user")
const { v4: uuidv4 } = require("uuid")
const bcrypt = require("bcrypt")
const { genSaltAndHash } = require("../utils")
const saltRounds = 10

const createUser = async (req, res, next) => {
  const { firstName, lastName, email, password } = req.body

  try {
    // check if email exists

    const passwordHash = await genSaltAndHash(password)

    const userDetails = {
      userId: uuidv4(),
      firstName,
      lastName,
      email,
      password: passwordHash,
    }

    const createUser = await User.create(userDetails)

    res.status(201).json({
      message: "account created",
    })
  } catch (error) {
    console.log("error:", error)
    next(error)
  }
}

const getUser = async (req, res, next) => {
  const { user_id } = req.params

  try {
    const getUser = await User.findOne({ where: { userId: user_id } })

    console.log("getUser:", getUser)

    res.status(200).json({
      message: "account fetched",
      data: getUser,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  createUser,
  getUser,
}
