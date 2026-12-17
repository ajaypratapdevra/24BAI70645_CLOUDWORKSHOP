import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom";
import { useEffect,useReducer } from "react";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Resources from "./pages/Resources";
import Profile from "./pages/Profile";

import taskReducer from "./reducers/taskReducer";
import useLocalStorage from "./hooks/useLocalStorage";
import useFetch from "./hooks/useFetch";

function App(){

    const [student,setStudent]=useLocalStorage("user",null);
    const [savedTasks,setSavedTasks]=useLocalStorage("tasks",[]);
    const [resources,setResources]=useLocalStorage("resources",[]);
    const [tasks,dispatch]=useReducer(taskReducer,savedTasks);
    const {data,loading,error}=useFetch("https://jsonplaceholder.typicode.com/posts");

    useEffect(function(){
        setSavedTasks(tasks);
    },[tasks]);

    function removeTask(id){
        dispatch({
            type:"DELETE_TASK",
            payload:id
        });

    }

    function toggleTask(id){
        dispatch({
            type:"TOGGLE_TASK",
            payload:id
        });
    }

    return(
        <BrowserRouter>

            <Routes>
                <Route path="/" element={<Login/>}/>
                <Route
                path="/dashboard"
                element={

                    student?

                    <Dashboard

                    student={student}

                    tasks={tasks}

                    />

                    :

                    <Navigate to="/"/>
                }
                />

                <Route
                path="/tasks"
                element={
                    student?

                    <Tasks

                    student={student}

                    tasks={tasks}

                    dispatch={dispatch}

                    remove={removeTask}

                    toggle={toggleTask}

                    />

                    :

                    <Navigate to="/"/>

                }
                />

                <Route

                path="/resources"

                element={

                    student?

                    <Resources

                    resources={resources}

                    setResources={setResources}

                    />

                    :

                    <Navigate to="/"/>
                }
                />

                <Route

                path="/profile"

                element={

                    student?

                    <Profile

                    student={student}

                    />

                    :

                    <Navigate to="/"/>

                }

                />

            </Routes>

            {
                student &&
                <div style={{padding:"20px"}}>

                    <h2>Latest Posts</h2>

                    {
                        loading && <p>Loading...</p>
                    }

                    {
                        error && <p>{error}</p>
                    }

                    {
                        data.map(function(post){

                            return(

                                <div key={post.id}>

                                    <h4>{post.title}</h4>

                                    <p>{post.body}</p>

                                </div>

                            );

                        })
                    }

                </div>
            }

        </BrowserRouter>

    );

}

export default App;