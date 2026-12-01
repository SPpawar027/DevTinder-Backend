const Users = require("../modals/Users");
const jwt = require("jsonwebtoken");

// Auth middleware
// Check if user is authenticated
// If not, return error
// If yes, continue to next middleware

const useAuth = async (req, res, next) => {
  const token = req.cookies.token;
  console.log("🚀 ~ useAuth ~ token:", token)
  try {
    if (!token) {
      throw new Error("No token provided");
   
    }
    const decoded = await jwt.verify(token, process.env.JWT_SECRET);
    console.log("🚀 ~ useAuth ~ decoded:", decoded);
    const user = await Users.findOne({ email: decoded.email });
    if (!user) {
      throw new Error("User not found");
    }
    req.user = user;
    next();
  } catch (err) {
    console.log(err);
    res.status(401).send({ error: err.message, err });
    return;
  }
};

module.exports = useAuth;
