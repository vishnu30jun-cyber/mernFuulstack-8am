import {configureStore} from "@reduxjs/toolkit"
import productSlice from "./ProductSlice.js";
import userSlice from "./UserSlice.js";
const store = configureStore({
    reducer:{
        products:productSlice,
        users:userSlice
    }
})

export default store