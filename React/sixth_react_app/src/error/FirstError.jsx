import SecondError from "./Second";

function FirstError(props) {

    // try {
        // throw new Error("Something Went Wrong");
    // } catch (error) {
    //     return <p>Some Error Occured...</p>
    // }

    return(
        <div>
            <h2>First Error Component</h2>
            <h3>{props.name}</h3>
            <SecondError />
        </div>
    )
}

export default FirstError;