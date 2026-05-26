const express = require("express");
const {
  getAllTrainer,
  AddTrainer,
  DeleteTrainer,
  UpdateTrainer,
} = require("../Controller/TrainerController");
//const { UpdateStudent } = require('../Controller/StudentController');

const Router = express.Router();

Router.get("/", getAllTrainer);
Router.post("/add", AddTrainer);
Router.delete("/delete/:id", DeleteTrainer);
Router.put("/update/:id", UpdateTrainer);

module.exports = Router;
