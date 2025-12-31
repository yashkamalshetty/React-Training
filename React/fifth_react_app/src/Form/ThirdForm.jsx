import { useState } from "react";

function ThirdForm(){

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirm: ''
    });

    const [errors,setErrors] = useState({});

    const handleChange = (event) =>{
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    }

    const validate = () => {
        let errorList = {};

        if (!formData.name.trim()) {
            errorList.name = "Name is Required...";
        }

        if (!formData.email.trim()) {
            errorList.email = "Email is Required...";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errorList.email = "Email is Invalid...";
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{4,}$/;

        if (!formData.password.trim()) {
            errorList.password = "Password is Required...";
        } else if (!passwordRegex.test(formData.password)) {
            errorList.password = "Password must be at least 4 characters long and include a lowercase letter, uppercase letter, and a special character.";
        }

        if (!formData.confirm.trim()) {
            errorList.confirm = "Confirm your password...";
        } else if (formData.confirm !== formData.password) {
            errorList.confirm = "Passwords do not match...";
        }

        return errorList;
    };


    const handleSubmit = ((event) =>{
        event.preventDefault();
        const validateErrors = validate();
        setErrors(validateErrors);

        if(Object.keys(validateErrors).length===0){
            alert(`Name: ${formData.name}, Email: ${formData.email}`);
        }
    })

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <h1>Form Validation</h1>
                <div>
                    <input name="name"
                            type="text"
                            placeholder="Enter Name"
                            value={formData.name}
                            onChange={handleChange} />
                    {errors.name && <p style={{color: 'red'}}>{errors.name}</p>}
                </div><br></br>
                <div>
                    <input name="email"
                            type="email"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange} />
                    {errors.email && <p style={{color: 'red'}}>{errors.email}</p>}
                </div><br></br>
                <div>
                    <input name="password"
                            type="password"
                            placeholder="Enter Password"
                            value={formData.password}
                            onChange={handleChange} />
                    {errors.password && <p style={{color: 'red'}}>{errors.password}</p>}
                </div><br></br>
                <div>
                    <input name="confirm"
                            type="password"
                            placeholder="Confirm Password"
                            value={formData.confirm}
                            onChange={handleChange} />
                    {errors.confirm && <p style={{color: 'red'}}>{errors.confirm}</p>}
                </div><br></br>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default ThirdForm;