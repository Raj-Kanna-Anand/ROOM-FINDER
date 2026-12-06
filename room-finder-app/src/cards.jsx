import Card from "./card.jsx";
import img1 from "./assets/img1.jpg"
import img2 from "./assets/img2.jpg"
import img3 from "./assets/img3.jpg"
function Cards(){
    return(
    <>
    <Card id={1} name="Anand" noof={8} amount={10} distance={2} forwho="Boys" src={img1} type="Hostel"/>
    <Card id={2} name="Durga" noof={6} amount={8} distance={1.5} forwho="Girls" src={img2} type="Room"/>
    <Card id={3} name="Kunuku" noof={4} amount={7} distance={2.5} forwho="Family" src={img3} type="Room"/>
    </>
    );
}
export default Cards