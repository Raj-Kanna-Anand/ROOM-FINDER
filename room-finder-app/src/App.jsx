import Card from "./card";
function App(){
  return(
    <>
    <Card name="Anand" noof={8} amount={10} distance={2} forwho="Boys"/>
    <Card name="Durga" noof={6} amount={8} distance={1.5} forwho="Girls"/>
    <Card name="Kunuku" noof={4} amount={7} distance={2.5} forwho="Family"/>
    </>
  );
}
export default App;