import { useState } from 'react'
import{BrowserRouter,Routes,Route} from 'react-router-dom'
import Contact from './component/Contact'

function App() {
  

  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path="/contact" element={<Contact/>} />
      </Routes>
    </BrowserRouter>
    </>
  )
}


export default App
