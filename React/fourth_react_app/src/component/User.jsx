import { useParams } from "react-router-dom"

function User(){

    const {username} = useParams();

    return(
        <div>
            <h2>User Component</h2>
            <h3>Welcome {username}</h3>
            <p>This is {username} component...</p>
        </div>
    )
}

export default User;