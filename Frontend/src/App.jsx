import React from 'react'
import NavBar from './Components/NavBar'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <>
    <div className="container">
      <NavBar/>
      <Outlet/>
    </div>
    </>
  )
}

export default App