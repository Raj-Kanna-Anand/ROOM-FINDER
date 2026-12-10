import { useEffect,useState } from "react";
import { supabase } from "./supabaseClient.js";
import Card from "./card.jsx"
function FetchData(){
    const [dataFetch,setDataFetch]=useState([])
        useEffect(()=>{
            async function load() {
                const {data,error}=await supabase.from("room_storage").select('*');
             if(error){
                console.error(error.message);
             }   
             else{
                setDataFetch(data)
             }
             
            }
            load();
            },[])
        return(
        <> 
        {dataFetch.map((r)=>(
        <div key={r.id}>
           <Card id={r.id} Owner_Name={r.Owner_Name} Members={r.Members} Rent={r.Rent} Distance={r.Distance} Gender={r.Gender} Type={r.Type}/>
        </div>
        
    ))}
    </>);
    }
export default FetchData;