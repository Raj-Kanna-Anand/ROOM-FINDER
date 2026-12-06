import Cards from "./cards.jsx";
import WholePage from "./Wholepage.jsx";
import {Routes,Route} from "react-router";
function App(){
  return(
    <>
    <Routes>
      <Route path="/" element={<Cards/>}></Route>
      <Route path="/room/:id" element={<WholePage/>}></Route>
    </Routes>
    </>
  );
}
export default App;