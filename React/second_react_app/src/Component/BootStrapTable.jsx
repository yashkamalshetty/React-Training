import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';



function BootStrapTable(){

    const students = [
        {id: 111,name:"Akarsh",city:"Mangalore"},
        {id: 222,name:"pranava",city:"Uppinangadi"},
        {id: 333,name:"Yash",city:"Mangalore"},
        {id: 444,name:"Ajay",city:"Pune"}
    ]
    const handleDeleteButton = (id) =>{
        alert(`Delete user with id : ${id}`);
    }
    return(
        <div className='container mt-4'>
            <h2 className='head3'>Student Table :</h2>
            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>City</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        students.map((s)=>(
                            <tr key={s.id}>
                                <td>{s.id}</td>
                                <td>{s.name}</td>
                                <td>{s.city}</td>
                                <td>
                                    <Button variant="danger" size='em' onClick={()=> handleDeleteButton(s.id)}>Delete</Button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </Table>
        </div>
    )
}
export default BootStrapTable;