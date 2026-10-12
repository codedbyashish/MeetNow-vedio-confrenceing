import React from 'react'
import { ToastBar } from 'react-hot-toast'

function App() {
  return (
    <>
    <Toaster/>
    <Routes>
      {/* {Private Routes} */}
      <Route path='/login'  element={<Login mode="login" />}/>
      <Route path="/register" element={<Register mode="register"/>}/>
      
    </Routes>
    </>
  )
}

export default App
