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
            <div className="imagesdis">
            {room.images.map((img,index)=>
            <img src={img} key={index} className="insideimage"></img>
            )}
            </div>
    <div className="details">
    <div className="row">
        <span className="label">Owner</span>
        <span>:</span>
        <span>{room.name}</span>
    </div>
    <div className="row">
        <span className="label">Rent</span>
        <span>:</span>
        <span>₹{room.rent} per month</span>
    </div>
    <div className="row">
        <span className="label">For</span>
        <span>:</span>
        <span>{room.forwhom}</span>
    </div>
    <div className="row">
        <span className="label">Members</span>
        <span>:</span>
        <span>{room.howmany}</span>
    </div>
    <div className="row">
        <span className="label">Distance</span>
        <span>:</span>
        <span>{room.distance} KM</span>
    </div>
    <div className="row">
        <span className="label">Type</span>
        <span>:</span>
        <span>{room.type}</span>
    </div>
    <div className="row">
        <span className="label">Cooking</span>
        <span>:</span>
        <span>{room.Iscooking}</span>
    </div>
    <div className="row">
        <span className="label">Contact No</span>
        <span>:</span>
        <span><a href={`tel:${room.contact}`}>{room.contact}</a></span>
    </div>
    <div className="row">
        <span className="label">Landmark</span>
        <span>:</span>
        <span>{room.landmark}</span>
    </div>
    <a href={`https://wa.me/91${room.contact}`}className="hosteltype">Whatsapp</a>
    <a className="hosteltype" href={`https://www.google.com/maps/search/?api=1&query=${room.landmark}`}>Directions</a>
</div>
        </div>
        </>
    );
}
export default WholePage