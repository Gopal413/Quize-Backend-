
const jwt =require("jsonwebtoken")

 function accessToken(user){
    
    try {

        const token = jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:'1d'})
        console.log("accesstoken :",token)
        return token
    } catch (err) {
        console.log(err.message)
        
    }

}

module.exports = accessToken;