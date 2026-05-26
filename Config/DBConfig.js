const mongoose = require("mongoose")

async function Connectdb(){
    try {
       await mongoose.connect(process.env.DATABASE_URL)
        console.log("database is connected")
    } catch (err) {
        console.log(err.message)
    }
}

module.exports = Connectdb;