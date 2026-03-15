const express = require("express")
const morgan = require("morgan")
const os = require("os")

const app = express()

app.set("view engine", "ejs")

app.use(morgan("dev"))
app.use(express.static("public"))

const PORT = process.env.PORT || 3000

app.get("/", (req, res) => {
  res.render("index", {
    hostname: os.hostname(),
    time: new Date().toLocaleString()
  })
})

app.get("/health", (req, res) => {
  res.status(200).send("OK")
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
