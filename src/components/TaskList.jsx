import TaskCard from "./TaskCard";

function TaskList(props){
    return(
        <>
            {
                props.tasks.map(function(task){
                    return(
                        <TaskCard
                        key={task.id}
                        task={task}
                        student={props.student}
                        toggle={props.toggle}
                        remove={props.remove}
                        />
                    );
                })
            }
        </>
    );
}

export default TaskList;