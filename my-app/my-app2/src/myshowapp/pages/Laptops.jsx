import React from 'react'
import Card2 from './Card2';

export default function Laptops({details}) {
    const laptopsdata=details.filter((mani)=>mani.category==="naked");
  return (
    <div>
      <h1> Naked BIKES</h1>
      
 
   <Card2 details={laptopsdata}/>  
    </div>
  )
}
