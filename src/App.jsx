import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { customIncreament, decrement, increment, reset } from './slices/Counterslice';
import { changeAmount } from './slices/priceslice';

function App() {
   
  const count = useSelector((state)=>state.counter.count)
 const dispatch =  useDispatch();
const price = useSelector((state)=> state.priceRed.price)

  return (
    <div>
      <h1>Count:{count}</h1>
      <h1>price:{price}</h1>
      <button onClick={()=>dispatch(increment())}>+</button>
      <button onClick={()=>dispatch(decrement())}>-</button>
      <button onClick={()=> dispatch(reset( ))}>Reset</button>
      <button onClick={()=> dispatch(customIncreament(10))}>+10</button>

      <button onClick={()=>dispatch(changeAmount(950))}>Change Amount</button>
    </div>
  )
}

export default App
