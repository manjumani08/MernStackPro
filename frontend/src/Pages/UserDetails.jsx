import React, { useState } from 'react'
import axiosInstance from '../API/axiosInstance';
import '../css/UserDetails.css'

function UserDetails() {
  const [name ,setName] = useState('');
  const [age , setAge] = useState(0);
  const [address , setAddress] = useState('');

  const handleUserDetails = async (e) => {
    e.preventDefault();
    try{
      const response = await axiosInstance.post('/Details' , {name , age, address})
      console.log(response);
    }
    catch(err) {
      console.log(err.message);     
    }
  }
  return (
    <>
    <div className='dvform'>
    <form className='form' onSubmit={handleUserDetails}>
        <input  className ='input' type='text' onChange={ e => setName(e.target.value)}></input>
        <input  className ='input' type='number' onChange={ e => setAge(e.target.value)}></input>
        <input  className ='input' type='text' onChange={ e => setAddress(e.target.value)}></input>
        <button className ='btnf'>Add</button>
    </form>
    </div>

    </>
  )
}

export default UserDetails