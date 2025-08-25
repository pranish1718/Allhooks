import { type } from '@testing-library/user-event/dist/type';
import axios from 'axios'
import React, { useEffect, useReducer, useState } from 'react'
import Card from 'react-bootstrap/Card';

function cartmgmt(state,action){
    switch(action.type){
        case 'ADD':
            return {cart:[...state.cart,action.payload],totalPrice:state.totalPrice+action.payload.price}

            case "del":
                let reoveItem=state.cart[action.payload]
                 let x = state.cart.filter((i,index) => index!==action.payload)
                 
        // if (!reoveItem)
        //     return state
                 let amount=state.totalPrice-reoveItem.price
                 let z=state.totalPrice-reoveItem.price
            return {cart:x,totalPrice:z}
    }

}

function Apitask() {
    const[post,setPost]=useState()
    const [isCartView, setIsCartView] = useState(false)
    const[cartadd,setCartAdd]=useState()

    function alertting(){
        setCartAdd('added')
    }

    function getApi(){
        axios.get('https://dummyjson.com/products')
            .then(res=>{
                 console.log(res.data);
                
                setPost(res.data.products)
            })
        
    }
       useEffect(getApi,[])
       const[product,dispatch]=useReducer(cartmgmt,{cart:[], totalPrice:0})


  return (
     <div>
        
        <div>
           
            <button onClick={() => setIsCartView(! isCartView)}>CART</button>
        </div>
        {!isCartView &&
    <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)', gap:'20px'}}>
      
        {post&&post.map(p=>(
     <Card className='postss' style={{ width: '18rem',border:'1px solid' }}>
      <Card.Body>
       <center> <Card.Title ><h3>{p.title}</h3></Card.Title>
        <img style={{height:'100px',width:'100px'}} src={p.thumbnail}/><br></br>
       <h3 >Rating:{p.rating}</h3>
       <h3>Price:{p.price}</h3>
       </center>
      </Card.Body>
   
     <center><button onClick={()=>{
        dispatch({type:'ADD',payload:p}) 
        alert("added")}}>Add to Cart</button></center> 
   
    </Card>
        )) }
        
      </div>
}

{isCartView && 
      
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'20px'}}>
 {product&&product.cart.map((i,index)=>(
        <Card style={{ width: '18rem',border:'1px solid' }}>
           
                <center> <Card.Title ><h3>{i.title}</h3></Card.Title>
        <img style={{height:'100px',width:'100px'}} src={i.thumbnail}/><br></br>
       <h3 >Rating:{i.rating}</h3>
       <h3>Price:{i.price}</h3>
     
       <button onClick={()=>dispatch({type:'del',payload:index})}>Remove</button>
       </center>
    

           
        </Card>
         ))}
         <h2>your cart price: {product.totalPrice}</h2>
    </div>
}
    </div>
        
    
   
  )
}

export default Apitask


    
            
 
