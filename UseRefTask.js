import React, { useRef } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function UseRefTask() {
     const myRef = useRef()
    const secRef= useRef()
    const thrdRef=useRef(0)
    const fourthRef = useRef()

     function handleClick(){
        myRef.current.focus()
        // fourthRef.current.scrollIntoView({behaviour:"smooth"})


     }

    function alertting(){
        alert(secRef.current.value)
        myRef.current.scrollIntoView()
    }

    function count(){
      console.log(thrdRef.current);
      
thrdRef.current = thrdRef.current+1
    console.log(thrdRef.current); 
    }
    function scrll(){
      fourthRef.current.scrollIntoView()
      
    }
console.log("hello");

    
  return (
    <div>
      <input type='text' ref={myRef} name='user' />
      <button ref={myRef} onClick={handleClick}>Click</button><br></br><br></br>

      <input type='text' ref={secRef} ></input>
      <button onClick={alertting}>Press</button><br></br><br></br>

     
      <button onClick={count}>CountButton</button>
       <br></br><br></br>

{/* <img src='https://www.shutterstock.com/image-photo/front-view-cricket-batsman-action-600nw-2341675921.jpg'/><br></br>

<img src='https://www.shutterstock.com/image-photo/front-view-cricket-batsman-action-600nw-2341675921.jpg'/><br></br>

<img src='https://www.shutterstock.com/image-photo/front-view-cricket-batsman-action-600nw-2341675921.jpg'/><br></br>

<img src='https://www.shutterstock.com/image-photo/front-view-cricket-batsman-action-600nw-2341675921.jpg'/><br></br> */}
<div ref={fourthRef} style={{width:"500px",height:"500px",backgroundColor:"green"}}>
{/* <img  src='https://www.shutterstock.com/image-photo/front-view-cricket-batsman-action-600nw-2341675921.jpg'/> */}
        <button  onClick={scrll}>Scroll</button>
        </div>
        <div ref={myRef} style={{width:"500px",height:"500px",backgroundColor:"red"}}>
{/* <img  src='https://www.shutterstock.com/image-photo/front-view-cricket-batsman-action-600nw-2341675921.jpg'/> */}
        <button  onClick={scrll}>Scroll</button>
        </div>
    </div>
  )
}

export default UseRefTask
