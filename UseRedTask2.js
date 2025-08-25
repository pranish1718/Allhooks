import React, { useReducer } from 'react'
import Card from 'react-bootstrap/Card';

function cartmgmt(pdt,action){
  switch(action.type){
    case 'ADD':

      return {cart:[...pdt.cart,action.payload],totalPrice:pdt.totalPrice+action.payload.price}
      
    
      

      case 'del':
        const itemToRemove = pdt.cart[action.payload];
        console.log(itemToRemove.price);
        
        if (!itemToRemove) return pdt;
        let z=pdt.totalPrice-itemToRemove.price
          let x = pdt.cart.filter((i,index) => index!==action.payload)
            return {cart:x,totalPrice:z}
  }
}


function UseRedTask2() {
    let products=[{
        name:'cricket Bat',
        price:1234,
        material:'englishWhite'
    },{
          name:'vollley Ball',
        price:699,
        material:'nivia'
    },
    {
        name:'Shuttle Bat',
        price:800,
        material:'Yonex'
    }

]
const[product,dispatch]=useReducer(cartmgmt,{cart:[], totalPrice:0})
console.log(product.totalPrice);


  return (
   <div>
     
       <div style={{display:'flex'}}>
       {products&& products.map(prd=>(
      <Card style={{ width: '18rem' }}>
       
            <Card.Body>
       <center><Card.Title>Sports</Card.Title></center> <br></br>
        name: {prd.name}<br></br>
       price:  {
         prd.price
         }<br></br>
        material: {prd.material}<br></br>
        <button>BUY</button> 
<button onClick={()=>dispatch({type:'ADD',payload:prd})}>ADD TO CART</button>
      </Card.Body>
    </Card>
        ))}
    
    </div>
    
     {product.cart.map((i,index) => (
      <Card style={{ width: '18rem' }}>
      <h3>name:{i.name} price:{i.price}  
      <button onClick={()=>dispatch({type:'del',payload:index})}>del</button></h3>
 
     
     </Card>  ))} 
     <h2>Total price for your products:{product.totalPrice}</h2> 
      </div>
  )
}

export default UseRedTask2
