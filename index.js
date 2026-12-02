require("dotenv").config()
const express = require("express")
const app = express()
const PORT = process.env.PORT || 3000

const userRoute = require("./src/routes/user")

app.use(express.json())

app.use(userRoute)

// NOT FOUND

app.use((req, res) => {
  res.status(404).json({
    status: false,
    message: "Seems you got lost 🙃",
  })
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
