const express = require("express");
const router  = express.Router()
const { validationMiddleWare } = require("../middleware/validation/validation");
const { userSchema } = require("../validation-joi/userValidation");
const { createNewUser, verifyUser, resendOtp, login, getUsers } = require("../controllers/userController");
const authorizationMiddleware = require("../middleware/authorization");


router.post("/create/user", validationMiddleWare(userSchema), createNewUser);
router.post("/verify-user/:email", verifyUser);
router.post("/resent-otp-user/:email", resendOtp);
router.post("/login", login);
router.get("/get-users",authorizationMiddleware, getUsers);


module.exports = router