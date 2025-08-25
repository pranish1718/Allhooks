import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Table from 'react-bootstrap/Table';

function Apitask2() {
 const[user,setUser]=useState()
 function getUser(){
 axios.get('https://jsonplaceholder.typicode.com/users')
 .then(res=>{
    
    setUser(res.data)
 })
    
 }
 useEffect(getUser,[])
  return (
    <div>
     
            <Table striped bordered hover style={{
                border:'1px solid',
                width:'90%'
            }}>
      <thead>
        <tr >
          <th>id</th>
        <th> Name</th>
          <th>UserName</th>
          <th>Email</th>
            <th>City</th>
              <th>PhoneNO</th>
                 <th>website</th>
               
          
        </tr>
        
      </thead>
         {user && user.map(u=>(
      <tbody>
       
       <tr>
            
          <td>{u.id}</td>
            <td >{u.name}</td>
            <td>{u.username}</td>
            <td>{u.email}</td>
            <td>{u.address.city}</td>
            <td>{u.phone}</td>
            <td>{u.website}</td>
            
        </tr>
       
      
     
      </tbody>
        ))}
    </Table>
   
  
    </div>
  )
}

export default Apitask2
