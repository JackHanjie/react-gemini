import React, { memo } from 'react'
import Siderbar from './components/Sidebar/Siderbar.jsx'
import './App.css'
import Main from './components/Main/Main.jsx'
const App = memo(() => {
  return (
    <>
      <Siderbar />
      <Main />
    </>
  )
})

export default App