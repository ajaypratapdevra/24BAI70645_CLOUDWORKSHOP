import { Link } from "react-router-dom";

function Sidebar(){
    return(
        <>
            <h3>CampusHub</h3>
            <ul>
                <li><Link to="/dashboard">Dashboard</Link></li>
                <li><Link to="/tasks">Tasks</Link></li>
                <li><Link to="/resources">Resources</Link></li>
                <li><Link to="/profile">Profile</Link></li>
            </ul>
        </>
    );
}

export default Sidebar;