import React from'react'
import Myimg from'./assets/react.svg';
import {Link} from "react-router-dom";





  
function Card() {
 return (
  
   
    <div className="d-flex justify-content-around flex-grow-1 p-5 bg-dark  text-decoration-none m-3">
     <Link to="/" ><img className='mw-100 mh-100 p-' src={Myimg}/></Link>
      <ul className='d-flex justify-content-around flex-grow-1 list-unstyled  '>
        <li ><Link to ="/Laptops" className="text-decoration-none">NAKEDBIKES</Link> </li>
        <Link to="/Mobiles" className="text-decoration-none"><li>SUPER BIKES</li></Link>
      <Link to="/Headphones" className="text-decoration-none" ><li>SPORTS</li></Link>
       <Link to="/Smarttv" className="text-decoration-none" ><li>ELECTRIC</li></Link>
      </ul>
  </div> );
  

    


}

export default Card;