import React from 'react'
import GrandParent from './pages/GrandParent'
import { Data } from './context/Data'


const App = () => {
  let username="Rakesh"
  return (
    <>
    <Data.Provider value={username}>
      <GrandParent/>
    </Data.Provider>
    </>
  )
}

export default App
