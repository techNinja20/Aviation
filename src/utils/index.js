const bcrypt = require("bcrypt")
const saltRounds = 10

const genSaltAndHash = async (password) => {
  const passwordSalt = await bcrypt.genSalt(saltRounds)
  const passwordHash = await bcrypt.hash(password, passwordSalt)

  return passwordHash
}

module.exports = { genSaltAndHash }
