import { useState,useEffect } from "react";
import { supabase } from "./supabaseClient";
import "./form.css"
function Orm(){
    const [newCard,setNewCard]=useState({
        Owner_Name:"",
        Rent:"",
        Gender:"Boys",
        Members:"",
        Distance:"",
        Type:"Room",
        Cooking:"Allowed",
        Phone:"",
        Landmark:""
    })
    const formSubmit=async (e)=>{
        e.preventDefault()
        const {error}=await supabase.from("room_storage").insert(newCard);
        if(error){
            console.error("Error inserting ",error.message);
        }
        setNewCard({
        Owner_Name:"",
        Rent:"",
        Gender:"Boys",
        Members:"",
        Distance:"",
        Type:"Room",
        Cooking:"Allowed",
        Phone:"",
        Landmark:""
        })
    }
    return(
        <>
        <form onSubmit={formSubmit} className="inputform">
            <div className="eachdiv">
            <label htmlFor="Name">Owner Name:</label>
            <input type="text" id="Name" required value={newCard.Owner_Name}
             onChange={(e)=>
                setNewCard((prev) => ({...prev,Owner_Name:e.target.value}))
            }/>
            </div>
            <div className="eachdiv">
            <label htmlFor="rent">Rent:</label>
            <input type="number" id="rent" required min="1000" step="500" value={newCard.Rent}
            onChange={(e)=>
                setNewCard((prev) => ({...prev,Rent:e.target.value}))
            }/>
            </div>
            <div className="eachdiv">
            <label htmlFor="gender">Gender:</label>
            <select id="gender" onChange={(e)=>
                setNewCard({Gender:e.target.value})}>
                <option value="Boys">Boys</option>
                <option value="Girls">Girls</option>
                <option value="Family">Family</option>
            </select>
            </div>
            <div className="eachdiv" >
            <label htmlFor="Members">Members:</label>
            <input type="number" id="members" required value={newCard.Members}
            onChange={(e)=>
                setNewCard((prev) => ({...prev,Members:e.target.value}))
                }/>
            </div>
            <div className="eachdiv">
            <label htmlFor="distance">Distance:</label>
            <input type="number" id="distance" min="0" step="0.5" required value={newCard.Distance}
            onChange={(e)=>
                setNewCard((prev) => ({...prev,Distance:e.target.value}))
                }/>
            </div>
            <div className="eachdiv">
            <label htmlFor="hosteltype">Type:</label>
            <select id="hosteltype" onChange={(e)=>
                setNewCard((prev) => ({...prev,Type:e.target.value}))}>
                <option value="Room">Room</option>
                <option value="Hostel">Hostel</option>
            </select>
            </div>
            <div className="eachdiv">
            <label htmlFor="cooking">Cooking:</label>
            <select id="cooking" onChange={(e)=>
                setNewCard((prev) => ({...prev,Cooking:e.target.value}))
                }>
                <option value="Allowed">Allowed</option>
                <option value="Not Allowed">Not Allowed</option>
            </select>
            </div>
            <div className="eachdiv">
            <label htmlFor="phonenumber">Phone:</label>
            <input type="tel" id="phonenumber" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength="10" required value={newCard.Phone}
            onChange={(e)=>
                setNewCard((prev) => ({...prev,Phone:e.target.value}))
                }/>
            </div>
            <div className="eachdiv">
            <label htmlFor="landmark">Landmark:</label>
            <textarea id="landmark" required value={newCard.Landmark}
            onChange={(e)=>
                setNewCard((prev) => ({...prev,Landmark:e.target.value}))}/>
            </div>
            <div className="submitdiv">
            <input type="submit" value="submit" className="submitbutton"/>
            </div>
        </form>
        </>
    );
}
export default Orm;