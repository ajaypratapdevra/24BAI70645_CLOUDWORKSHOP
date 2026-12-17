import { useEffect,useState } from "react";

function useFetch(url){

    const [data,setData]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");

    useEffect(function(){

        async function getData(){
            try{
                const res=await fetch(url);
                const result=await res.json();
                setData(result.slice(0,10));
            }
            catch(err){
                setError("Unable to fetch data");
            }
            setLoading(false);
        }
        getData();
    },[url]);
    
    return {data,loading,error};
}

export default useFetch;