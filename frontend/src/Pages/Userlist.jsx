import React, { useEffect, useState } from 'react'
import axiosInstance from '../API/axiosInstance';
import '../css/Home.css';
import _ from 'lodash';

function Userlist() {

    const [data , setData] = useState([]);
    const [page,setPage] = useState(1);
    const [hasMore , setHasmore] = useState(true);

    //method for fetch all details from userdetails
    const handleFetchData = async () => {
        try{  
            const controller = new AbortController;
            const signal = controller.signal;         
            const response = await axiosInstance.get(`/Details?page=${page}&limit=20`, {signal});
            setData([...data,...response.data])
            if(response.data.length == 0){
                setHasmore(false); 
            }
        }
        catch (err) {
            console.log(err.message);
        }
    }
    console.log(page,hasMore);
    

    //method for evoke handlefetch data
    useEffect(() => {     
        const controller = new AbortController;  
        handleFetchData();
        return () => {
            controller.abort();
        }
    },[page])

    //useEFfects for setting up the page count
    useEffect(() => {
        const handleScroll = _.throttle(() => {
            const {clientHeight, scrollTop, scrollHeight} = document.documentElement;
            if(scrollTop + clientHeight + 1 >= scrollHeight){
                if(hasMore){
                    setPage(prev => prev + 1);
                }
            }    
        },500)
       window.addEventListener("scroll", handleScroll);
       return () => {
        window.removeEventListener("scroll", handleScroll);
       }
    },[hasMore])

  return (
    <>
    <div>
        <ul>
            { data && data.map((e,i) => (
                <li className ='list' key={i}>{e.name}</li>
            ))}
        </ul>
    </div>
    </>
  )
}

export default Userlist