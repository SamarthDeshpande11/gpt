
import React, { useEffect } from 'react'
import getCurrentUser from './features/getCurrentUser.js'
import Home from './pages/Home'
import {setUserdata} from './redux/userSlice.js'
import { useDispatch } from 'react-redux'


function App() {

  const dispatch=useDispatch()
useEffect(()=>{
  const getUser=async()=>{
    const data=await getCurrentUser()
    dispatch(setUserdata(data))
  }
  getUser()
},[])
  return (
    <>
      <Home/>
    </>
  )
}

export default App