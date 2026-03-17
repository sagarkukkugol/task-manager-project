const express = require("express")
const cors = require("cors")

const connectDB = require("./db")

const projectRoutes = require("./routes/projectRoutes")
const contactRoutes = require("./routes/contactRoutes")

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use("/api/projects",projectRoutes)
app.use("/api/contact",contactRoutes)

app.listen(5000,()=>{
console.log("Server running on port 5000")
})