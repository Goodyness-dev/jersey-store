"use client"
import Stripe from "stripe"
import { ProductCard } from "./product-card";
import { useState } from "react";

interface Props {
    products: Stripe.Product[];
}


export const ProductList = ({products}: Props) => {

    const [searchterm , setsearchterm] = useState<string>("")
        const filterdproducts = products.filter((product)=>{
            const term = searchterm.toLowerCase()
            const namematch = product.name.toLowerCase().includes(term)
            const discriptionmatch = product.description ?
            product.description.toLowerCase().includes(term):
            false;
            return namematch || discriptionmatch
        })
    

return (
    <div>
       <div className="mb-6 flex justify-center"> 
        <input type="text" 
        onChange={(e)=> setsearchterm(e.target.value)}
        placeholder="Search Products..."
        value={searchterm} 
        className="w-full max-w-md rounded border border-gr  px-4 py-2 focus: outline-none"/>
       </div>

       <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filterdproducts.map((product, key) => {
            return<li key={key}>
               <ProductCard product={product}/>
            </li>
        })}
       </ul>
    </div>
)
}