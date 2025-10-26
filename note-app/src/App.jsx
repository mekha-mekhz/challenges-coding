import { useState } from 'react'
import Noteapp from './component/noteapp'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Noteapp/>
    </>
  )
}

export default App
