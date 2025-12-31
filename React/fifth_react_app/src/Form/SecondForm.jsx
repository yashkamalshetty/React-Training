import { useRef } from "react";

function SecondForm(){

    const nameRef = useRef();

    const handleSubmit = (event) =>{
        event.preventDefault();
        alert(`Name: ${nameRef.current.value}`);
    };

    return(
        <div>
            <h1>Uncontrolled Form</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" ref={nameRef} placeholder="Enter Name" /><br></br>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default SecondForm;