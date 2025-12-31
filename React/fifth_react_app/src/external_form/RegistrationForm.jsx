import { useForm } from 'react-hook-form';

const RegistrationForm = () =>{

    const {
        register,
        handleSubmit,
        formState: {errors},
        watch
    } = useForm();

    const onSubmit = (data) =>{
        alert("Registration Successful : "+JSON.stringify(data,null,2));
    };

    return(
        <div style={{maxWidth: '500px'}}>
            <h2>Registration Form: </h2>
            <form onSubmit={handleSubmit(onSubmit)}>

                <div style={{marginBottom: '10px'}}>
                    <label>Name: </label>
                    <input type='text'
                            {...register("name", {required: "Name is Required"})}
                    />
                    {errors.name && <p style={{color: 'red'}}>
                            {errors.name.message}</p>}
                </div>
                <div style={{marginBottom: '10px'}}>
                    <label>Email: </label>
                    <input type='text'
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
                    <label>Password: </label>
                    <input type='password'
                            {...register("password", {required: "Password is Required",
                                minLength: {
                                    value: 6,
                                    message: "Password must be longer than 6 characters"
                                }
                            })}
                    />
                    {errors.password && <p style={{color: 'red'}}>
                            {errors.password.message}</p>}
                </div>

                <div style={{marginBottom: '10px'}}>
                    <label>Confirm Password: </label>
                    <input type='password'
                            {...register("confirm", {required: "Confirm your password",
                                validate: (value) =>
                                    value === watch("password") || "Passwords do not match"
                            })}
                    />
                    {errors.confirm && <p style={{color: 'red'}}>
                            {errors.confirm.message}</p>}
                </div>
                
                <div style={{marginBottom: '10px'}}>
                    <label>Male: </label>
                    <input type='radio'
                            checked="male"
                            {...register("gender", {required: "Gender is Required"})}
                    />
                    <label>Female: </label>
                    <input type='radio'
                            checked="female"
                            {...register("gender", {required: "Gender is Required"})}
                    />
                    {errors.gender && <p style={{color: 'red'}}>
                            {errors.gender.message}</p>}
                </div>
                
                <div style={{marginBottom: '10px'}}>
                    <label>City: </label>
                    <select
                            {...register("city", {required: "City is Required"})}
                    >
                    <option value="">Select City</option>
                        <option value="Mangalore">Mangalore</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Chennai">Chennai</option>
                    </select>
                    {errors.city && <p style={{color: 'red'}}>
                            {errors.city.message}</p>}
                </div>

                <div style={{marginBottom: '10px'}}>
                    <label>I agree to all the terms and Conditions: </label>
                    <input type='checkbox'
                            {...register("term", {required: "Terms and conditions must be accepted"})}
                    />
                    {errors.term && <p style={{color: 'red'}}>
                            {errors.term.message}</p>}
                </div>

                <br></br>
                <button type='submit'>Submit</button>
            </form>
        </div>

        
    )
}

export default RegistrationForm;
