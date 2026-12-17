function TaskCard(props){
    const task=props.task;
    return(
        <div style={{border:"1px solid black",padding:"10px",margin:"10px"}}>
           
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Priority : {task.priority}</p>
            <p>Deadline : {task.deadline}</p>
            <p>Status : {task.completed ? "Completed" : "Pending"}</p>

            <h4>Hello, {props.student}</h4>

            <button onClick={function(){
                props.toggle(task.id);
            }}>
                Toggle
            </button>

            <button onClick={function(){
                props.remove(task.id);
            }}>
                Delete
            </button>

        </div>
    );
}

export default TaskCard;