import "./form.css"
function Orm(){
    return(
        <>
        <form className="inputform">
            <div className="eachdiv">
            <label htmlFor="Name">Owner Name:</label>
            <input type="text" id="Name" required/>
            </div>
            <div className="eachdiv">
            <label htmlFor="rent">Rent:</label>
            <input type="number" id="rent" required min="1000" step="500"/>
            </div>
            <div className="eachdiv">
            <label htmlFor="gender">Gender:</label>
            <select id="gender">
                <option value="Boys">Boys</option>
                <option value="Girls">Girls</option>
                <option value="Family">Family</option>
            </select>
            </div>
            <div className="eachdiv">
            <label htmlFor="Members">Members:</label>
            <input type="number" id="members" required/>
            </div>
            <div className="eachdiv">
            <label htmlFor="distance">Distance:</label>
            <input type="number" id="distance" min="0" step="0.5" required/>
            </div>
            <div className="eachdiv">
            <label htmlFor="hosteltype">Type:</label>
            <select id="hosteltype">
                <option value="Room">Room</option>
                <option value="Hostel">Hostel</option>
            </select>
            </div>
            <div className="eachdiv">
            <label htmlFor="cooking">Cooking:</label>
            <select id="cooking">
                <option value="Allowed">Allowed</option>
                <option value="Not Allowed">Not Allowed</option>
            </select>
            </div>
            <div className="eachdiv">
            <label htmlFor="phonenumber">Phone:</label>
            <input type="tel" id="phonenumber" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength="10" required/>
            </div>
            <div className="eachdiv">
            <label htmlFor="landmark">Landmark:</label>
            <textarea id="landmark"/>
            </div>
            <div className="submitdiv">
            <input type="submit" value="submit" className="submitbutton"/>
            </div>
        </form>
        </>
    );
}
export default Orm;