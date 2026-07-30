import express, { Router } from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import router from "./routes/chat.routes.js"


dotenv.config()


const port = process.env.PORT || 8002

const app = express()
app.use(express.json())
app.use("/",router)

app.get("/", (req, res) => {
  res.json({ message: "auth says hi" })
})

app.listen(port, () => {
  console.log(`chat started at ${port}`)
  connectDB()
})

