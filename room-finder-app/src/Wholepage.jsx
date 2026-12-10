import { useEffect,useState } from "react";
import { supabase } from "./supabaseClient.js";
import { useParams } from "react-router";
function WholePage(){
    const {id}=useParams();
    const [room,setRoom]=useState(null)
        useEffect(()=>{
            async function load() {
            const {data,error}=await supabase.from("room_storage").select('*').eq('id',id).single();
            if(error){
                console.error(error.message);
            }   
            else{
                setRoom(data)
            } 
            }
            load();
            },[])
    if(!room) return <p>Not found</p>
    return(
    <>
    <div>
    <div className="details">
    <div className="row">
        <span className="label">Owner</span>
        <span>:</span>
        <span>{room.Owner_Name}</span>
    </div>
    <div className="row">
        <span className="label">Rent</span>
        <span>:</span>
        <span>₹{room.Rent} per month</span>
    </div>
    <div className="row">
        <span className="label">For</span>
        <span>:</span>
        <span>{room.Gender}</span>
    </div>
    <div className="row">
        <span className="label">Members</span>
        <span>:</span>
        <span>{room.Members}</span>
    </div>
    <div className="row">
        <span className="label">Distance</span>
        <span>:</span>
        <span>{room.Distance} KM</span>
    </div>
    <div className="row">
        <span className="label">Type</span>
        <span>:</span>
        <span>{room.Type}</span>
    </div>
    <div className="row">
        <span className="label">Cooking</span>
        <span>:</span>
        <span>{room.Cooking}</span>
    </div>
    <div className="row">
        <span className="label">Contact No</span>
        <span>:</span>
        <span><a href={`tel:${room.Phone}`}>{room.Phone}</a></span>
    </div>
    <div className="row">
        <span className="label">Landmark</span>
        <span>:</span>
        <span>{room.Landmark}</span>
    </div>
    <a href={`https://wa.me/91${room.Phone}`}className="hosteltype">Whatsapp</a>
    <a className="hosteltype" href={`https://www.google.com/maps/search/?api=1&query=${room.Landmark}`}>Directions</a>
</div>
        </div>
        </>
    );
}
export default WholePage