import React, { act, useReducer, useState } from 'react'


function todo(state1,action){
     console.log(action);
switch(action.type){
   
    
    case 'Add':
        return [...state1,action.payload]
    case "del":
            let x = state1.filter((i,index) => index!=action.payload)
            console.log(x);
            
            return x

}

}
function USeredTask1() {
const[state,dispatch]=useReducer(todo,[])
const[st,setST]=useState()
function inpt(e){
   setST(e.target.value)
}
  return (
    <div>
      <input type='text' onChange={inpt}></input>
      <button onClick={()=>dispatch({type:'Add',payload:st})}>Click</button> 
   
      {state && state.map((v,index)=>(
     <h3> {v} - <button  onClick={() => dispatch({type:"del",payload:index})}>Delete</button></h3> 
      ))}
      
      
    </div>
  )
}

export default USeredTask1
