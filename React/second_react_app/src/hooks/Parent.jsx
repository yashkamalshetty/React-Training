import { useRef } from "react";
import Child from "./Child";

function Parent(){

    let inputRef = useRef(null);

    function handleButton(){
        inputRef.current.style.color = "red";
    }


    return(
        <div>
            <h2>Parent Component : </h2>
            <Child />
            <button onClick={handleButton}>Update</button>
        </div>
    )
}

export default Parent;