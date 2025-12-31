import { useFormik } from 'formik';
import * as Yup from 'yup';

const Task1 = () => {
    const validationSchema = Yup.object({
        name: Yup.string()
        .required("Name is required"),

        email: Yup.string()
        .email("Invalid Email Format")
        .required("Email is required"),

        password: Yup.string()
        .min(6, "Password must be atleast 6 characters")
        .required("Password is required"),

        confirm: Yup.string()
        .oneOf([Yup.ref('password'), null], "Passwords Do not Match")
        .required("You must confirm your password!!"),

        gender: Yup.string()
        .required("You must Select a gender"),

        city: Yup.string()
        .required("You must Select a City"),

        terms: Yup.string(true)
        .required("You must accept the terms and conditions!!")
    });
    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            confirm: '',
            gender: '',
            city: '',
            terms: ''
        },
        validationSchema: validationSchema,
        onSubmit: (values)=>{
            alert("Registration Successful" + JSON.stringify(values,null,2));
        }
    });

    return(
        <div style={{maxWidth: '500px', margin: 'auto', padding: '20px'}}>
            <h2>Register: </h2>
            <form onSubmit={formik.handleSubmit}>
                <div style={{marginBottom: '10px'}}>
                    <label>Name: </label>
                    <input
                        type='text'
                        name='name'
                        value={formik.values.name}
                        placeholder='Enter Name'
                        onChange={formik.handleChange} />

                        {formik.touched.name && formik.errors.name &&(
                            <div style={{color: 'red'}}>{formik.errors.name}</div>
                        )}
                </div>

                {/* Email Input */}
                <div style={{marginBottom: '10px'}}>
                    <label>Email: </label>
                    <input
                        type='email'
                        name='email'
                        value={formik.values.email}
                        placeholder='Enter Email'
                        onChange={formik.handleChange} />

                        {formik.touched.email && formik.errors.email &&(
                            <div style={{color: 'red'}}>{formik.errors.email}</div>
                        )}
                </div>

                {/* Password Input */}
                <div style={{marginBottom: '10px'}}>
                    <label>Password: </label>
                    <input
                        type='password'
                        name='password'
                        value={formik.values.password}
                        placeholder='Enter Password'
                        onChange={formik.handleChange} />

                        {formik.touched.password && formik.errors.password &&(
                            <div style={{color: 'red'}}>{formik.errors.password}</div>
                        )}
                </div>

                {/* Confirm Password */}
                <div style={{marginBottom: '10px'}}>
                    <label>Confirm Password: </label>
                    <input
                        type='password'
                        name='confirm'
                        value={formik.values.confirm}
                        placeholder='Re-Enter Password'
                        onChange={formik.handleChange} />

                        {formik.touched.confirm && formik.errors.confirm &&(
                            <div style={{color: 'red'}}>{formik.errors.confirm}</div>
                        )}
                </div>

                {/* Gender Input */}
                <div style={{marginBottom: '10px'}}>
                    <label>Male: </label>
                    <input
                        type='radio'
                        name='gender'
                        value='male'
                        checked={formik.values.gender === 'male'}
                        onChange={formik.handleChange} />
                    <label>Female: </label>
                    <input
                        type='radio'
                        name='gender'
                        value='female'
                        checked={formik.values.gender === 'female'}
                        onChange={formik.handleChange} />

                    {formik.touched.gender && formik.errors.gender &&(
                        <div style={{color: 'red'}}>{formik.errors.gender}</div>
                    )}
                </div>

                
                {/* City Input */}
                <div style={{marginBottom: '10px'}}>
                    <label>City: </label>
                    <select value={formik.values.city}
                     name='city'
                     onChange={formik.handleChange}>
                        <option value="">Select City</option>
                        <option value="Mangalore">Mangalore</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Chennai">Chennai</option>
                    </select>

                        {formik.touched.city && formik.errors.city &&(
                            <div style={{color: 'red'}}>{formik.errors.city}</div>
                        )}
                </div>


                {/* Terms and Conditions */}
                <div style={{marginBottom: '10px'}}>
                    <label>I agree to all the terms and Conditions: </label>
                    <input
                        type='checkbox'
                        name='terms'
                        value={formik.values.terms}
                        onChange={formik.handleChange} />

                        {formik.touched.terms && formik.errors.terms &&(
                            <div style={{color: 'red'}}>{formik.errors.terms}</div>
                        )}
                </div>
                <br></br>
                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}
export default Task1;



