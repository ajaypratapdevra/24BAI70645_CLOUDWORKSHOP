import { useState } from "react";
import Navbar from "../components/Navbar";
import ResourceList from "../components/ResourceList";

function Resources(props){
    const [title,setTitle]=useState("");
    const [category,setCategory]=useState("");

    function addResource(){
        if(title===""){
            return;
        }

        const obj={
            id:Date.now(),
            title:title,
            category:category,
            url:"https://google.com"
        };

        props.setResources(function(old){
            return [...old,obj];
        });

        setTitle("");
        setCategory("");

    }

    function remove(id){
        props.setResources(function(old){
            return old.filter(function(item){
                return item.id!==id;
            });
        });
    }

    return(
        <>
            <Navbar/>
            <h2>Resources</h2>

            <input
            placeholder="Title"
            value={title}
            onChange={function(e){
                setTitle(e.target.value);
            }}
            />

            <input
            placeholder="Category"
            value={category}
            onChange={function(e){
                setCategory(e.target.value);
            }}
            />

            <button onClick={addResource}>
                Add
            </button>

            <ResourceList
            resources={props.resources}
            remove={remove}
            />

        </>
    );
}

export default Resources;