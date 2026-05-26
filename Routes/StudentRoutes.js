const express = require("express");
const {
  getAllStudent,
  AddStudent,
  DeleteStudent,
  UpdateStudent,
} = require("../Controller/StudentController");

const Router = express.Router();

Router.get("/", getAllStudent);
Router.post("/add", AddStudent);
Router.delete("/delete/:id", DeleteStudent);
Router.put("/update/:id", UpdateStudent);

module.exports = Router;
