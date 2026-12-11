import { createSlice } from "@reduxjs/toolkit";

 const priceSlice = createSlice({
    name:'amount',
    initialState:{
        price:1000
    },
    reducers:{
        changeAmount:(state,action) =>{
            state.price = action.payload
        }
        
    }
})
export  const priceReducer = priceSlice.reducer
export const {changeAmount} = priceSlice.actions