import react  from "react";
import Card from"./Card";
import data from './myshowapp/products'
import Home from './myshowapp/pages/Home'
import { Routes,Route } from "react-router-dom";
import Laptops from "./myshowapp/pages/Laptops";
import Mobiles from "./myshowapp/pages/Mobiles";
import Headphones from "./myshowapp/pages/Headphones";
import Smarttv from "./myshowapp/Smarttv";
import practice from './myshowapp/pages/Practice'



import 'bootstrap/dist/css/bootstrap.min.css';



function App2(){
  
  return(
    <div>
 
      <Card/>
      {/* <Laptops details={data}/> */}
     
     <Routes>
      <Route path='/' element={ <Home details={data}/>}/>
      <Route path="/Laptops" element={<Laptops details={data}/>}/>
       <Route path="/Mobiles" element={<Mobiles details={data}/>}/>
       <Route path="/Headphones" element={<Headphones details={data}/>}/>
       <Route path="/Smarttv" element={<Smarttv details={data}/>}/>

     
     </Routes>
   
    </div>

  )
}
export default App2;
  
 