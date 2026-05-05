import React, { useState, useMemo } from 'react'
import './card2.css'
import SearchBar from '../searchbar'



export default function Card2({details}) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return details;

    return details.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.company.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [details, searchTerm]);

  return (
    <>

      <SearchBar onSearch={setSearchTerm} />

    <div className='row m-2 mt-4   '>

      {filteredProducts.map((data1, value) => (
        <div key={value} className="col-3 ">
          <div className="card">
            <img src={data1.image} className="card-img-top" alt=''/>
            <div className="card-body">
              <h5 className="card-title ">Name:{data1.name}</h5>
              <p className="card-text">Category:{data1.category}</p>
              <p className="card-price"> Price:${data1.price}</p>
              <p className="card-text">Company:{data1.company}</p>
                <p className="card-date">Manufacturing_date:{data1.manufacturing_date}</p>
                    <p className="card-text">Mileage{data1.mileage}</p>
                        <p className="card-text">Engine_CC:{data1.engine_cc}</p>
                          <p className="card-text">Details:{data1.description}</p>

             {data1.stockavailability ?<a href="/"><button className='btn btn-success'>ADD TO CART</button></a>:<a href="/"><button className='btn btn-danger'> OUT OF STOCK</button></a>}
              {data1.quantity<10&&data1.quantity>0&&<p className="text-danger"> HURRY FEW LEFT:{data1.quantity}</p>}


            </div>
          </div>
        </div>

      ))}
    </div>
    </>
  )
}

    

