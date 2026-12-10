import { Link } from "react-router";
import AdditionButton from "./addition";
function Card(values){

    return(
        <>
        <div className="room-box">
        <p className="hosteltype">{values.type}</p>
        <div className="card">
        <div className="Image">
            <img src={values.src} alt="profilepic" className="IMAGE"></img>
        </div>
        <div className="container">
        <div className="value">
            <h3>OWNER</h3>
            <p>{values.name}</p>
        </div>
        <div className="value">
            <h3>{values.forwho}</h3>
            <p>{values.noof}</p>
        </div>
        <div className="value">
            <h3>DISTANCE</h3>
            <p>{values.distance}KM</p>
        </div>
        <div className="value">
            <h3>RENT</h3>
            <p>{values.amount}</p>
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