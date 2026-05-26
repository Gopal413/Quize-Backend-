const express = require('express');
const UserModel = require('../Modules/UserModel');

async function getAllTrainer(req,res){
    try
    {
        let Trainers = await UserModel.find({role:"trainer"});
        res.status(200).json({
            message:"Trainers fetched successfully",
            Trainers
        })
    }catch(err){
        res.status(400).json({
            message:err.message
        })
    }
}

async function AddTrainer(req,res){

    try {

        let body = req.body;
       
    if(!body.name || !body.email || !body.password){
        return res.status(401).json({
            message:"Some Field is missing"
        })
    }
     console.log("body :",body)
    const test =await UserModel.findOne({email:body.email});
console.log(test ? "User exists" : "User not exists");
    if(test){
        return res.status(409).json({
            message:"Trainer Already Exits"
        })
    }

    const Trainer = await UserModel.create(body);

    console.log("Trainer ",Trainer)
     res.status(200).json({
            message:"Add Trainer",
            Trainer
        })
        
    } catch (err) {
          res.status(400).json({
            message:err.message
        })
    }

}

async function DeleteTrainer(req,res){
    try {
        let id = req.params.id;
        console.log("id :",id)
        let Trainer = await UserModel.findByIdAndDelete(id);     
        if(!Trainer){
            return res.status(404).json({
                message:"Trainer Not Found"
            })
        }
        res.status(200).json({
            message:"Delete Trainer",
        })
    } catch (err) {
        res.status(400).json({
            message:err.message
        })
    }
}

async function UpdateTrainer(req,res){
console.log("update page")
    try {
        let id = req.params.id;
        let body = req.body;
        console.log(body)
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
       
        let Trainer = await UserModel.findByIdAndUpdate(id,body,{new:true});     
        if(!Trainer){
           
            return res.status(404).json({
                message:"Trainer Not Found"
            })
        }
          console.log("id :",Trainer)
        res.status(200).json({
            message:"Update Trainer",
        })
    } catch (err) {
        res.status(400).json({
            message:err.message
        })
    }       

}

module.exports = {
    getAllTrainer,
    AddTrainer,
    DeleteTrainer,
    UpdateTrainer
}


