import React, { useRef } from 'react'

export default function UseRefHook() {
    // it will access the dom elements directly and make any chnges without re-render
    const myRef = useRef()
    const divRef = useRef()
    const buttRef = useRef()

    function handleChange(e){
        console.log(myRef.current.name);
        divRef.current.style.width = "500px"
        divRef.current.style.height = "500px"
        divRef.current.style.backgroundColor = "blue"
        console.log(e.key);
        
        
    }

    console.log("hello");

    function handleClick(e){
        // myRef.current.focus()
        myRef.current.disabled = true
        
        

    }
    
  return (
    <div   ref={divRef} onClick={handleChange}>
      <input type='text' ref={myRef} name='user' onKeyDown={handleChange}  />
      <button  onClick={handleClick}>Click</button>
    </div>
  )
}
