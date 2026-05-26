//create function middleware
const jwt = require("jsonwebtoken");

const adminAuth = async(req, res, next) => {
    const header = req.headers.authorization;
    if(!header){
        res.status(401).json({
            message :"Not Found Hearder"
        })
    }
    
    let token = header.split(" ")[1];
    console.log("token :",token)
    const decode = await jwt.verify(token, process.env.JWT_SECRET);
    if(decode.role !== "admin"){
        res.status(401).json({
            message:"You are not Admin"
        })
    }
    console.log("decode :",decode)
    next();

};

module.exports = adminAuth;

