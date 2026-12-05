import {rooms} from "./rooms.js";
import { useParams } from "react-router";
function WholePage(){
    const {id}=useParams();
    return(
        <>
        <div>
            <p>{id}</p>
            <p><b>Owner Name:</b>{rooms[1].name}</p>
            <p><b>Rent:</b>{rooms[1].rent}</p>
            <p><b>For:</b>{rooms[1].forwhom}</p>
            <p><b>Members:</b>{rooms[1].howmany}</p>
            <p><b>Distance:</b>{rooms[1].distance}</p>
            <p><b>Type:</b>{rooms[1].type}</p>
        </div>
        </>
    )
}
export default WholePage