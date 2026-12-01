const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

// Schema validation protects data as it’s saved through Mongoose. Request validation protects 
// the API boundary: it can reject wrong input types, unexpected fields, and malformed payloads
// with clearer client errors. For reliable behavior, use both where appropriate

// User schema
// userId: unique identifier for each user
// firstName: firstName of the user
// email: unique email of the user
// password: password of the user
// protected: true to hide the password in the response
const userSchema = new mongoose.Schema(
  // Ek important baat: pre("save") middleware automatically findOneAndUpdate()
  // par execute nahi hota. Uske liye query middleware alag hota hai.

  
  // never trust on user input always validate the user input in the backend for every fields
  {
    firstName: {
      type: String,
      maxlength: 50,
      trim: true,
      required: [true, "First name is required"], // [true, "Custom error message"] 
    },
    lastName: {
      type: String,
      trim: true,
      maxlength: 50,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        // validate function only work when you create new user ( object ). not work in existing user ( object ) when you update the user
        // so we need to use pre save hook to validate the email when we update the user.
        validator: function (value) {
          return (
            value.includes("@gmail.com")
          );
        },
        message: "Email must be a valid Gmail",
      },
    },
    gender: {
      type: String,
      enum: ["male", "female", "others"],
      message: "Gender must be male or female ,others",

    },
    photourl: {
      type: String,
      default: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
    },
    skills: {
      type: [String],
      validate: {
        validator: (value) => {
          if (!Array.isArray(value)) {
            throw new Error("Skills must be an array");
          }
          if (value.length > 5) {
            throw new Error("Skills array must not exceed 5 skills");
          }
          return true;
        },
        message: "Skills must be an array of strings",
      },
    },
    location: {
      type: String,
    },
    dob: {
      type: Date,
      min: "1985-01-01",
    },

    password: {
      //don't send password in the response, hide it
      // still i see password in the response 
      type: String,
      required: true,
      protected: true,
    },
    token: {
      type: String,
      protected: true,
    },
    bio: {
      type: String,
    },
    about: {
      type: String,
      minlength: 10,
      default: "This is a default about section. Please update your about section to let others know more about you.",
    },

  },
  {
    timestamps: true,
  },
);

// can we write some code for hiding the password in the response?
userSchema.set("toJSON", {
  transform: function (doc, ret) {
    delete ret.password;
    delete ret.token;
    return ret;
  },
});

userSchema.index({firstName: 1, lastName: 1});

userSchema.methods.getJWT = function () {
  const user = this;
  const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  return token;
}

userSchema.methods.validatePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model("User", userSchema);
