import { useState } from "react";
function FirstEvent(){

    // const [text, setText] = useState('');
    // const handleClick = (event) => {
    //     setText(event.target.value);
    // }

    const [name, setName] = useState('');
    const handleSubmit = () => {
        alert(`Form Submitted by : ${name}`);
    }

    return(
        <div>
            <h2>React Events : </h2>
            {/* <buttton onClick={handleClick}>Click</buttton> */}

            {/* <input type = "text" placeholder = "Enter Text" onChange = {handleClick}/>
            <p>Your Text : {text}</p> */}

            <form onSubmit={handleSubmit}>
            <h2>Enter Name :</h2>
            <input type="text" value = {name}
            onChange={(event)=>setName(event.target.value)}/><br></br>
            <button type = "submit">Submit</button>
            </form>
        </div>
    )
}
export default FirstEvent;