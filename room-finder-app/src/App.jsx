import img1 from "./assets/img1.jpg"
import img2 from "./assets/img2.jpg"
import img3 from "./assets/img3.jpg"
import Card from "./card";
function App(){
  return(
    <>
    <Card name="Anand" noof={8} amount={10} distance={2} forwho="Boys" src={img1}/>
    <Card name="Durga" noof={6} amount={8} distance={1.5} forwho="Girls" src={img2}/>
    <Card name="Kunuku" noof={4} amount={7} distance={2.5} forwho="Family" src={img3 }/>
    </>
  );
}
export default App;