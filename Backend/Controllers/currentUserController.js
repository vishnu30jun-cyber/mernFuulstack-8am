import User from "../model/userModel.js";

const isCurrentUser = async (req, res) => {
  try {
    const id = req.userId;
    const user = await User.findById(id).select("-password");
    if (!user) {
      return res.status(400).json({
        status: "Fail",
        message: "User Not Found",
      });
    }
    res.status(201).json({
        status:"Success",
        message:"User Authanticate SuccessFully",
        data:user
    });
  } catch (error) {
     res.status(400).json({
      status: "Fail",
      message: `message: ${error.message}`,
    });
  }
};
export default isCurrentUser;
