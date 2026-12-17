import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import { validateLogin } from "../utils/validation";

function Login(){

    const navigate=useNavigate();
    const [user,setUser]=useLocalStorage("user",null);
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState("");

    function login(e){
        e.preventDefault();

        const msg=validateLogin(email,password);
        if(msg){
            setError(msg);
            return;
        }
        const student={
            name:"Akash",
            email:email
        };

        setUser(student);
        navigate("/dashboard");
    }

    return(
        <>
            <h2>CampusHub Login</h2>
            <form onSubmit={login}>
                <input
                type="text"
                placeholder="Email"
                value={email}
                onChange={function(e){
                    setEmail(e.target.value);
                }}
                />
                <br/>

                <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={function(e){
                    setPassword(e.target.value);
                }}
                />
                <br/>

                <button>
                    Login
                </button>

            </form>
            <p>{error}</p>

        </>
    );
}

export default Login;