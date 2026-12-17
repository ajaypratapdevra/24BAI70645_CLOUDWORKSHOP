import Navbar from "../components/Navbar";

function Dashboard(props){
    const completed=props.tasks.filter(function(task){
        return task.completed;
    }).length;

    const pending=props.tasks.length-completed;
    return(
        <>
            <Navbar/>
            <h2>Welcome</h2>

            <h3>{props.student.name}</h3>

            <p>Total Tasks : {props.tasks.length}</p>

            <p>Completed : {completed}</p>

            <p>Pending : {pending}</p>

        </>

    );
}

export default Dashboard;