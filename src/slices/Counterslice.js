   import { createSlice } from "@reduxjs/toolkit";


const CounterSlice = createSlice({
    name:"counter",
    initialState:{
        count:0
    },
    reducers:{
        increment:(state,action)=> {
         state.count +=1;
        },
        decrement:(state,action)=> {
         state.count -=1;
        },
        reset:(state,action)=> {
            state.count = 0;
        },
        customIncreament:(state,action) =>{
            state.count += action.payload;
        }
    }
});


export default CounterSlice.reducer

export const {increment,decrement,reset,customIncreament} = CounterSlice.actions