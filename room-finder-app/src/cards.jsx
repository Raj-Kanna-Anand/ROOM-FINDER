import Card from "./card.jsx";
import { useState } from "react";
import { rooms } from "./rooms.js";
function Cards(){
    const [Rooms,setRooms]=useState("All");
    const [gender,setGender]=useState("All");
   function filterGender(e){
        setGender(e.target.value);
    }/*
    let filteredGender = gender === "All" ? rooms : rooms.filter((r) =>
    r.forwhom===gender
    )*/
    function filterRooms(e){
        setRooms(e.target.value);
    }
    const filteredRooms =rooms.filter((r)=>
        (Rooms==="All" || r.type===Rooms) &&
        (gender==="All" ||r.forwhom===gender)
    )
    return(
    <>
    <div className="selecting">
    <select name="gendertype" onChange={filterGender} value={gender}>
        <option value="All">All</option>
        <option value="girls">Girls</option>
        <option value="boys">Boys</option>
        <option value="family">Family</option>
    </select>
    <select name="hosteltype" onChange={filterRooms} value={Rooms}>
        <option value="All">All</option>
        <option value="Room">Room</option>
        <option value="Hostel">Hostel</option>
    </select>
    </div>
    {filteredRooms.map((r)=>(
        <div>
           <Card key={r.id} id={r.id} name={r.name} noof={r.howmany} amount={r.rent} distance={r.distance} forwho={r.forwhom} src={r.images[0]} type={r.type}/>
        </div>
    ))}
    </>
    );
}
export default Cards