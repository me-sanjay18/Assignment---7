import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [otherState, setOtherState] = useState(0)

  useEffect(()=>{
    document.title=`Total Cliks: ${count}`
    console.log(`Effect run: Title Updated`)
  },[count])

  return (
    <>
      <div id='outer'>
        <h1>Document Title Syncer</h1>
        <h4>Curent Count: {count}</h4>
        <button onClick={() => setCount(count + 1)}>Increment Count</button>
        <br />
        <br />
        <button onClick={() => setOtherState(!otherState)}>Toggle Other State (Watch Console)</button>
        <h4>Other state is: {otherState.toString()}</h4>
      </div>
    </>
  )
}

export default App
