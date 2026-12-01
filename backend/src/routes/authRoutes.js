const express = require("express");
const jwt = require("jsonwebtoken");
const Users = require("../modals/Users");
const useAuth = require("../middleware/useAuth");
const authController = require("../controller/authController");
const authRouter = express.Router();

// Profile route

authRouter.get("/profile", useAuth, authController.getProfile);

// Get user by name route
authRouter.get("/getUserName", authController.getUserName);
// User list route
authRouter.get("/userlist", useAuth , authController.userlist);

// Profile update route
// profile update route
authRouter.patch("/profile/update", useAuth, authController.updateProfile);

// Forgot password route

authRouter.patch("/forgotPassword", useAuth, authController.forgotPassword);

// Logout route

authRouter.post("/logout", authController.logout);

// Login route

authRouter.post("/login", authController.login);

// Signup route

authRouter.post("/signup", authController.signup);

// Delete profile route
authRouter.delete("/profile/delete", useAuth, authController.deleteProfile);

module.exports = authRouter;
