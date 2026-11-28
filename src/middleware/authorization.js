const jwt = require("jsonwebtoken");
const { checkIfIdentityExist } = require("../models/model");

const authorizationMiddleware = async (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization) {
    res.status(401).json({
      status: false,
      message: "Unauthorized access 1",
    });
    return;
  } else {
    const token = authorization;
    console.log("token", token);

    jwt.verify(token, process.env.JWT_SECRET_KEY, async function (err, decoded) {
      if (err) {
        res.status(401).json({
          status: false,
          message: "Unauthorized access 2",
        });
        return;
      }
      const [result] = await checkIfIdentityExist("user", "email", decoded.email )
      console.log("result",result)

      if(result.length === 0 ){
        res.status(401).json({
          status: false,
          message: "Unauthorized access 2",
        });
      }
    });
  }

  next();
};
module.exports = authorizationMiddleware;
