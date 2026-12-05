function Card(values){

    return(
        <>
        <div className="room-box">
        <div className="card">
        <div className="Image">
            <img src="https://placehold.co/150x150?text=IMAGE" alt="profilepic" className="IMAGE"></img>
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
            <p>{values.distance}KM </p>
        </div>
        <div className="value">
            <h3>RENT</h3>
            <p>{values.amount}k</p>
        </div>
        </div>
        </div>
        <button className="button">More &gt;</button>
        </div>
        </>
    );

}
export default Card;