import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios"
export const getAllProducts = createAsyncThunk("getAllProducts",async ()=>{
           try {
             const res = await axios.get("https://dummyjson.com/products");
             return(res.data.products);
           } catch (error) {
                console.log(error.message)
           }
})
const ProductSlice = createSlice({
    name:"ProductSlice",
    initialState:{
        productList:[{}],
        isLoading:false,
        
    },
    reducers:{

    },
    extraReducers:(builder)=>{
        builder.addCase(getAllProducts.pending, (state,action)=>{
                state.isLoading = true
                state.productList = []
        }).addCase(getAllProducts.rejected,(state,action)=>{
            state.isLoading = true;
            state.productList = [];
        }).addCase(getAllProducts.fulfilled,(state,action)=>{
                state.isLoading= false
                state.productList = action.payload
        })

    }
})

export default ProductSlice.reducer