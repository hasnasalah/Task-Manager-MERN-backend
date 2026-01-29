const { Schema, model } = require('mongoose');
const bcrypt = require('bcrypt');
const mongoose=require("mongoose");
 
const userSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/.+@.+\..+/, 'Must use a valid email address'],
  },
    githubId: {
      type: String,
      unique: true,
      sparse: true, // allows multiple users with no githubId
    },
  password: {
    type: String,
    minlength: 5,
  },
});
 
// hash user password
userSchema.pre('save', async function () {
    if (!this.password) return; 
  if (this.isNew || this.isModified('password')) {
    const saltRounds = 10;
    this.password = await bcrypt.hash(this.password, saltRounds);
  }
});
 
// custom method to compare and validate password for logging in
userSchema.methods.isCorrectPassword = async function (password) {
  return bcrypt.compare(password, this.password);
};
 
const User = model('User', userSchema);
 
module.exports = User;