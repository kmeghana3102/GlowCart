import {useState,useEffect} from 'react';
import ProductItem from './ProductItem';
export default function Product(){
    const [loadedProducts,setLoadedProducts]=useState([]);
    useEffect(()=>{
        async function fetchProducts(){
            const response=await fetch('http://localhost:8000/api/products/');
            const products = await response.json();
            setLoadedProducts(products);
        }
        fetchProducts();
    },[])
   
    return (
    <ul id="products">
        {loadedProducts.map(
            (product)=> 
            <ProductItem key={product.id} product={product}/>
        )
        }
     </ul>);
    
}