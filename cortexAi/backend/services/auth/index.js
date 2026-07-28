import express, { Router } from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import router from "./routes/auth.routes.js"
import redis from "../../shared/redis/redis.js"

dotenv.config()


const port = process.env.PORT || 8001

const app = express()
app.use(express.json())
app.use("/",router)

app.get("/", (req, res) => {
  res.json({ message: "auth says hi" })
})

app.listen(port, () => {
  console.log(`auth started at ${port}`)
  connectDB()
})

