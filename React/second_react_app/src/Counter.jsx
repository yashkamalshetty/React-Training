import { useState } from "react";

function Counter(){

    const [count, setCount] = useState(0);

    // function update(){
    //     setCount(count+1);
    // }

    return(
        <div>
            <h2>Counter : {count}</h2>
            <button onClick={()=>setCount(count+1)}>Increment</button><br/><br/>
            <button onClick={()=>setCount(count-1)}>Decrement</button>
        </div>
    )
}

export default Counter;