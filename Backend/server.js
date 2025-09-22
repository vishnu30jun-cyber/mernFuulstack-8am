import dbConnect from "./config/db.js";
import {app} from "./index.js"

const port = process.env.PORT
app.listen(port,()=>{
    console.log("Server started...")
    dbConnect();
})