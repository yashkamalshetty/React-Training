import { useState } from "react";

function Para(){

    const [show, setShow] = useState(true);

    return(
        <div>
            <h2>Show or Hide Para</h2>
            <button onClick={()=>setShow(!show)}>
                {show ? "Hide" : "Show Text"}
            </button>
            {
                show && <p>This is Akarsh Rai!!!</p>
            }   
        </div>
    )
}

export default Para;