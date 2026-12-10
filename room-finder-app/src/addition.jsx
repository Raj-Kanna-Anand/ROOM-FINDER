import { Link } from "react-router";
function AdditionButton(){
    return(
        <>
        <div className="plus">
            <Link to={`/add`}><button className="but">+</button></Link>
        </div>
        </>
    );
}
export default AdditionButton