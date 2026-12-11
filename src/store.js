import { configureStore } from "@reduxjs/toolkit";
import CustomerReducers from './slices/customerslice'


 export const store =configureStore({
    devTools:true,
    reducer:{
        customers:CustomerReducers
    }    
 })
