import Navbar from "../components/Navbar";

function Profile(props){
    return(
        <div>
            <Navbar/>
            <h2>Student Profile</h2>

            <p>Name : {props.student.name}</p>

            <p>Email : {props.student.email}</p>

        </div>
    );
}

export default Profile;