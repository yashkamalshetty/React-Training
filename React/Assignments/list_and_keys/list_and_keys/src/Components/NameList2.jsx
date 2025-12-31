//Task 1

function NameList2() {
    const names = ["Akarsh", "Pranava", "Yash", "Ajay"];

    return (
        <div className='container mt-4'>
            <h2>Unordered List</h2>
            <ul>
                {names.map((name, index) => (
                    <li key={index}>{name}</li>
                ))}
            </ul>
        </div>
    );
}

export default NameList2;