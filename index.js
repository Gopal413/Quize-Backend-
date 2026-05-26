require("dotenv").config()
const express = require('express')
const cors = require('cors')
const ConnectDb = require("./Config/DBConfig");
const Router = require("./Routes/UserRoutes");
const TrainerRouter = require("./Routes/TrainerRoutes");
const StudentRouter = require("./Routes/StudentRoutes");
const adminAuth = require("./Middleware/Adminauth");

const app = express();
ConnectDb()


app.use(express.json())

app.use(cors())

app.get("/",(req,res)=>{
    res.send("it''s working")
})

app.use("/user",Router)
app.use("/trainer",adminAuth,TrainerRouter)
app.use("/student",adminAuth,StudentRouter)

app.listen(process.env.PORT,()=>{
    console.log("server is working on "+process.env.PORT)
})
