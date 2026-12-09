import { useSelector } from 'react-redux'
import './App.css'

function App() {
   
  const count = useSelector((state)=>state.counter.count)

  return (
    <div>
      <h1>Count:{count}</h1>
    </div>
  )
}

export default App
