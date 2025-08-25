import React, { useReducer } from 'react'


function reducer(state,action){
    console.log(action);
    
    switch(action.type){
        case "INC":
            return {count1:state.count1+action.payload}
        case "DEC":
            return {count1:state.count1-action.payload}


    }


}
function UseReducerHook() {
    // state management hook. but it is used to manages the complex states
    // syn: const [state, dispatch] = useReducer(function, initialValue)
    const [state1, dispatch] = useReducer(reducer, {count1:0})



  return (
    <div>
        <button onClick={() => dispatch({type:"INC", payload:2})}>+</button>
      {state1.count1}
        <button onClick={() => dispatch({type:"DEC",payload:2})}>-</button>
    </div>
  )
}

export default UseReducerHook
