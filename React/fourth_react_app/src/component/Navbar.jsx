import { Link } from "react-router-dom";

function Navbar(){

    return(
        <div>
            <Link to="/home">Home</Link><br></br>
            <Link to="/profile">Profile</Link><br></br>

            {/* <li><a href="/home">Home</a></li>
            <li><a href="/profile">Profile</a></li> */}
        </div>
    )
}

export default Navbar;