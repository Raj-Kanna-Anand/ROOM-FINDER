import Card from "./card.jsx";
import { rooms } from "./rooms.js";
function Cards(){
    return(
    <>
    {rooms.map((r)=>(
        <div>
           <Card key={r.id} id={r.id} name={r.name} noof={r.howmany} amount={r.rent} distance={r.distance} forwho={r.forwhom} src={r.images[0]} type={r.type}/>
        </div>
    ))}
    </>
    );
}
export default Cards