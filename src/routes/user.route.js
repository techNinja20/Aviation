const express = require("express")
const { createUser, getUser } = require("../controllers/user.controller")

const route = express.Router()

route.post("/create/user", createUser)
route.get("/get/single/user/:user_id", getUser)

module.exports = route
