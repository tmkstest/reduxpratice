import React, { useState } from 'react'
import {addCustomer as addCustomerAction} from './slices/customerslice'
import { useDispatch } from 'react-redux';

function CustomerAdd() {
    const [input, setInput] = useState("");
  // const [customers, SetCustomers] = useState([]);
  const dispatch =  useDispatch()

   function addCustomer() {
        if (input) {
          //  SetCustomers((prviousstate)=>[...prviousstate,input ])
         dispatch(addCustomerAction(input)) 
            setInput("")   
        }
    
   }
  return (
     <>
    <div><h3>Add New Customer</h3>
      <input type="text" value={input} onChange={(e)=> setInput(e.target.value)} />
      <button onClick={addCustomer} >Add</button></div>
      </>
  )
}

export default CustomerAdd