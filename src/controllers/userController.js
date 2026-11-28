const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcryptjs");
const { calculateOrder, generateOtp } = require("../utils/utils");
const {
  checkIfIdentityExist,
  insertIntoUserTable,
  insertIntoOtpTable,
  checkIfOtpExist,
} = require("../models/model");
const { mysqlConnection } = require("../config/mysqlConnect");
const jwt = require("jsonwebtoken");

const createNewUser = async (req, res) => {
  const { firstName, lastName, otherName, email, password, phone } = req.body;

  try {
    const [responseFromDb] = await checkIfIdentityExist("User", "email", email);

    if (responseFromDb.length > 0) {
      throw new Error("User Already exist with this email");
    }

    // Store hash in your password DB
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(password, salt);

    const userId = uuidv4();

    const [results] = await insertIntoUserTable("user", {
      userId,
      firstName,
      lastName,
      otherName,
      email,
      salt,
      hash,
      phone,
    });

    if (results.affectedRows === 0) {
      throw new Error("Unable to insert");
    }

    const otpCode = generateOtp();
    const expiredAt = new Date(Date.now() + 30 * 1000); // OTP expires in 10 minutes

    insertIntoOtpTable("Otp", { otpCode, email, expiredAt });

    // send otp to user's email

    res.status(200).json({
      status: true,
      message: "Otp has been sent your email for verification ",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const verifyUser = async (req, res) => {
  const { email } = req.params;
  const { otp_code } = req.body;

  try {
    const [responseFromDB] = await checkIfOtpExist(email, otp_code);
    console.log("seeeeeee", responseFromDB);

    if (responseFromDB.length === 0) {
      throw new Error("Invalid Otp code, try again !");
    }

    if (new Date(responseFromDB[0].expiredAt) < new Date()) {
      await mysqlConnection.query("DELETE FROM Otp WHERE email = ?", [email]);
      throw new Error("Otp has expired, request for another !");
    }
    console.log("i got here");

    const sql = "DELETE FROM Otp WHERE email = ?";
    await mysqlConnection.query(sql, [email]);

    res.status(200).json({
      status: true,
      message: "User created successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const resendOtp = async (req, res) => {
  const { email } = req.params;

  try {
    const [responseFromDB] = await mysqlConnection.query(
      "SELECT * FROM otp WHERE email = ?",
      [email],
    );

    if (responseFromDB) {
      await mysqlConnection.query("DELETE FROM Otp WHERE email = ?", [email]);
    }

    const otpCode = generateOtp();
    const expiredAt = new Date(Date.now() + 30 * 1000); // OTP expires in 10 minutes

    insertIntoOtpTable("Otp", { otpCode, email, expiredAt });

    // send to user's email

    res.status(200).json({
      status: true,
      message: "Otp has been sent your email for verification ",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const [checkIfUserExist] = await checkIfIdentityExist("User", "email", [
      email,
    ]);

    if (checkIfUserExist.length === 0) {
      throw new Error(
        `this account with ${email} doesnt exist, please sign up`,
      );
    }

    const CheckIfPasswordIsValid = bcrypt.compareSync(
      password,
      checkIfUserExist[0].passwordHash,
    );

    if (CheckIfPasswordIsValid === false) {
      throw new Error("Invalid email or password");
    }

    const userData = {
      id: uuidv4(),
      firstName: checkIfUserExist[0].firstName,
      lastName: checkIfUserExist[0].lastName,
      email: checkIfUserExist[0].email,
    };

    jwt.sign(
      userData,
      process.env.JWT_SECRET_KEY,
      { expiresIn: process.env.JWT_EXPIRES_IN },
      function (err, token) {
        if (err) {
          throw new Error(err.message);
        }

        res.setHeader("Authorization", token);
        res.status(200).json({
          status: true,
          message: "Login successful",
        });
      },
    );
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const sql = "SELECT * FROM user";
    const [responseFromDB] = await mysqlConnection.query(sql);

    res.status(200).json({
      status: true,
      message: "All users fetched successfully",
      data: responseFromDB,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

module.exports = {
  createNewUser,
  verifyUser,
  resendOtp,
  login,
  getUsers,
};
