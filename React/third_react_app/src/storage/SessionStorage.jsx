import { useState, useEffect } from "react";

function SessionStorage(){

  const [name,setName] = useState("");

  useEffect(()=>{
    const savedName=sessionStorage.getItem("username");
    if(savedName){
      setName(savedName);
    }
  },[]);

  const handleChange=(event)=>{
    setName(event.target.value);
    sessionStorage.setItem("username", event.target.value);
  }

  return (

    <div>
      <h2>Welcome : {name || "Guest"}</h2>
      <input
      type="text"
      value={name}
      onChange={handleChange}
      placeholder='Enter name'/>
    </div>
  )
}

export default SessionStorage;
