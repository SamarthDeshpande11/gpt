import express, { Router } from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import router from "./routes/agent.route.js"


dotenv.config()


const port = process.env.PORT || 8003

const app = express()
app.use(express.json())

app.use("/",router)
app.get("/", (req, res) => {
  res.json({ message: "agent says hi" })
})

app.listen(port, () => {
  console.log(`agent started at ${port}`)
  connectDB()
})

