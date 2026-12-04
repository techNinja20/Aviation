const { User, Otp } = require("../../models/index")
const { errorMessages, genSaltAndHash } = require("../utils")
const { v4: uuidv4 } = require("uuid")
const sendEmail = require("../services/email.service")

const createUser = async (req, res, next) => {
  const { firstName, lastName, email, password } = req.body

  try {
    const checkIfUserExists = await User.findOne({ where: { email } })

    if (checkIfUserExists) {
      errorMessages("Please signup with a different email")
    }

    const hashedPassword = await genSaltAndHash(password)

    const userData = {
      userId: uuidv4(),
      firstName,
      lastName,
      email,
      password: hashedPassword,
    }

    await User.create(userData)

    const generateOtp = Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, "0")

    await Otp.create({ email, otp: generateOtp })

    await sendEmail(
      "otp",
      { firstName, otp: generateOtp },
      email,
      "YOUR OTP CODE",
    )

    res.status(201).json({
      message: "An otp has been sent to your email",
    })
  } catch (error) {
    next(error)
  }
}

const getAllUsers = async (req, res, next) => {
  try {
    const getUsers = await User.findAll()

    res.status(200).json({
      message: "fetched",
      data: getUsers,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = { createUser, getAllUsers }
