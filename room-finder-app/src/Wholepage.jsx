import {rooms} from "./rooms.js";
import { useParams } from "react-router";
function WholePage(){
    const {id}=useParams();
    const room=rooms.find((r)=>r.id===Number(id));
    if(!room) return <p>Not found</p>
    return(
        <>
        <div>
            <h1>Photos of Room</h1>
            {room.images.map((img,index)=>
            <img src={img} key={index} className="insideimage"></img>
            )}
            <p><b>Owner Name:</b>{room.name}</p>
            <p><b>Rent:</b>{room.rent}</p>
            <p><b>For:</b>{room.forwhom}</p>
            <p><b>Members:</b>{room.howmany}</p>
            <p><b>Distance:</b>{room.distance}km</p>
            <p><b>Type:</b>{room.type}</p>
        </div>
        </>
    );
}
export default WholePage