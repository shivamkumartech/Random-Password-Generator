import { useCallback, useEffect, useState, useRef } from 'react'

function App() {

  const [length, setLength] = useState(8)

  const [numAllowed, setNumAllowed] = useState(false)

  const [charAllowed, setCharAllowed] = useState(false)

  const [password, setPassword] = useState("")

  const [isCopied, setIsCopied] = useState(false)

  // useRef Hook

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {

    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)
    setIsCopied(false)
  }, [length, numAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 101);
    window.navigator.clipboard.writeText(password)

    setIsCopied(true)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numAllowed, charAllowed, passwordGenerator])

  return (

    <div className='w-full max-w-md mx-auto shadow-xl rounded-xl px-6 py-5 my-10 bg-gray-800 text-orange-400'>

      <div className="mb-6 text-center">
        <h1 className='text-white text-2xl font-bold mb-2'>
          Random Password Generator
        </h1>
        <p className='text-gray-400 text-sm'>
          Generate strong, random, and unique passwords with 1 click.
        </p>
      </div>

      <div className='flex shadow-sm rounded-lg overflow-hidden mb-4'>
        <input
          type='text'
          value={password}
          className='outline-none w-full py-1 px-3 bg-white '
          placeholder='Password'
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={passwordGenerator}
          className='outline-none bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 shrink-0 cursor-pointer transition-colors border-r border-gray-400'
          title="generate new password"
        >
          ↻
        </button>
        <button
          onClick={copyPasswordToClipboard}
          className={`outline-none text-white px-3 py-0.5 shrink-0 cursor-pointer transition-colors ${isCopied ? 'bg-green-600' : 'bg-blue-700 hover:bg-blue-800'}`}
          title='copy password'
        >
          {isCopied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <div className='flex flex-wrap text-sm gap-x-4 gap-y-3 accent-blue-600 mt-4'>
        <div className='flex items-center gap-x-1'>
          <input
            type='range'
            min={6}
            max={100}
            value={length}
            className='cursor-pointer'
            onChange={(e) => { setLength(e.target.value) }}
          />
          <label>Length: {length}</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input
            type='checkbox'
            defaultChecked={numAllowed}
            id='numberInput'
            onChange={() => {
              setNumAllowed((prev) => !prev)
            }}
          />
          <label htmlFor='numberInput'>Numbers</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input
            type='checkbox'
            defaultChecked={charAllowed}
            id='characterInput'
            onChange={() => {
              setCharAllowed((prev) => !prev)
            }}
          />
          <label htmlFor='characterInput'>Characters</label>
        </div>

      </div>

    </div >

  )
}

export default App