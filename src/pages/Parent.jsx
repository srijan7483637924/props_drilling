import React from 'react'
import Child from './Child'
import { Data } from '../context/Data'
import { useContext } from 'react'

const Parent = () => {
    let name=useContext(Data)
  return (
    <>
    <h1>This is Parent.........{name}</h1>
    <Child/>
    </>
  )
}

export default Parent
