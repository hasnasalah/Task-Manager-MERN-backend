
require("dotenv").config();
const User=require("../models/User");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const secret = process.env.JWT_SECRET;
const expiration = "7d";
 // Create a new user
async function register(req,res){
  try {
    const user = await User.create(req.body);
    res.status(201).json({user });
  } catch (err) {
   console.error("REGISTER ERROR:", err); 
  res.status(400).json({
    message: err.message,
    name: err.name,
    errors: err.errors
  });
  }
} 
// Authenticate a user and return a token
async function login(req,res){
 try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(400).json({ message: "Incorrect email or password" });
    }
    const correctPw = await user.isCorrectPassword(req.body.password);

    if (!correctPw) {
      return res.status(400).json({ message: "Incorrect email or password" });
    }
  const payload = {
  _id: user._id,
  firstName: user.firstName,
  lastName:user.lastName,
  email: user.email,
};
 
const token = jwt.sign({ data: payload }, secret, { expiresIn: expiration });

 
res.status(200).json({ message: "Login successful!", token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports={register,login}