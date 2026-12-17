import { Link } from "react-router-dom";

function Navbar(){
    return(
        <>
            <Link to="/dashboard">Dashboard</Link> |
            <Link to="/tasks"> Tasks</Link> |
            <Link to="/resources"> Resources</Link> |
            <Link to="/profile"> Profile</Link>

        </>
    );
}

export default Navbar;