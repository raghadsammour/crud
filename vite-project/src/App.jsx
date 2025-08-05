import { Route, Routes } from "react-router-dom";
import "./App.css";
import Main from "./Pages/Main/Main";
import Create from "./Pages/Create/Create";
import Edit from "./Pages/Edit/Edit";
import Navbar from "./components/Navbar/Navbar";

function App() {

  return (
    <>

<Navbar/>
<Routes>
<Route path='/' element={<Main/>}/>
<Route path='/Create' element={<Create/>}/>
<Route path='/Edit/:id' element={<Edit/>}/>
</Routes>

{/* <Footer/> */}
    </>

  )
}
export default App;
