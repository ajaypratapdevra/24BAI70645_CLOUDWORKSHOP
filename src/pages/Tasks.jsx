import { useState } from "react";
import Navbar from "../components/Navbar";
import TaskList from "../components/TaskList";

function Tasks(props){
    const [title,setTitle]=useState("");
    const [search,setSearch]=useState("");

    function addTask(){
        if(title===""){
            return;
        }

        const task={
            id:Date.now(),
            title:title,
            description:"New Task",
            priority:"Medium",
            completed:false,
            deadline:"2026-08-01"
        };

        props.dispatch({
            type:"ADD_TASK",
            payload:task
        });

        setTitle("");
    }

    const list=props.tasks.filter(function(task){
        return task.title.toLowerCase().includes(search.toLowerCase());
    });

    return(
        <>
            <Navbar/>
            <h2>Tasks</h2>

            <input
            placeholder="Task title"
            value={title}
            onChange={function(e){
                setTitle(e.target.value);
            }}
            />

            <button onClick={addTask}>
                Add
            </button>
            <br/>

            <input
            placeholder="Search"
            value={search}
            onChange={function(e){
                setSearch(e.target.value);
            }}
            />

            <TaskList
            tasks={list}
            student={props.student.name}
            toggle={props.toggle}
            remove={props.remove}
            />

        </>
    );
}
export default Tasks;