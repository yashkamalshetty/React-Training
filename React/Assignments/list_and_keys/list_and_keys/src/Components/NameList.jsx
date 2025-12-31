// Task 2, Task 3, Task 4, Task 5

import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';



function NameList(){

    const [names, setNames] = useState([
        {id: 100,name:"Akarsh",age:"21"},
        {id: 200,name:"pranava",age:"20"},
        {id: 300,name:"Yash",age:"21"},
        {id: 400,name:"Ajay",age:"20"}
    ])

    const [name,setName] = useState()
    const [age,setAge] = useState()
    const [id,setid] = useState(500)

    const handleDeleteButton = (id) =>{
        const newNames = names.filter((c)=> c.id !== id);
        setNames(newNames);
    }
    const handleAdd = (e) =>{
        e.preventDefault()
        setNames([...names,{id:id, name:name,age:age}])
        setid(id + 100)
    }
    return(
        <div className='container mt-4'>
            <h2 className='head3'>Student Table :</h2>
            {
            names.length === 0 ? (
                <p style={{ textAlign: "center", color: "red", fontStyle: "italic", fontWeight: "bold" }}>No students available.</p>
            ) : (
                <Table striped bordered hover responsive>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Age</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            names.map((s)=>(
                                <tr key={s.id}>
                                    <td>{s.id}</td>
                                    <td>{s.name}</td>
                                    <td>{s.age}</td>
                                    <td>
                                        <Button variant="danger" size='em' onClick={()=> handleDeleteButton(s.id)}>Delete</Button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </Table>
            )}
            <hr />
            <div className="mt-4">
            <h2>Add New User</h2>
            <Form onSubmit={handleAdd}>
                <Form.Group className="mb-3" controlId="formUserName">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter name"
                        required
                        onChange={(e) => setName(e.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formUserAge">
                    <Form.Label>Age</Form.Label>
                    <Form.Control
                        type="number"
                        placeholder="Enter age"
                        required
                        onChange={(e) => setAge(e.target.value)}
                    />
                </Form.Group>
                <Button variant="primary" type="submit">
                    Submit
                </Button>
            </Form>
        </div>
        <hr />
        </div>
    )
}
export default NameList;