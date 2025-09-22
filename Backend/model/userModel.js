import mongoose from "mongoose";
import validator from "validator"
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, "Please Enter Valid Email"],
  },
  image:{
    type:String
  },
  password:{
    type:String,
    required:true
  },
  address:{
    type:String,
    required:true
  }
});

const User = mongoose.model("user",userSchema)
export default User
