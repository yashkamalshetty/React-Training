

function Data() {

    let userName: string = "Akarsh";
    let age: number = 20;
    let isActive: boolean = true;

    const course: string[] = ["React", "Angular", "Vue"];

    type Employee = {
        id: number,
        name: string,
        city: string
    }

    const emp1: Employee = {
        id: 100,
        name: "Akarsh",
        city: "Mangalore"
    }

    return(
        <div>
            <h2>User Profile: </h2>
            <p>Name : {userName}</p>
            <p>Age : {age}</p>
            <p>Is Active : {isActive ? "Yes" : "No"}</p>
            <ul>
                {course.map((c, index) => (
                    <li key={index}>
                        {c}
                    </li>
                ))}
            </ul>
            <p>Employee Id: {emp1.id}</p>
            <p>Employee Name: {emp1.name}</p>
            <p>City: {emp1.city}</p>
        </div>
    )
}

export default Data;