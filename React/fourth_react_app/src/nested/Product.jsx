import React from 'react'
import { useSearchParams } from 'react-router-dom'

function Product() {
    const[searchParams, setSearchParams]=useSearchParams();
    const category= searchParams.get("category");
    const price= searchParams.get('price')

    return (
        <div>
            <h2>product page: </h2>
            <p><strong>Category : {category}</strong></p>
            <p><strong>Price: {price}</strong></p>
            <hr></hr>
            <button onClick={()=>setSearchParams({category:"Dell laptop", price:"90000"})}>Dell laptop</button>
            <button onClick={()=>setSearchParams({category:"HP laptop", price:"80000"})}>HP laptop</button>
        </div>
    )
}

export default Product