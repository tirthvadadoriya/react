import { useCallback, useEffect, useState,useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [password, setPassword] = useState('')
  const [numberAllow, setNumberAllow] = useState(false)
  const [charAllow, setCharAllow] = useState(false)
  const passRef =useRef(null)

  const passwordGenretor = useCallback(() =>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllow){str+="0123456789"}
    if(charAllow){str+="!@#$%^&*()_+~`|}{[]:;?><,./-='"}

    for (let index = 1; index <= length; index++) {
       let char =Math.floor(Math.random() * str.length + 1)

     pass +=str.charAt(char)
      
    }
    setPassword(pass)


  },[length,setPassword,numberAllow,charAllow])

  const copyclipbord = useCallback(() => {
    passRef.current?.select();
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect( () => {
    passwordGenretor()
  },[length,numberAllow,charAllow,passwordGenretor])


  return (
    <div className='flex  justify-center items-center flex-col gap-4'>
      <div className='flex flex-col justify-center items-center inline-block h-auto w-fit-con bg-gray-700 mt-4 p-5
      rounded-4xl text-lg text-white '>
        <div >
          <input type="text" value={password} readOnly className='w-94 border-4 border-black 'ref={passRef} />
          <button onClick={copyclipbord} className='bg-blue-900 p-1 text-white hover:bg-blue-500'
         >copy</button>
        </div>
          <div className='flex flex-row gap-4'>
        <div>
          <label htmlFor="length">Length: {length}</label>
          <input
            id="length"
            type="range"
            min="8"
            max="30"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        <label>
          <input
            type="checkbox"
            checked={numberAllow}
            onChange={() => setNumberAllow((prev) => !prev)}
          />
          Numbers
        </label>

        <label>
          <input
            type="checkbox"
            checked={charAllow}
            onChange={() => setCharAllow((prev) => !prev)}
          />
          Characters
        </label>
      </div>
    </div>
    <div className='w-100px h-100px inline-block '>
      <img className='w-150 h-100 rounded-4xl' src="https://repository-images.githubusercontent.com/478480151/6900bd9c-0f0d-42b0-9ba1-5a0ae3d29c3d" alt="Password Genrator Logo" />
    </div>
    </div>
    
  )
}

export default App