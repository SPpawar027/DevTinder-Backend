const express = require("express");
const validator = require("validator");

const Users = require("../modals/Users");
const bcrypt = require("bcrypt");

const { validateUpdateProfile } = require("../utils/helperFunction");

const getProfile = async (req, res) => {
  const user = req.user;
  if (!user) {
    res.status(400).send({ error: "User not found" });
    return;
  }
  res.status(200).send({ message: "Profile fetch successfully", user });
};

const getUserName = async (req, res) => {
  const name = req.body.firstName;

  try {
    const user = await Users.findOne({ firstName: name });
    if (!user) {
      res.status(400).send({ error: "User not found" });
      return;
    }
    res.status(200).send({ message: "Profile fetch successfully", user: user });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Internal server error", err });
    return;
  }

}

const userlist = async (req, res) => {
  try {
    // send the total count of users in the response
    const totalUsers = await Users.countDocuments();
    res.setHeader("X-Total-Count", totalUsers);

    const users = await Users.find();
    res.status(200).send({ message: "User list fetched successfully", totalUsers, users });

  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Internal server error", err });
    return;
  }
}

const updateProfile = async (req, res) => {
  if (!validateUpdateProfile(req.body)) {
    res.status(400).send({
      error: "Invalid profile update request, don't send wrong keys",
    });
    return;
  }
  const user = req.user;
  const countSkills = user.skills ? user.skills.length : 0;
  if (countSkills + (req.body.skills ? req.body.skills.length : 0) > 5) {
    res.status(400).send({
      error: "Skills array must not exceed 5 skills as you already have " + countSkills + " skills",
    });
    return;
  }

  Object.assign(user, req.body);

  // Object.keys(req.body).forEach((field) => (user[field] = req.body[field]));
  await user.save({
    runValidators: true,
  });

  res.status(201).send({ message: "Profile updated successfully", user });
};

const forgotPassword = async (req, res) => {
  const user = req.user;
  const { password, newPassword } = req.body;
  try {
    const output = user;
    if (!output) {
      res.status(400).send({ error: "User not found" });
      return;
    }
    const verifyPassword = await bcrypt.compare(password, user.password);
    const isSamePassword = await bcrypt.compare(newPassword, user.password);
    if (!verifyPassword) {
      res.status(400).send({ error: "Invalid password" });
      return;
    } else if (isSamePassword) {
      res
        .status(400)
        .send({ error: "New password cannot be same as old password" });
      return;
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    user.password = hashedPassword;
    await user.save();
    res.status(200).send({ message: "Password reset successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Internal server error", err });
    return;
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (email === undefined || password === undefined) {
      res.status(400).send({ error: "Email and password are required" });
      return;
    }
    if (!validator.isEmail(email)) {
      res.status(400).send({ error: "Invalid email" });
      return;
    }
    if (!validator.isStrongPassword(password)) {
      res.status(400).send({ error: "Password must be at least 6 characters long and include at least one uppercase letter, one lowercase letter, and one number" });
      return;
    }
    const isValidEmail = email.includes("@gmail.com") || email.includes("@yahoo.com") || email.includes("@outlook.com");
    if (!isValidEmail) {
      res.status(400).send({ error: "Invalid email domain please use a valid email domain" });
      return;
    }
    const user = await Users.findOne({ email });
    console.log("🚀 ~ login ~ user:", user)
    if (!user) {
      res.status(400).send({ error: "User not found" });
      return;
    }

    const verifyPassword = await user.validatePassword(password);
    if (!verifyPassword) {
      res.status(400).send({ error: "Invalid credentials" });
      return;
    }
    // const token = jwt.sign({ email }, process.env.JWT_SECRET, {
    //   expiresIn: "1h",
    // });
    const token = user.getJWT();
    console.log("🚀 ~ login ~ token:", token)
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      duration: "1h",
    });
    res.send("Login successfully");
  } catch (err) {
    console.log(err);
    res.status(500).send({ error: "Internal server error", err });
    return;
  }
};

const signup = async (req, res) => {
  const { email, password, firstName } = req.body;
  const allowedFields = ["email", "password", "firstName"];
  if (!email.includes("@gmail.com") && !email.includes("@yahoo.com") && !email.includes("@outlook.com")) {
    return res.status(400).send({ error: "Invalid email domain please use a valid email domain" });
  }
  try {
    const invalidFields = Object.keys(req.body).filter((key) => {
      return !allowedFields.includes(key);
    });

    if (invalidFields.length > 0) {
      res.status(400).send({ error: "Invalid fields", invalidFields });
      return;
    }
    const isComplete = allowedFields.every((key) => {
      console.log(req.body[key]);
      return req.body[key];
    });
    if (!isComplete) {
      res.status(400).send({ error: "Incomplete fields", missingFields: allowedFields.filter((key) => !req.body[key]) });
      return;
    }

    if (firstName.length < 3) {
      res.status(400).send({ error: "First name must be at least 3 characters long" });
      return;
    } else if (firstName.length > 50) {
      res.status(400).send({ error: "First name must be less than 50 characters long" });
      return;
    }

    if (!validator.isStrongPassword(password)) {
      res.status(400).send({ error: "Password must be at least 6 characters long and include at least one uppercase letter, one lowercase letter, and one number" });
      return;
    }
    const existingUser = await Users.findOne({ email });
    if (existingUser) {
      res.status(400).send({ error: "Email already exists" });
      return;
    }
    const salt = await bcrypt.genSalt(10);
    console.log("🚀 ~ signup ~ salt:", salt)
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = new Users({
      firstName,
      email,
      password: hashedPassword,
    });
    await user.save();
    res.status(201).send({ message: "User created successfully" });
  } catch (err) {
    console.log(err);

    //probably this error is due to duplicate email, so we can send a more specific error message
    if (err.code === 11000) {
      res.status(400).send({ error: "Email already exists" });
      return;
    }
    res.status(400).json({ error: err.message });
    return;
  }
};

const deleteProfile = async (req, res) => {
  const user = req.user;
  if (!user) {
    res.status(400).send({ error: "User not found" });
    return;
  }
  await Users.deleteOne({ _id: user._id });
  res.status(200).send({ message: "Profile deleted successfully" });
};

const logout = (req, res) => {
  res.cookie("token", null, {
    expires: new Date(Date.now() - 1000),
  });
  // res.clearCookie("token");
  res.send("Logout route accessed");
};

module.exports = {
  getProfile,
  forgotPassword,
  login,
  signup,
  logout,
  updateProfile,
  deleteProfile,
  userlist,
  getUserName
};
