import React from 'react'
import Card2 from './Card2';

export default function Headphones({details}) {
    const headphonesdata=details.filter((sai)=>
        sai.category==="sports"
    );
  return (
    <div>
      <h2> Sports</h2>
      <Card2 details={headphonesdata}/>
    </div>
  )
}
