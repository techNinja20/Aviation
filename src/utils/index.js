const bcrypt = require("bcrypt")
const saltRounds = 10

async function genSaltAndHash(myPlaintextPassword) {
  const salt = await bcrypt.genSalt(saltRounds)
  const hash = await bcrypt.hash(myPlaintextPassword, salt)
  return hash
}

function errorMessages(message, errorCode = 400) {
  const error = new Error(message)
  error.statusCode = errorCode
  throw error
}

module.exports = { genSaltAndHash, errorMessages }
