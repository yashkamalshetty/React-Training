import { useState, useEffect } from "react";

function LocalStorage(){

  const [name,setName] = useState("");

  useEffect(()=>{
    const savedName=localStorage.getItem("username");
    if(savedName){
      setName(savedName);
    }
  },[]);

  const handleChange=(event)=>{
    setName(event.target.value);
    localStorage.setItem("username", event.target.value);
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

export default LocalStorage;