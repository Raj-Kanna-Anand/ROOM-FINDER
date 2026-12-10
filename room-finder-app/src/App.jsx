import Filtering from "./cards.jsx";
import WholePage from "./Wholepage.jsx";
import {Routes,Route} from "react-router";
import Orm from "./form.jsx";
function App(){
  return(
    <>
    <Routes>
      <Route path="/" element={<Filtering/>}></Route>
      <Route path="/room/:id" element={<WholePage/>}></Route>
      <Route path="/add" element={<Orm/>}></Route>
    </Routes>
    </>
  );
}
export default App;