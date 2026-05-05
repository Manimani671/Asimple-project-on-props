import React from 'react'
import { useState } from 'react'

export default function Practice() {
    let[mani,setcount]=useState(0);
    function mani2(){
        setcount((g)=>g+1);
    }
  return (
    <div>
            <button onClick={mani2}>Click me</button>
            <p>Count: {mani}</p>
        </div>
    );
}
