import React from 'react'
import Card2 from './Card2';


export default function Mobiles({details}) {
    const Mobiledata=details.filter((raju)=>raju.category==="superbike");
   
  return (
    <div>
      <h1> SuperBikes</h1>
   <Card2 details={Mobiledata}/>  
    </div>
  )
}
