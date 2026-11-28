import { useState } from 'react'
function App() {
  const [color, setColor] = useState('orange')

  return (
    <div className="w-full h-screen" 
    style={{ backgroundColor: color }}>
    <div className="fixed flex flex-wrap justify-center  bottom-12 inset-x-0 px-2">
     <div className="flex flex-wrap items-center justify-center h-full gap-4 bg-white rounded-lg px-4 py-2 shadow-lg m-4 border-2">
       
        <button onClick={() => setColor("red")} className='outline-none px-4 py-1 rounded-full text-white border-2' style={{ backgroundColor: "red" }}>red</button>
         <button onClick={() => setColor("green")} className='outline-none px-4 py-1 rounded-full text-white border-2' style={{ backgroundColor: "green" }}>green</button>
           <button onClick={() => setColor("blue")} className='outline-none px-4 py-1 rounded-full text-white border-2' style={{ backgroundColor: "blue" }}>blue</button>
             <button onClick={() => setColor("black")} className='outline-none px-4 py-1 rounded-full text-white border-2' style={{ backgroundColor: "black" }}>black</button>
              <button onClick={() => setColor("white")} className='outline-none px-4 py-1 rounded-full text-black border-2' style={{ backgroundColor: "white" }}>white</button>
              </div>
        </div>


      
    </div> 
  )
}

export default App
