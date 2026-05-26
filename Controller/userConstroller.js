const Tranport = require("../Config/MailCpnfig");
const jwt = require("jsonwebtoken");
const UserModel = require("../Modules/UserModel");
const accessToken = require("../Utils/AccessToken");

let otp ="";

async function getAllUser(req,res){

  try{
    let user  = await UserModel.find();
    //validate user
    if(!user){
        return res.status(404).json({ 
            message:"User Not Found"
        })
    } 
    //validate user role
    if(user.role !== "admin"){
        return res.status(403).json({   
            message:"Access Denied"
        })
    }
    res.status(200).json({
        message:"All User Fetched Successfully",
        user
    })
  } catch(err){
    res.status(400).json({
        message:err.message
    })
  }
  
  
}

async function getRegister(req, res) {
  console.log("register page")
  try {
    let body = req.body;
    console.log("req :",req.body);
    if (!body.name || !body.email || !body.password) {
        return res.status(401).json({
        message: "Some Field is missing",
      });
    }

    let user =await UserModel.findOne({email:body.email});
    if(user){
       return res.status(409).json({
            message:"User is Already Register"
        })
    }

    otp = Math.trunc(Math.random()*10000)
    console.log(otp)

    let verifyEmail =await Tranport.sendMail({
       from: process.env.EMAIL,
      to: body.email,
      subject: 'Welcome to Quize Application!',
      text: `Hi ${body.name}, your account is created. and
      your OTP is ${otp}`

    })

    const result =await UserModel.create(body)

    res.status(201).json({
        message:"Register Successfully",
        result
    })


  } catch (err) {
    console.log(err.message);
    res.status(400).json({
        message:err.message
    })
  }
}

async function verifyEmail(req,res){
  try{
    let body = req.body;
    if(!body.email || !body.otp){
        return res.status(401).json({
            message:"Some Field is missing"
        })
    }
    let user = await UserModel.findOne({email:body.email});
    if(!user){
        return res.status(404).json({
            message:"User Not Found"
        })
    } 

    if(otp != body.otp){
        return res.status(401).json({
            message:"Invalid OTP"
        })
    }
    user.isVerified = true;
    await user.save();
    res.status(200).json({
        message:"Email Verified Successfully"   
    })
    otp = "";

  }
  catch(err){
    res.status(400).json({
        message:err.message
    })
}

  

}
async function getLogin(req, res) {
  try {
    let body = req.body;
    console.log(body);
    if (!body.email || !body.password) {
        return res.status(401).json({
        message: "Some Field is missing",
      });
    }

    let user =await UserModel.findOne({email:body.email});

    if(!user){
        return res.status(404).json({
            message:"User Not Found"
        })
    }

    let token = accessToken(user);
    console.log("token :",token)
    if(!token){
        return res.status(401).json({
            message:"problem in token"
        })
    }
    const role = user.role;
    console.log("role :",role)

    res.status(201).json({
        message:"Login Successfully",
        token,
        role
    })


  } catch (err) {
    console.log(err);
     res.status(400).json({
        message:err.message
    })
  }
}

async function forgotPassword(req,res){
  console.log("forget-password")
    try {
        let body = req.body;  
        console.log("body :",body)
        if(!body.email){
            return res.status(401).json({
                message:"Email is missing"
            })
        }
        let user = await UserModel.findOne({email:body.email});
        if(!user){
            return res.status(404).json({ 
                message:"User Not Found"
            })
        }
        console.log("object :",user)

        let token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "10m",
    });
        console.log("token :",token)

        await Tranport.sendMail({
            from:process.env.EMAIL,
            to: body.email, 
            subject: 'Password Reset Request',
            text: `Hi ${user.name}, you requested for password reset. Please click the link below to reset your password:
            http://localhost:5173/reset-password/${token}`
        })
        console.log("success")
        res.status(200).json({
            message:"Password Reset Email Sent"
        })
      } 
      catch (err) {
        res.status(400).json({
            message:err.message
        })
      }

    }

    async function resetPassword(req,res){
        console.log("reset password")
        try {
            let body = req.body;  
            if(!body.password){
                return res.status(401).json({
                    message:"New Password is missing"
                })
            }

          //  let header = req.headers.authorization;
                const header = req.headers.authorization;

            if(!header){
                return res.status(401).json({
                    message:"Authorization header is missing"
                })
            }
             console.log("header :",header)
              let token = header.split(" ")[1];
              console.log("token :",token)
              let decoded = jwt.verify(token, process.env.JWT_SECRET);
              console.log("decoded :",decoded)

            let user = await UserModel.findOne({_id:decoded.id});
            if(!user){
                return res.status(404).json({ 
                    message:"User Not Found"
                })
            }

            
            user.password = body.password;
           
            await user.save();
             console.log("user :")
            res.status(200).json({
                message:"Password Reset Successfully"
            })

        }catch (err) {
        res.status(400).json({
            message:err.message
        })
      }
    }

module.exports ={getRegister,getLogin,verifyEmail,getAllUser,resetPassword,forgotPassword}