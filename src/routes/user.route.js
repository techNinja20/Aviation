const express = require("express")
const { createUser } = require("../controllers/user.controller")

const route = express.Router()


route.post("/create/user",createUser)


module.exports = route