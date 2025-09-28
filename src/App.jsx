import { useState } from 'react'

import './gautam.css'

function App() {
  const [count, setCount] = useState(0) 
  return (
    <div>
      <div className="main">

     <div className='name'> this is a  {count}</div>
     {/* <button onClick={()=> {setCount(count-1)}}>click me</button> */}
    <button onClick={()=> setCount(count+1)}>click me </button>
      </div>

      
 <div className="main">

     <div className='name'> this is a  {count}</div>
     {/* <button onClick={()=> {setCount(count-1)}}>click me</button> */}
    <button onClick={()=> setCount(count-1)}>click there </button>
      </div>

       <div className="main">

     <div className='name'> this is a  {count}</div>
     {/* <button onClick={()=> {setCount(count-1)}}>click me</button> */}
    <button onClick={()=> setCount(count*2)}>click me </button>
      </div>
      
      <div className="main">
     <div className='name'> this is a clear button </div>
     {/* <button onClick={()=> {setCount(count-1)}}>click me</button> */}
    <button onClick={()=> setCount(removeEventListener)}>clear </button>
      </div>

    </div>


  )
}

export default App
