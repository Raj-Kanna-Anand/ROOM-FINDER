import { Link } from "react-router";
import AdditionButton from "./addition";
function Card(values){

    return(
        <>
        <div className="room-box">
        <p className="hosteltype">{values.Type}</p>
        <div className="card">
        <div className="Image">
            <img src="" alt="profilepic" className="IMAGE"></img>
        </div>
        <div className="container">
        <div className="value">
            <h3>OWNER</h3>
            <p>{values.Owner_Name}</p>
        </div>
        <div className="value">
            <h3>{values.Gender}</h3>
            <p>{values.Members}</p>
        </div>
        <div className="value">
            <h3>DISTANCE</h3>
            <p>{values.Distance}KM</p>
        </div>
        <div className="value">
            <h3>RENT</h3>
            <p>{values.Rent}</p>
        </div>
        </div>
        </div>
          <Link to={`/room/${values.id}`} className="button">More{" >"}</Link>
        </div>
        <AdditionButton/>
        </>
    );

}
export default Card;