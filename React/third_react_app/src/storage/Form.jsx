//name, email, checklist for city, checkbox for male and female, phone no
import { useState, useEffect } from "react";


function Form() {

    const [name,setName] = useState("");
    const [email, setEmail] = useState("");
    const [gender, setGender] = useState("");
    const [city, setCity] = useState("");
    const [phone, setPhone] = useState("");

  useEffect(()=>{
    const savedData = sessionStorage.getItem("formData");
        if (savedData) {
            const data = JSON.parse(savedData);
            setName(data.name);
            setEmail(data.email);
            setGender(data.gender);
            setCity(data.city);
            setPhone(data.phone);
    }
  },[]);

  const handleStorage=(e)=>{
    e.preventDefault();
        const data = { name, email, gender, city, phone };
        sessionStorage.setItem("formData", JSON.stringify(data));
    };
    return (
        <div>
            <form onSubmit={handleStorage}>
                <label>Name: </label>
                <input type="text" value={name} placeholder="Enter Name" required onChange={e => setName(e.target.value)}/>
                <br />
                <label>Email: </label>
                <input type="email" value={email} placeholder="Enter Email" required onChange={e => setEmail(e.target.value)}/>
                <br />
                <label>Gender: </label>
                <label>
                    <input type="radio" value={gender} required onChange={e => setGender(e.target.value)}/>
                    Male
                </label>
                <label>
                    <input type="radio" value={gender} required onChange={e => setGender(e.target.value)}/>
                    Female
                </label>
                <br />
                <label>City: </label>
                <select value={city} required onChange={e => setCity(e.target.value)}>
                    <option value="">Select City</option>
                    <option value="Mangalore">Mangalore</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Chennai">Chennai</option>
                </select>
                <br />
                <label>Phone: </label>
                <input type="number" value={phone} placeholder="Enter Phone Number" required onChange={e => setPhone(e.target.value)}/>
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
}

export default Form;