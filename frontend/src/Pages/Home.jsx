import React, { useEffect, useState } from 'react'
import axiosInstance from '../API/axiosInstance'

function Home() {
  const [user,setUser] = useState([]);
  
  useEffect(()=>{    
    const handlefetchUser =  async () =>{  
      try{
        const response = await axiosInstance.get('/')
        setUser(response.data)
      }   
      catch(err) {
        console.log(err.message)
      }
    }
    handlefetchUser();
  },[])

  return (
  <>
    <div>Welome to Home </div>
    {user && user.map((e,i) => (
      <div key ={i}> { e.email}</div>
    ))}
    </>
  )
}

export default Home