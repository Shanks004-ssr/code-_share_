import React, { useEffect, useState } from 'react'
import io from "socket.io-client";
const socket = io("http://localhost:3000");

function Terminal({output}) {
  const [op,setOp]=useState(``)
  useEffect(()=>{
    socket.on('output-display',(out)=>{
      console.log(out)
      setOp(out)
    })
  },[])
  return (
    <div className='w-full bg-gray-800 my-1 h-48 rounded-xl'>
      <h1 className='text-white p-4'>{op || output}</h1>
    </div>
  )
}

export default Terminal
