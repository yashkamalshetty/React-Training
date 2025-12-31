import { useForm } from 'react-hook-form';
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FormContext } from "../context/FormContext";

const Personal = () =>{

    const navigate = useNavigate();
    const { formData, updateFormData } = useContext(FormContext);

    const {
        register,
        handleSubmit,
        formState: {errors},
        watch,
        setValue
    } = useForm({
    defaultValues: formData.personalDetails || {},
  });

    const onSubmit = (data) =>{
        updateFormData("personalDetails", data);
        navigate("/job");
    };

    const validateAge = (dob) => {
        const birthDate = new Date(dob);
        const age = new Date().getFullYear() - birthDate.getFullYear();
        return age >= 18 || "Must be at least 18 years old";
    };

    const photo = watch("photo");

    return(
        <div className="personal-form-container">
            <style>
            {`
                .personal-form-container {
                max-width: 500px;
                margin: 32px auto;
                background: #fafbfc;
                padding: 24px;
                border-radius: 8px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.07);
                font-family: Arial, sans-serif;
                border: 2px solid;
                }
                .personal-form-container h2 {
                margin-bottom: 20px;
                }
                .personal-form-container label {
                display: block;
                font-weight: 600;
                margin-bottom: 4px;
                }
                .personal-form-container input[type="text"],
                .personal-form-container input[type="date"],
                .personal-form-container input[type="file"] {
                width: 100%;
                padding: 8px;
                margin-bottom: 2px;
                border: 1px solid #ccc;
                border-radius: 4px;
                box-sizing: border-box;
                }
                .personal-form-container button {
                background: #3b4d66ff;
                color: #fff;
                border: none;
                border-radius: 4px;
                padding: 8px 16px;
                font-size: 1em;
                cursor: pointer;
                }
                .personal-form-container button:hover {
                background: #232528ff;
                }
                .personal-form-container p {
                margin: 2px 0 8px 0;
                font-size: 0.96em;
                }
                .personal-form-container img {
                margin-top: 8px;
                border-radius: 4px;
                object-fit: cover;
                }
            `}
        </style>

            <h2>Form 1: Personal Details: </h2>
            <form onSubmit={handleSubmit(onSubmit)}>

                <div style={{marginBottom: '10px'}}>
                    <label>Full Name: </label>
                    <input type='text'
                    placeholder = "Enter Name"
                            {...register("name", {required: "Name is Required",
                                minLength: {
                                    value: 3,
                                    message: "Name must be longer than 3 characters"
                                }
                            })}
                    />
                    {errors.name && <p style={{color: 'red'}}>
                            {errors.name.message}</p>}
                </div>
                <div style={{marginBottom: '10px'}}>
                    <label>Email: </label>
                    <input type='text'
                    placeholder = "Enter Email"
                            {...register("email", {required: "Email is Required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                                    message: "Invalid Email Format"
                                }
                            })}
                    />
                    {errors.email && <p style={{color: 'red'}}>
                            {errors.email.message}</p>}
                </div>
                <div style={{marginBottom: '10px'}}>
                    <label>Phone Number: </label>
                    <input type='text'
                    placeholder = "Enter Phone"
                            {...register("phone", {required: "Phone Number is Required",
                                pattern: {
                                value: /^\d{10}$/,
                                message: "Phone number must be 10 digits",
                            }
                        })}
                    />
                    {errors.phone && <p style={{color: 'red'}}>
                            {errors.phone.message}</p>}
                </div>
                <div style={{marginBottom: '10px'}}>
                    <label>DOB: </label>
                    <input type='date'
                            {...register("dob", {
                                required: "Date of Birth is required",
                                validate: validateAge,
                            })}
                    />
                    {errors.dob && <p style={{color: 'red'}}>
                            {errors.dob.message}</p>}
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Profile Photo: </label>
                    <input
                    type="file"
                    accept="image/*"
                    {...register("photo", {
                        required: "Profile Photo is required",
                    })}
                    />
                    {errors.photo && (
                        <p style={{ color: "red" }}>{errors.photo.message}</p>
                    )}
                </div>

                <div>
                    {photo?.[0] && (
                    <img
                        src={URL.createObjectURL(photo[0])}
                        alt="Preview"
                        width={100}
                        height={100}
                    />
                    )}
                </div>
                <button type='submit'>Next</button>
            </form>
        </div>

        
    )
}

export default Personal;