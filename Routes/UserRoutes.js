const express = require("express");
const {
  getRegister,
  getLogin,
  verifyEmail,
  getAllUser,
  forgotPassword,
  resetPassword,
} = require("../Controller/userConstroller");

const Router = express.Router();

Router.get("/", (req, res) => {
  res.status(200).json({
    message: "Router Working",
  });
});

Router.post("/register", getRegister);
Router.post("/login", getLogin);
Router.post("/verify-email", verifyEmail);
Router.post("/forgot-password", forgotPassword);
Router.post("/reset-password", resetPassword);
Router.get("/get-all-user", getAllUser);

module.exports = Router;
