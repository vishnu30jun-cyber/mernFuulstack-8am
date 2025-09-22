import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Product from './Product';
import { getAllProducts } from '../utility/ProductSlice';

const ProductsContainer = () => {
  const distpatch = useDispatch()
    const { productList } = useSelector((state) => state.products);
    useEffect(()=>{
      distpatch(getAllProducts())
    },[])
   
  return (
    <div className='row text-center my-2'>
        {productList.map((elm,ind)=><Product key={ind} elm={elm}/>)}
    </div>
  )
}

export default ProductsContainer