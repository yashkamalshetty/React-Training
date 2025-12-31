import { Link } from "react-router-dom";
function Home(){

    return(
        <div>
            <h2>Home Component</h2>
            <p>This is home component</p>
            <Link to="/profile">Profile</Link><br></br>
        </div>
    )
}

export default Home;