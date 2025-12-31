function SecondList(){

    const students = [
        {id: 111,name:"Akarsh",city:"Mangalore"},
        {id: 222,name:"pranava",city:"Uppinangadi"},
        {id: 333,name:"Yash",city:"Mangalore"},
        {id: 444,name:"Ajay",city:"Pune"}
    ]
    return(
        <div>
            <h2>Student List :</h2>
            {
                students.map((student)=>
                <p key = {student.id}>Name : {student.name} City : {student.city}</p>
                )
            }
        </div>
    )
}

export default SecondList;