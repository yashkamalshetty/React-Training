import EmployeeCard from "./EmployeeCard";

function EmployeeList(){

    const employees = [
        {id: 111,name:"Akarsh",city:"Mangalore"},
        {id: 222,name:"Pranava",city:"Uppinangadi"},
        {id: 333,name:"Yash",city:"Mangalore"},
        {id: 444,name:"Ajay",city:"Pune"}
    ]
    return(
        <div>
            <h2>Employee List :</h2>
            {
                employees.map((employee)=>
                 <EmployeeCard key={employee.id} name={employee.name} city={employee.city}></EmployeeCard>
                )
            }
        </div>
    )
}

export default EmployeeList;