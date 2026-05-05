import React from 'react'
import Card2 from './pages/Card2';

export default function Smarttv({details}) {
    const smarttvdata= details.filter(raju => raju.category === "electric" ||raju.category==="QLED");
  return (
    <div>
      <h2>Electrical</h2>
      <Card2 details={smarttvdata}/>
    </div>
  )
}
