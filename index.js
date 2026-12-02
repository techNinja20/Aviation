require("dotenv").config()
const express = require("express")
const sequelize = require("./src/config/db")
const app = express()
const PORT = process.env.PORT
const userRoute = require("./src/routes/user.route")

app.use(express.json())

app.use(userRoute)

app.get("/", (req, res) => {
  res.send("Hello World")
})

// NOT FOUND

app.use((req, res) => {
  res.status(404).json({
    status: false,
    message: "Seems you got lost 🙃",
  })
})

async function connectToDB() {
  try {
    await sequelize.authenticate()
    console.log("Connection has been established successfully.")
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error("Unable to connect to the database:", error)
  }
}

connectToDB()
