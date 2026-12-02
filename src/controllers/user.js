const { User } = require("../../models/index")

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

module.exports = { getAllUsers }
