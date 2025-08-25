import React, { useContext, useState } from 'react'
import { datatrans } from './UseCoonPare'

function Child2() {
    let { isDark }=useContext(datatrans)
    const[logi,setLogi]=useState({mailid:'',pass:''})
    
   
const[logo,setLogo]=useState('')
const[log,setLog]=useState(false)


 
    function FormC(e){
        setLogi({...logi,[e.target.name]:e.target.value})

    }

    function loginn(){
      if(logi.mailid && logi.pass){
          setLogo(true)
            setLog('Login Successfully')
           
           
      }else{
        alert('Fill both fields')
      }
    }
   
  
     function logout(){
     setLog('Logout Successfully')
      setLogo(false)
     
       setLogi({mailid:'',pass:''})
    }
    
  return (
    <div>
       {/* <p>Thanks for login {logi.mailid}</p> */}
     {!logo && <div><input type='mail' placeholder='Email' onChange={FormC} name='mailid' value={logi.mailid}></input><br></br> 
            <input type='text' placeholder='password' onChange={FormC} name='pass' value={logi.pass}></input><br></br></div>}
             { !logo && <button onClick={loginn}>login</button> }
              {log}<br/>
        {logo && <button onClick={logout}>logout</button>}

 {isDark}
    </div>
  )
}

export default Child2
