import { configureStore } from "@reduxjs/toolkit";
import CountrReducer from '../slices/Counterslice';


 export const store = configureStore({
    reducer:{
        counter:CountrReducer
    }
})
