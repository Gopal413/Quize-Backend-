const express = require('express');
const UserModel = require('../Modules/UserModel');

async function getAllStudent(req,res){
    try
    {
        let student = await UserModel.find({role:"student"});
        res.status(200).json({
            message:"Students fetched successfully",
            student
        })
    }catch(err){
        res.status(400).json({
            message:err.message
        })
    }
}

async function AddStudent(req,res){

    try {

        let body = req.body;
       
    if(!body.name || !body.email || !body.password){
        return res.status(401).json({
            message:"Some Field is missing"
        })
    }
   
    const test =await UserModel.findOne({email:body.email});
console.log(test ? "User exists" : "User not exists");
    if(test){
        return res.status(409).json({
            message:"Students Already Exits"
        })
    }
  console.log("body :",body)
    const result = await UserModel.create(body);
  console.log("body2 :",body)
    console.log("result ",result)
     res.status(200).json({
            message:"Add Student",
            result
        })
        
    } catch (err) {
          res.status(400).json({
            message:err.message
        })
    }

}

async function DeleteStudent(req,res){
    try {
        let id = req.params.id;
        console.log("id :",id)
        let result = await UserModel.findByIdAndDelete(id);     
        if(!result){
            return res.status(404).json({
                message:"Student Not Found"
            })
        }
        res.status(200).json({
            message:"Delete Student",
        })
    } catch (err) {
        res.status(400).json({
            message:err.message
        })
    }
}

async function UpdateStudent(req,res){

    try {
        let id = req.params.id;
        let body = req.body;
        console.log("id :",id)
        if(!id){
            return res.status(401).json({
                message:"Id is missing"
            })
        }
        if(!body.name || !body.email || !body.password){
            return res.status(401).json({
                message:"Some Field is missing"
            })
        }
        
        let result = await UserModel.findByIdAndUpdate(id,body,{new:true});     
        if(!result){
            return res.status(404).json({
                message:"Student Not Found"
            })
        }
        res.status(200).json({
            message:"Update Student",
        })
    } catch (err) {
        res.status(400).json({
            message:err.message
        })
    }       

}

module.exports = {
    getAllStudent,
    AddStudent,
    DeleteStudent,
    UpdateStudent
}


