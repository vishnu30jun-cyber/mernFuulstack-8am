import tokenGenerator from "../config/token.js";
import User from "../model/userModel.js";
import bcrypt from "bcrypt";
export const signUpController = async (req, res) => {
  try {
    const { name, age, email, password, confirmPassword, address } = req.body;
    const image = req.file.path;
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(401).json({
        status: "Fail",
        message: "User Already Exist",
      });
    }
    const checkPassword = password == confirmPassword;
    if (!checkPassword) {
      return res.status(401).json({
        status: "Fail",
        message: "Password and Confirm Password are not match",
      });
    }
    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.insertOne({
      name,
      age,
      email,
      address,
      password: hashPassword,
      image,
    });
    const token = tokenGenerator(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
      maxAge: 24 * 60 * 60 * 1000,
    });
    return res.status(200).json({
      status: "Success",
      messege: "User Register successFully",
      data: user._id,
    });
  } catch (error) {
    res.status(400).json({
      status: "Fail",
      message: `error: ${error.message}`,
    });
  }
};

export const signInController = async (req,res) => {
  try {
    const {email, password } = req.body;
    const isUserExist = await User.findOne({ email });
    if (!isUserExist) {
      return res.status(400).json({
        status: "Fail",
        message: "User Not Found",
      });
    }
    const passwordCheck = bcrypt.compare(password, isUserExist.password);
    if (!passwordCheck) {
      return res.status(400).json({
        status: "Fail",
        message: "Email Or Password is incorrect",
      });
    }
    const token = tokenGenerator(isUserExist._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
      maxAge: 24 * 60 * 60 * 1000,
    });
    return res.status(200).json({
      status: "Success",
      messege: "User Login successFully",
      data: isUserExist._id,
    });
  } catch (error) {
    res.status(400).json({
      status: "Fail",
      message: `error: ${error.message}`,
    });
  }
};
export const signOutController = async (req, res) => {
  res.clearCookie("token");
  res.status(200).json({
    status:"Success",
    message:"User Logout SuccessFully"
  })
};
