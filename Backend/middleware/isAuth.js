
import jwt from "jsonwebtoken"
const isAuth = (req,res,next)=>{
        try {
                const token = req.cookies.token
                if(!token){
                     return res.status(400).json({
                       status: "Fail",
                       message: "Token not found",
                     });
                }
            const decode = jwt.verify(token, process.env.SECRET_KEY);
            if(!decode){
                return res.status(400).json({
                    status:"Fail",
                    message:"Token is not Valid"
                })
            }
            req.userId = decode.userId
                next()
        } catch (error) {
            res.status(400).json({
                status:"Fail",
                message:`msg: ${error.message}`
            })
        }
}

export default  isAuth