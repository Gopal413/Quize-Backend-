const mongoose = require("mongoose")
const { timeStamp } = require("node:console")
const { type } = require("node:os")


const userScheme =new  mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        default:"student",
        enum:["student","trainer","admin"]
    },
    isVerified:{
        type:Boolean,
        default:false
    }
    
},{timestamps:true})

const UserModel = mongoose.model("user",userScheme)

module.exports = UserModel