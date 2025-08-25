import axios from 'axios'
import React, { useEffect, useState } from 'react'


function Apiexample() {
    const [user, setUser] = useState()

    function getData(){
        axios.get("https://dummyjson.com/users")
        .then( res => {
          
            setUser(res.data.users)
        }
        )
    }

    useEffect(getData,[])
  return (
    <div>
       {user && user.map(i => (
        <li>{i.firstName}     {i.lastName}</li>
      ))}
    </div>
  )
}

export default Apiexample
