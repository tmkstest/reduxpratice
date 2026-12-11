import { configureStore } from "@reduxjs/toolkit";
import CountrReducer from '../slices/Counterslice';
import { priceReducer } from "../slices/priceslice";


 export const store = configureStore({
    reducer:{
        counter:CountrReducer,
        priceRed:priceReducer
        

    }
})
