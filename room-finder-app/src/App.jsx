import Cards from "./cards.jsx";
import WholePage from "./Wholepage.jsx";
import {Routes,Route} from "react-router";
import AdditionButton from "./addition.jsx";
function App(){
  return(
    <>
    <Routes>
      <Route path="/" element={<Cards/>}></Route>
      <Route path="/room/:id" element={<WholePage/>}></Route>
    </Routes>
    <AdditionButton/>
    </>
  );
}
export default App;