import {signInWithPopup} from 'firebase/auth'
import React from 'react'
import {auth,googleProvider} from "../../utils/firebase.js"
import api from "../../utils/axios.js"




function Home() {
    const handleLogin=async(token)=>{
    try {
      const {data}=await api.post("/auth/login",{token})
      console.log(data)
    } catch (error) {
      console.log(error)
    }
  }
    const googleLogin=async()=>{
        const data=await signInWithPopup(auth,googleProvider)
        const token=await data.user.getIdToken()
        console.log(token)
        await handleLogin(token)
        console.log(data)
    }
  return (
    <div className='h-screen flex bg-[#0d0f14] text-white overflow-hidden'>
        
      <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm'>
        <div className='w-[340px] bg-[#13151c] border border-white/[0.08] rounded-'>

        </div>
      </div>
    </div>
  )
}

export default Home
