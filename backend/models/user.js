const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,

  email: {
    type: String,
    unique: true,
    required: true,
  },

  password: {
    type: String,
    required: true,
  },

  isAdmin: {
    type: Boolean,
    default: false,
  },

  dob: String,
  gender: String,

  phone: String,
  altPhone: String,

  district: String,
  state: String,
  pincode: String,

  address: {
    doorNo: String,
    streetName: String,
    townName: String,
    district: String,
    state: String,
    phone: String,
    altPhone: String,
    pincode: String,
  },
});

module.exports =
  mongoose.models.User ||
  mongoose.model("User", userSchema);