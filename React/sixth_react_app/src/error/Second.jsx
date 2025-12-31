

function SecondError() {

    throw new Error("An error occured in 2nd Component")

    return(
        <div>
            <h2>Second Error Component</h2>
        </div>
    )
}

export default SecondError;